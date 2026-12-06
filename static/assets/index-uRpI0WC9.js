(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function n(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=n(l);fetch(l.href,c)}})();function CT(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var Pp={exports:{}},tc={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ux;function RT(){if(ux)return tc;ux=1;var a=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function n(s,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:a,type:s,key:d,ref:l!==void 0?l:null,props:c}}return tc.Fragment=e,tc.jsx=n,tc.jsxs=n,tc}var fx;function NT(){return fx||(fx=1,Pp.exports=RT()),Pp.exports}var E=NT(),zp={exports:{}},dt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dx;function DT(){if(dx)return dt;dx=1;var a=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),b=Symbol.iterator;function A(R){return R===null||typeof R!="object"?null:(R=b&&R[b]||R["@@iterator"],typeof R=="function"?R:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,x={};function I(R,W,me){this.props=R,this.context=W,this.refs=x,this.updater=me||C}I.prototype.isReactComponent={},I.prototype.setState=function(R,W){if(typeof R!="object"&&typeof R!="function"&&R!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,R,W,"setState")},I.prototype.forceUpdate=function(R){this.updater.enqueueForceUpdate(this,R,"forceUpdate")};function O(){}O.prototype=I.prototype;function U(R,W,me){this.props=R,this.context=W,this.refs=x,this.updater=me||C}var Z=U.prototype=new O;Z.constructor=U,S(Z,I.prototype),Z.isPureReactComponent=!0;var G=Array.isArray;function z(){}var q={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function N(R,W,me){var fe=me.ref;return{$$typeof:a,type:R,key:W,ref:fe!==void 0?fe:null,props:me}}function H(R,W){return N(R.type,W,R.props)}function ce(R){return typeof R=="object"&&R!==null&&R.$$typeof===a}function re(R){var W={"=":"=0",":":"=2"};return"$"+R.replace(/[=:]/g,function(me){return W[me]})}var ye=/\/+/g;function de(R,W){return typeof R=="object"&&R!==null&&R.key!=null?re(""+R.key):W.toString(36)}function Q(R){switch(R.status){case"fulfilled":return R.value;case"rejected":throw R.reason;default:switch(typeof R.status=="string"?R.then(z,z):(R.status="pending",R.then(function(W){R.status==="pending"&&(R.status="fulfilled",R.value=W)},function(W){R.status==="pending"&&(R.status="rejected",R.reason=W)})),R.status){case"fulfilled":return R.value;case"rejected":throw R.reason}}throw R}function j(R,W,me,fe,De){var Le=typeof R;(Le==="undefined"||Le==="boolean")&&(R=null);var Ve=!1;if(R===null)Ve=!0;else switch(Le){case"bigint":case"string":case"number":Ve=!0;break;case"object":switch(R.$$typeof){case a:case e:Ve=!0;break;case g:return Ve=R._init,j(Ve(R._payload),W,me,fe,De)}}if(Ve)return De=De(R),Ve=fe===""?"."+de(R,0):fe,G(De)?(me="",Ve!=null&&(me=Ve.replace(ye,"$&/")+"/"),j(De,W,me,"",function(xt){return xt})):De!=null&&(ce(De)&&(De=H(De,me+(De.key==null||R&&R.key===De.key?"":(""+De.key).replace(ye,"$&/")+"/")+Ve)),W.push(De)),1;Ve=0;var we=fe===""?".":fe+":";if(G(R))for(var Ue=0;Ue<R.length;Ue++)fe=R[Ue],Le=we+de(fe,Ue),Ve+=j(fe,W,me,Le,De);else if(Ue=A(R),typeof Ue=="function")for(R=Ue.call(R),Ue=0;!(fe=R.next()).done;)fe=fe.value,Le=we+de(fe,Ue++),Ve+=j(fe,W,me,Le,De);else if(Le==="object"){if(typeof R.then=="function")return j(Q(R),W,me,fe,De);throw W=String(R),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(R).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.")}return Ve}function k(R,W,me){if(R==null)return R;var fe=[],De=0;return j(R,fe,"","",function(Le){return W.call(me,Le,De++)}),fe}function ue(R){if(R._status===-1){var W=R._result,me=W();me.then(function(fe){(R._status===0||R._status===-1)&&(R._status=1,R._result=fe,me.status===void 0&&(me.status="fulfilled",me.value=fe))},function(fe){(R._status===0||R._status===-1)&&(R._status=2,R._result=fe,me.status===void 0&&(me.status="rejected",me.reason=fe))}),R._status===-1&&(R._status=0,R._result=me)}if(R._status===1)return R._result.default;throw R._result}var he=typeof reportError=="function"?reportError:function(R){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var W=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof R=="object"&&R!==null&&typeof R.message=="string"?String(R.message):String(R),error:R});if(!window.dispatchEvent(W))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",R);return}console.error(R)};function He(R){var W=q.T,me={};me.types=W!==null?W.types:null,q.T=me;try{var fe=R(),De=q.S;De!==null&&De(me,fe),typeof fe=="object"&&fe!==null&&typeof fe.then=="function"&&fe.then(z,he)}catch(Le){he(Le)}finally{W!==null&&me.types!==null&&(W.types=me.types),q.T=W}}function $e(R){var W=q.T;if(W!==null){var me=W.types;me===null?W.types=[R]:me.indexOf(R)===-1&&me.push(R)}else He($e.bind(null,R))}var at={map:k,forEach:function(R,W,me){k(R,function(){W.apply(this,arguments)},me)},count:function(R){var W=0;return k(R,function(){W++}),W},toArray:function(R){return k(R,function(W){return W})||[]},only:function(R){if(!ce(R))throw Error("React.Children.only expected to receive a single React element child.");return R}};return dt.Activity=_,dt.Children=at,dt.Component=I,dt.Fragment=n,dt.Profiler=l,dt.PureComponent=U,dt.StrictMode=s,dt.Suspense=p,dt.ViewTransition=y,dt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=q,dt.__COMPILER_RUNTIME={__proto__:null,c:function(R){return q.H.useMemoCache(R)}},dt.addTransitionType=$e,dt.cache=function(R){return function(){return R.apply(null,arguments)}},dt.cacheSignal=function(){return null},dt.cloneElement=function(R,W,me){if(R==null)throw Error("The argument must be a React element, but you passed "+R+".");var fe=S({},R.props),De=R.key;if(W!=null)for(Le in W.key!==void 0&&(De=""+W.key),W)!D.call(W,Le)||Le==="key"||Le==="__self"||Le==="__source"||Le==="ref"&&W.ref===void 0||(fe[Le]=W[Le]);var Le=arguments.length-2;if(Le===1)fe.children=me;else if(1<Le){for(var Ve=Array(Le),we=0;we<Le;we++)Ve[we]=arguments[we+2];fe.children=Ve}return N(R.type,De,fe)},dt.createContext=function(R){return R={$$typeof:d,_currentValue:R,_currentValue2:R,_threadCount:0,Provider:null,Consumer:null},R.Provider=R,R.Consumer={$$typeof:c,_context:R},R},dt.createElement=function(R,W,me){var fe,De={},Le=null;if(W!=null)for(fe in W.key!==void 0&&(Le=""+W.key),W)D.call(W,fe)&&fe!=="key"&&fe!=="__self"&&fe!=="__source"&&(De[fe]=W[fe]);var Ve=arguments.length-2;if(Ve===1)De.children=me;else if(1<Ve){for(var we=Array(Ve),Ue=0;Ue<Ve;Ue++)we[Ue]=arguments[Ue+2];De.children=we}if(R&&R.defaultProps)for(fe in Ve=R.defaultProps,Ve)De[fe]===void 0&&(De[fe]=Ve[fe]);return N(R,Le,De)},dt.createRef=function(){return{current:null}},dt.forwardRef=function(R){return{$$typeof:h,render:R}},dt.isValidElement=ce,dt.lazy=function(R){return{$$typeof:g,_payload:{_status:-1,_result:R},_init:ue}},dt.memo=function(R,W){return{$$typeof:m,type:R,compare:W===void 0?null:W}},dt.startTransition=He,dt.unstable_useCacheRefresh=function(){return q.H.useCacheRefresh()},dt.use=function(R){return q.H.use(R)},dt.useActionState=function(R,W,me){return q.H.useActionState(R,W,me)},dt.useCallback=function(R,W){return q.H.useCallback(R,W)},dt.useContext=function(R){return q.H.useContext(R)},dt.useDebugValue=function(){},dt.useDeferredValue=function(R,W){return q.H.useDeferredValue(R,W)},dt.useEffect=function(R,W){return q.H.useEffect(R,W)},dt.useEffectEvent=function(R){return q.H.useEffectEvent(R)},dt.useId=function(){return q.H.useId()},dt.useImperativeHandle=function(R,W,me){return q.H.useImperativeHandle(R,W,me)},dt.useInsertionEffect=function(R,W){return q.H.useInsertionEffect(R,W)},dt.useLayoutEffect=function(R,W){return q.H.useLayoutEffect(R,W)},dt.useMemo=function(R,W){return q.H.useMemo(R,W)},dt.useOptimistic=function(R,W){return q.H.useOptimistic(R,W)},dt.useReducer=function(R,W,me){return q.H.useReducer(R,W,me)},dt.useRef=function(R){return q.H.useRef(R)},dt.useState=function(R){return q.H.useState(R)},dt.useSyncExternalStore=function(R,W,me){return q.H.useSyncExternalStore(R,W,me)},dt.useTransition=function(){return q.H.useTransition()},dt.version="19.3.1",dt}var hx;function wg(){return hx||(hx=1,zp.exports=DT()),zp.exports}var Ce=wg();const Cg=CT(Ce);var Bp={exports:{}},nc={},Fp={exports:{}},Hp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var px;function UT(){return px||(px=1,(function(a){function e(Q,j){var k=Q.length;Q.push(j);e:for(;0<k;){var ue=k-1>>>1,he=Q[ue];if(0<l(he,j))Q[ue]=j,Q[k]=he,k=ue;else break e}}function n(Q){return Q.length===0?null:Q[0]}function s(Q){if(Q.length===0)return null;var j=Q[0],k=Q.pop();if(k!==j){Q[0]=k;e:for(var ue=0,he=Q.length,He=he>>>1;ue<He;){var $e=2*(ue+1)-1,at=Q[$e],R=$e+1,W=Q[R];if(0>l(at,k))R<he&&0>l(W,at)?(Q[ue]=W,Q[R]=k,ue=R):(Q[ue]=at,Q[$e]=k,ue=$e);else if(R<he&&0>l(W,k))Q[ue]=W,Q[R]=k,ue=R;else break e}}return j}function l(Q,j){var k=Q.sortIndex-j.sortIndex;return k!==0?k:Q.id-j.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;a.unstable_now=function(){return c.now()}}else{var d=Date,h=d.now();a.unstable_now=function(){return d.now()-h}}var p=[],m=[],g=1,_=null,y=3,b=!1,A=!1,C=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function U(Q){for(var j=n(m);j!==null;){if(j.callback===null)s(m);else if(j.startTime<=Q)s(m),j.sortIndex=j.expirationTime,e(p,j);else break;j=n(m)}}function Z(Q){if(C=!1,U(Q),!A)if(n(p)!==null)A=!0,G||(G=!0,ce());else{var j=n(m);j!==null&&de(Z,j.startTime-Q)}}var G=!1,z=-1,q=5,D=-1;function N(){return S?!0:!(a.unstable_now()-D<q)}function H(){if(S=!1,G){var Q=a.unstable_now();D=Q;var j=!0;try{e:{A=!1,C&&(C=!1,I(z),z=-1),b=!0;var k=y;try{t:{for(U(Q),_=n(p);_!==null&&!(_.expirationTime>Q&&N());){var ue=_.callback;if(typeof ue=="function"){_.callback=null,y=_.priorityLevel;var he=ue(_.expirationTime<=Q);if(Q=a.unstable_now(),typeof he=="function"){_.callback=he,U(Q),j=!0;break t}_===n(p)&&s(p),U(Q)}else s(p);_=n(p)}if(_!==null)j=!0;else{var He=n(m);He!==null&&de(Z,He.startTime-Q),j=!1}}break e}finally{_=null,y=k,b=!1}j=void 0}}finally{j?ce():G=!1}}}var ce;if(typeof O=="function")ce=function(){O(H)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,ye=re.port2;re.port1.onmessage=H,ce=function(){ye.postMessage(null)}}else ce=function(){x(H,0)};function de(Q,j){z=x(function(){Q(a.unstable_now())},j)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(Q){Q.callback=null},a.unstable_forceFrameRate=function(Q){0>Q||125<Q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<Q?Math.floor(1e3/Q):5},a.unstable_getCurrentPriorityLevel=function(){return y},a.unstable_next=function(Q){switch(y){case 1:case 2:case 3:var j=3;break;default:j=y}var k=y;y=j;try{return Q()}finally{y=k}},a.unstable_requestPaint=function(){S=!0},a.unstable_runWithPriority=function(Q,j){switch(Q){case 1:case 2:case 3:case 4:case 5:break;default:Q=3}var k=y;y=Q;try{return j()}finally{y=k}},a.unstable_scheduleCallback=function(Q,j,k){var ue=a.unstable_now();switch(typeof k=="object"&&k!==null?(k=k.delay,k=typeof k=="number"&&0<k?ue+k:ue):k=ue,Q){case 1:var he=-1;break;case 2:he=250;break;case 5:he=1073741823;break;case 4:he=1e4;break;default:he=5e3}return he=k+he,Q={id:g++,callback:j,priorityLevel:Q,startTime:k,expirationTime:he,sortIndex:-1},k>ue?(Q.sortIndex=k,e(m,Q),n(p)===null&&Q===n(m)&&(C?(I(z),z=-1):C=!0,de(Z,k-ue))):(Q.sortIndex=he,e(p,Q),A||b||(A=!0,G||(G=!0,ce()))),Q},a.unstable_shouldYield=N,a.unstable_wrapCallback=function(Q){var j=y;return function(){var k=y;y=j;try{return Q.apply(this,arguments)}finally{y=k}}}})(Hp)),Hp}var mx;function LT(){return mx||(mx=1,Fp.exports=UT()),Fp.exports}var kp={exports:{}},Un={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gx;function OT(){if(gx)return Un;gx=1;var a=wg();function e(g){var _="https://react.dev/errors/"+g;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)_+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+g+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var s={d:{f:n,r:function(){throw Error(e(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(g,_,y){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:b==null?null:b===d?d:""+b,children:g,containerInfo:_,implementation:y}}var p=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(g,_){if(g==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Un.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Un.browser=function(g){return{$$typeof:c,_reason:g}},Un.createPortal=function(g,_){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return h(g,_,null,y)},Un.flushSync=function(g){var _=p.T,y=s.p;try{if(p.T=null,s.p=2,g)return g()}finally{p.T=_,s.p=y,s.d.f()}},Un.preconnect=function(g,_){typeof g=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,s.d.C(g,_))},Un.prefetchDNS=function(g){typeof g=="string"&&s.d.D(g)},Un.preinit=function(g,_){if(typeof g=="string"&&_&&typeof _.as=="string"){var y=_.as,b=m(y,_.crossOrigin),A=typeof _.integrity=="string"?_.integrity:void 0,C=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;y==="style"?s.d.S(g,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:b,integrity:A,fetchPriority:C}):y==="script"&&s.d.X(g,{crossOrigin:b,integrity:A,fetchPriority:C,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Un.preinitModule=function(g,_){if(typeof g=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var y=m(_.as,_.crossOrigin);s.d.M(g,{crossOrigin:y,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&s.d.M(g)},Un.preload=function(g,_){if(typeof g=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var y=_.as,b=m(y,_.crossOrigin);s.d.L(g,y,{crossOrigin:b,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Un.preloadModule=function(g,_){if(typeof g=="string")if(_){var y=m(_.as,_.crossOrigin);s.d.m(g,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:y,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else s.d.m(g)},Un.requestFormReset=function(g){s.d.r(g)},Un.unstable_batchedUpdates=function(g,_){return g(_)},Un.useFormState=function(g,_,y){return p.H.useFormState(g,_,y)},Un.useFormStatus=function(){return p.H.useHostTransitionStatus()},Un.version="19.3.1",Un}var _x;function IT(){if(_x)return kp.exports;_x=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(e){console.error(e)}}return a(),kp.exports=OT(),kp.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vx;function PT(){if(vx)return nc;vx=1;var a=LT(),e=wg(),n=IT();function s(t){var i="https://react.dev/errors/"+t;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)i+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var i=t,r=i;r&&!r.alternate;)i=r,(i.flags&4098)!==0&&(t=i.return),r=i.return;for(;i.return;)i=i.return;return i.tag===3?t:null}function d(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function h(t){if(t.tag===31){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(s(188))}function m(t){var i=t.alternate;if(!i){if(i=c(t),i===null)throw Error(s(188));return i!==t?null:t}for(var r=t,o=i;;){var u=r.return;if(u===null)break;var f=u.alternate;if(f===null){if(o=u.return,o!==null){r=o;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===r)return p(u),t;if(f===o)return p(u),i;f=f.sibling}throw Error(s(188))}if(r.return!==o.return)r=u,o=f;else{for(var v=!1,T=u.child;T;){if(T===r){v=!0,r=u,o=f;break}if(T===o){v=!0,o=u,r=f;break}T=T.sibling}if(!v){for(T=f.child;T;){if(T===r){v=!0,r=f,o=u;break}if(T===o){v=!0,o=f,r=u;break}T=T.sibling}if(!v)throw Error(s(189))}}if(r.alternate!==o)throw Error(s(190))}if(r.tag!==3)throw Error(s(188));return r.stateNode.current===r?t:i}function g(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t;for(t=t.child;t!==null;){if(i=g(t),i!==null)return i;t=t.sibling}return null}function _(t,i,r,o,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&r(t,o,u,f)||(t.tag!==22||t.memoizedState===null)&&(i||t.tag!==5&&t.tag!==27)&&_(t.child,i,r,o,u,f))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function b(t){var i=!1;for(t=t.return;t!==null&&(t.tag===4&&(i=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return i}function A(t){var i=[null,null],r=y(t);return r===null||C(i,t,r.child,{foundSelf:!1}),i}function C(t,i,r,o){for(;r!==null;){if(r===i)o.foundSelf=!0;else if(r.tag===5||r.tag===27||r.tag===6){if(o.foundSelf)return t[1]=r,!0;t[0]=r}else if((r.tag!==22||r.memoizedState===null)&&C(t,i,r.child,o))return!0;r=r.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,I=null;function O(t,i,r){return t===r?!0:t===i?(x=t,!0):!1}function U(t,i,r){return t===r?(I=t,!1):t===i?(I!==null&&(x=t),!0):!1}function Z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function G(t,i,r){for(var o=0,u=t;u;u=r(u))o++;u=0;for(var f=i;f;f=r(f))u++;for(;0<o-u;)t=r(t),o--;for(;0<u-o;)i=r(i),u--;for(;o--;){if(t===i||i!==null&&t===i.alternate)return t;t=r(t),i=r(i)}return null}var z=Object.assign,q=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),N=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),ce=Symbol.for("react.strict_mode"),re=Symbol.for("react.profiler"),ye=Symbol.for("react.consumer"),de=Symbol.for("react.context"),Q=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),k=Symbol.for("react.suspense_list"),ue=Symbol.for("react.memo"),he=Symbol.for("react.lazy"),He=Symbol.for("react.activity"),$e=Symbol.for("react.legacy_hidden"),at=Symbol.for("react.memo_cache_sentinel"),R=Symbol.for("react.view_transition"),W=Symbol.for("react.recoverable"),me=Symbol.iterator;function fe(t){return t===null||typeof t!="object"?null:(t=me&&t[me]||t["@@iterator"],typeof t=="function"?t:null)}var De=Symbol.for("react.client.reference");function Le(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===De?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case H:return"Fragment";case re:return"Profiler";case ce:return"StrictMode";case j:return"Suspense";case k:return"SuspenseList";case He:return"Activity";case R:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case N:return"Portal";case de:return t.displayName||"Context";case ye:return(t._context.displayName||"Context")+".Consumer";case Q:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ue:return i=t.displayName||null,i!==null?i:Le(t.type)||"Memo";case he:i=t._payload,t=t._init;try{return Le(t(i))}catch{}}return null}var Ve=Array.isArray,we=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ue=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xt={pending:!1,data:null,method:null,action:null},K=[],Kt=-1;function rt(t){return{current:t}}function tt(t){0>Kt||(t.current=K[Kt],K[Kt]=null,Kt--)}function Pe(t,i){Kt++,K[Kt]=t.current,t.current=i}var pt=rt(null),Ke=rt(null),L=rt(null),w=rt(null);function ae(t,i){switch(Pe(L,i),Pe(Ke,t),Pe(pt,null),i.nodeType){case 9:case 11:t=(t=i.documentElement)&&(t=t.namespaceURI)?yy(t):0;break;default:if(t=i.tagName,i=i.namespaceURI)i=yy(i),t=xy(i,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}tt(pt),Pe(pt,t)}function ve(){tt(pt),tt(Ke),tt(L)}function be(t){var i=t.memoizedState;i!==null&&(So._currentValue=i.memoizedState,Pe(w,t)),i=pt.current;var r=xy(i,t.type);i!==r&&(Pe(Ke,t),Pe(pt,r))}function ge(t){Ke.current===t&&(tt(pt),tt(Ke)),w.current===t&&(tt(w),So._currentValue=xt)}var Ze,ze;function Re(t){if(Ze===void 0)try{throw Error()}catch(r){var i=r.stack.trim().match(/\n( *(at )?)/);Ze=i&&i[1]||"",ze=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ze+t+ze}var mt=!1;function Te(t,i){if(!t||mt)return"";mt=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(i){var _e=function(){throw Error()};if(Object.defineProperty(_e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_e,[])}catch(Be){var Y=Be}Reflect.construct(t,[],_e)}else{try{_e.call()}catch(Be){Y=Be}_e=!1;try{var se=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_e=!0,new t}finally{_e&&(se!==void 0?Object.defineProperty(t.prototype,"props",se):delete t.prototype.props)}}}else{try{throw Error()}catch(Be){Y=Be}(_e=t())&&typeof _e.catch=="function"&&_e.catch(function(){})}}catch(Be){if(Be&&Y&&typeof Be.stack=="string")return[Be.stack,Y.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),v=f[0],T=f[1];if(v&&T){var P=v.split(`
`),ee=T.split(`
`);for(u=o=0;o<P.length&&!P[o].includes("DetermineComponentFrameRoot");)o++;for(;u<ee.length&&!ee[u].includes("DetermineComponentFrameRoot");)u++;if(o===P.length||u===ee.length)for(o=P.length-1,u=ee.length-1;1<=o&&0<=u&&P[o]!==ee[u];)u--;for(;1<=o&&0<=u;o--,u--)if(P[o]!==ee[u]){if(o!==1||u!==1)do if(o--,u--,0>u||P[o]!==ee[u]){var oe=`
`+P[o].replace(" at new "," at ");return t.displayName&&oe.includes("<anonymous>")&&(oe=oe.replace("<anonymous>",t.displayName)),oe}while(1<=o&&0<=u);break}}}finally{mt=!1,Error.prepareStackTrace=r}return(r=t?t.displayName||t.name:"")?Re(r):""}function Se(t,i){switch(t.tag){case 26:case 27:case 5:return Re(t.type);case 16:return Re("Lazy");case 13:return t.child!==i&&i!==null?Re("Suspense Fallback"):Re("Suspense");case 19:return Re("SuspenseList");case 0:case 15:return Te(t.type,!1);case 11:return Te(t.type.render,!1);case 1:return Te(t.type,!0);case 31:return Re("Activity");case 30:return Re("ViewTransition");default:return""}}function ke(t){try{var i="",r=null;do i+=Se(t,r),r=t,t=t.return;while(t);return i}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Xe=Object.prototype.hasOwnProperty,Me=a.unstable_scheduleCallback,ct=a.unstable_cancelCallback,st=a.unstable_shouldYield,Ct=a.unstable_requestPaint,F=a.unstable_now,Ne=a.unstable_getCurrentPriorityLevel,le=a.unstable_ImmediatePriority,xe=a.unstable_UserBlockingPriority,Oe=a.unstable_NormalPriority,Fe=a.unstable_LowPriority,ot=a.unstable_IdlePriority,Xt=a.log,nn=a.unstable_setDisableYieldValue,Et=null,qt=null;function ln(t){if(typeof Xt=="function"&&nn(t),qt&&typeof qt.setStrictMode=="function")try{qt.setStrictMode(Et,t)}catch{}}var pn=Math.clz32?Math.clz32:$a,Pr=Math.log,Oi=Math.LN2;function $a(t){return t>>>=0,t===0?32:31-(Pr(t)/Oi|0)|0}var ya=256,ta=262144,Ii=4194304;function _i(t){var i=t&42;if(i!==0)return i;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Pi(t,i,r){var o=t.pendingLanes;if(o===0)return 0;var u=0,f=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var T=o&134217727;return T!==0?(o=T&~f,o!==0?u=_i(o):(v&=T,v!==0?u=_i(v):r||(r=T&~t,r!==0&&(u=_i(r))))):(T=o&~f,T!==0?u=_i(T):v!==0?u=_i(v):r||(r=o&~t,r!==0&&(u=_i(r)))),u===0?0:i!==0&&i!==u&&(i&f)===0&&(f=u&-u,r=i&-i,f>=r||f===32&&(r&4194048)!==0)?i:u}function zi(t,i){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&i)===0}function es(t,i){(i&8)!==0&&(i|=i&32);var r=t.entangledLanes;if(r!==0)for(t=t.entanglements,r&=i;0<r;){var o=31-pn(r),u=1<<o;i|=t[o],r&=~u}return i}function zr(t,i){switch(t){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Zs(){var t=Ii;return Ii<<=1,(Ii&62914560)===0&&(Ii=4194304),t}function Ae(t){for(var i=[],r=0;31>r;r++)i.push(t);return i}function M(t,i){t.pendingLanes|=i,i!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function B(t,i,r,o,u,f){var v=t.pendingLanes;t.pendingLanes=r,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=r,t.entangledLanes&=r,t.errorRecoveryDisabledLanes&=r,t.shellSuspendCounter=0;var T=t.entanglements,P=t.expirationTimes,ee=t.hiddenUpdates;for(r=v&~r;0<r;){var oe=31-pn(r),_e=1<<oe;T[oe]=0,P[oe]=-1;var Y=ee[oe];if(Y!==null)for(ee[oe]=null,oe=0;oe<Y.length;oe++){var se=Y[oe];se!==null&&(se.lane&=-536870913)}r&=~_e}o!==0&&$(t,o,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(v&~i))}function $(t,i,r){t.pendingLanes|=i,t.suspendedLanes&=~i;var o=31-pn(i);t.entangledLanes|=i,t.entanglements[o]=t.entanglements[o]|1073741824|r&261930}function ie(t,i){var r=t.entangledLanes|=i;for(t=t.entanglements;r;){var o=31-pn(r),u=1<<o;u&i|t[o]&i&&(t[o]|=i),r&=~u}}function X(t,i){var r=i&-i;return r=(r&42)!==0?1:Ee(r),(r&(t.suspendedLanes|i))!==0?0:r}function Ee(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Ie(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ye(){var t=Ue.p;return t!==0?t:(t=window.event,t===void 0?32:ix(t.type))}function qe(t,i){var r=Ue.p;try{return Ue.p=t,i()}finally{Ue.p=r}}var nt=Math.random().toString(36).slice(2),et="__reactFiber$"+nt,je="__reactProps$"+nt,St="__reactContainer$"+nt,zt="__reactEvents$"+nt,Wt="__reactListeners$"+nt,Ln="__reactHandles$"+nt,Ut="__reactResources$"+nt,Je="__reactMarker$"+nt,Zn="__reactLoad$"+nt;function Rt(t){delete t[et],delete t[je],delete t[Wt],delete t[Ln]}function mn(t){var i;if(i=t[et])return i;for(var r=t.parentNode;r;){if(i=r[St]||r[et]){if(r=i.alternate,i.child!==null||r!==null&&r.child!==null)for(t=zy(t);t!==null;){if(r=t[et])return r;t=zy(t)}return i}t=r,r=t.parentNode}return null}function ii(t){if(t=t[et]||t[St]){var i=t.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return t}return null}function gn(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t.stateNode;throw Error(s(33))}function vi(t){var i=t[Ut];return i||(i=t[Ut]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function ht(t){t[Je]=!0}function ai(t){t[Zn]=void 0}var ts=new Set,Fn={};function On(t,i){Hn(t,i),Hn(t+"Capture",i)}function Hn(t,i){for(Fn[t]=i,t=0;t<i.length;t++)ts.add(i[t])}var Ic=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),i_={},a_={};function WE(t){return Xe.call(a_,t)?!0:Xe.call(i_,t)?!1:Ic.test(t)?a_[t]=!0:(i_[t]=!0,!1)}var Ot=!1;function s_(){var t=Ot;return Ot=!1,t}function Pc(t,i,r){if(WE(i))if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":t.removeAttribute(i);return;case"boolean":var o=i.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(i);return}}t.setAttribute(i,r)}}function zc(t,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttribute(i,r)}}function xa(t,i,r,o){if(o===null)t.removeAttribute(r);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(r);return}t.setAttributeNS(i,r,o)}}function si(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function r_(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function YE(t,i,r){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,i);if(!t.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,f=o.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return u.call(this)},set:function(v){r=""+v,f.call(this,v)}}),Object.defineProperty(t,i,{enumerable:o.enumerable}),{getValue:function(){return r},setValue:function(v){r=""+v},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function dd(t){if(!t._valueTracker){var i=r_(t)?"checked":"value";t._valueTracker=YE(t,i,""+t[i])}}function o_(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var r=i.getValue(),o="";return t&&(o=r_(t)?t.checked?"true":"false":t.value),t=o,t!==r?(i.setValue(t),!0):!1}var ZE=/[\n"\\]/g;function yi(t){return t.replace(ZE,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function hd(t,i,r,o,u,f,v,T){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),i!=null?v==="number"?(i===0&&t.value===""||t.value!=i)&&(t.value=""+si(i)):t.value!==""+si(i)&&(t.value=""+si(i)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),i!=null?v==="number"&&t.value==i?pd(t,si(t.value)):pd(t,si(i)):r!=null?pd(t,si(r)):o!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+si(T):t.removeAttribute("name")}function l_(t,i,r,o,u,f,v,T){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),i!=null||r!=null){if(!(f!=="submit"&&f!=="reset"||i!=null)){dd(t);return}r=r!=null?""+si(r):"",i=i!=null?""+si(i):r,T||i===t.value||(t.value=i),t.defaultValue=i}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=T?t.checked:!!o,t.defaultChecked=!!o,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),dd(t)}function pd(t,i){t.defaultValue!==""+i&&(t.defaultValue=""+i)}function Br(t,i,r,o){if(t=t.options,i){i={};for(var u=0;u<r.length;u++)i["$"+r[u]]=!0;for(r=0;r<t.length;r++)u=i.hasOwnProperty("$"+t[r].value),t[r].selected!==u&&(t[r].selected=u),u&&o&&(t[r].defaultSelected=!0)}else{for(r=""+si(r),i=null,u=0;u<t.length;u++){if(t[u].value===r){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}i!==null||t[u].disabled||(i=t[u])}i!==null&&(i.selected=!0)}}function c_(t,i,r){if(i!=null&&(i=""+si(i),i!==t.value&&(t.value=i),r==null)){t.defaultValue!==i&&(t.defaultValue=i);return}t.defaultValue=r!=null?""+si(r):""}function u_(t,i,r,o){if(i==null){if(o!=null){if(r!=null)throw Error(s(92));if(Ve(o)){if(1<o.length)throw Error(s(93));o=o[0]}r=o}r==null&&(r=""),i=r}r=si(i),t.defaultValue=r,o=t.textContent,o===r&&o!==""&&o!==null&&(t.value=o),dd(t)}function Fr(t,i){if(i){var r=t.firstChild;if(r&&r===t.lastChild&&r.nodeType===3){r.nodeValue=i;return}}t.textContent=i}var KE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function f_(t,i,r){var o=i.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?o?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="":o?t.setProperty(i,r):typeof r!="number"||r===0||KE.has(i)?i==="float"?t.cssFloat=r:t[i]=(""+r).trim():t[i]=r+"px"}function d_(t,i,r){if(i!=null&&typeof i!="object")throw Error(s(62));if(t=t.style,r!=null){for(var o in r)!r.hasOwnProperty(o)||i!=null&&i.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="",Ot=!0);for(var u in i)o=i[u],i.hasOwnProperty(u)&&r[u]!==o&&(f_(t,u,o),Ot=!0)}else for(var f in i)i.hasOwnProperty(f)&&f_(t,f,i[f])}function md(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var QE=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),JE=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Bc(t){return JE.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function na(){}var gd=null;function _d(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Hr=null,kr=null;function h_(t){var i=ii(t);if(i&&(t=i.stateNode)){var r=t[je]||null;e:switch(t=i.stateNode,i.type){case"input":if(hd(t,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),i=r.name,r.type==="radio"&&i!=null){for(r=t;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+yi(""+i)+'"][type="radio"]'),i=0;i<r.length;i++){var o=r[i];if(o!==t&&o.form===t.form){var u=o[je]||null;if(!u)throw Error(s(90));hd(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(i=0;i<r.length;i++)o=r[i],o.form===t.form&&o_(o)}break e;case"textarea":c_(t,r.value,r.defaultValue);break e;case"select":i=r.value,i!=null&&Br(t,!!r.multiple,i,!1)}}}var vd=!1;function p_(t,i,r){if(vd)return t(i,r);vd=!0;try{var o=t(i);return o}finally{if(vd=!1,(Hr!==null||kr!==null)&&(Bu(),Hr&&(i=Hr,t=kr,kr=Hr=null,h_(i),t)))for(i=0;i<t.length;i++)h_(t[i])}}function hl(t,i){var r=t.stateNode;if(r===null)return null;var o=r[je]||null;if(o===null)return null;r=o[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(r&&typeof r!="function")throw Error(s(231,i,typeof r));return r}var Sa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),yd=!1;if(Sa)try{var pl={};Object.defineProperty(pl,"passive",{get:function(){yd=!0}}),window.addEventListener("test",pl,pl),window.removeEventListener("test",pl,pl)}catch{yd=!1}var ns=null,xd=null,Fc=null;function m_(){if(Fc)return Fc;var t,i=xd,r=i.length,o,u="value"in ns?ns.value:ns.textContent,f=u.length;for(t=0;t<r&&i[t]===u[t];t++);var v=r-t;for(o=1;o<=v&&i[r-o]===u[f-o];o++);return Fc=u.slice(t,1<o?1-o:void 0)}function Hc(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function kc(){return!0}function g_(){return!1}function kn(t){function i(r,o,u,f,v){this._reactName=r,this._targetInst=u,this.type=o,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(r=t[T],this[T]=r?r(f):f[T]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?kc:g_,this.isPropagationStopped=g_,this}return z(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=kc)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=kc)},persist:function(){},isPersistent:kc}),i}var is={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vc=kn(is),ml=z({},is,{view:0,detail:0}),$E=kn(ml),Sd,bd,gl,Gc=z({},ml,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Md,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==gl&&(gl&&t.type==="mousemove"?(Sd=t.screenX-gl.screenX,bd=t.screenY-gl.screenY):bd=Sd=0,gl=t),Sd)},movementY:function(t){return"movementY"in t?t.movementY:bd}}),__=kn(Gc),eM=z({},Gc,{dataTransfer:0}),tM=kn(eM),nM=z({},ml,{relatedTarget:0}),Ed=kn(nM),iM=z({},is,{animationName:0,elapsedTime:0,pseudoElement:0}),aM=kn(iM),sM=z({},is,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),rM=kn(sM),oM=z({},is,{data:0}),v_=kn(oM),lM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},uM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function fM(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=uM[t])?!!i[t]:!1}function Md(){return fM}var dM=z({},ml,{key:function(t){if(t.key){var i=lM[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=Hc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?cM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Md,charCode:function(t){return t.type==="keypress"?Hc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Hc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),hM=kn(dM),pM=z({},Gc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),y_=kn(pM),mM=z({},is,{submitter:0}),gM=kn(mM),_M=z({},ml,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Md}),vM=kn(_M),yM=z({},is,{propertyName:0,elapsedTime:0,pseudoElement:0}),xM=kn(yM),SM=z({},Gc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),bM=kn(SM),EM=z({},is,{newState:0,oldState:0,source:0}),MM=kn(EM),TM=[9,13,27,32],Td=Sa&&"CompositionEvent"in window,_l=null;Sa&&"documentMode"in document&&(_l=document.documentMode);var AM=Sa&&"TextEvent"in window&&!_l,x_=Sa&&(!Td||_l&&8<_l&&11>=_l),S_=" ",b_=!1;function E_(t,i){switch(t){case"keyup":return TM.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function M_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Vr=!1;function wM(t,i){switch(t){case"compositionend":return M_(i);case"keypress":return i.which!==32?null:(b_=!0,S_);case"textInput":return t=i.data,t===S_&&b_?null:t;default:return null}}function CM(t,i){if(Vr)return t==="compositionend"||!Td&&E_(t,i)?(t=m_(),Fc=xd=ns=null,Vr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return x_&&i.locale!=="ko"?null:i.data;default:return null}}var RM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function T_(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!RM[t.type]:i==="textarea"}function A_(t,i,r,o){Hr?kr?kr.push(o):kr=[o]:Hr=o,i=ju(i,"onChange"),0<i.length&&(r=new Vc("onChange","change",null,r,o),t.push({event:r,listeners:i}))}var vl=null,yl=null;function NM(t){hy(t,0)}function jc(t){var i=gn(t);if(o_(i))return t}function w_(t,i){if(t==="change")return i}var C_=!1;if(Sa){var Ad;if(Sa){var wd="oninput"in document;if(!wd){var R_=document.createElement("div");R_.setAttribute("oninput","return;"),wd=typeof R_.oninput=="function"}Ad=wd}else Ad=!1;C_=Ad&&(!document.documentMode||9<document.documentMode)}function N_(){vl&&(vl.detachEvent("onpropertychange",D_),yl=vl=null)}function D_(t){if(t.propertyName==="value"&&jc(yl)){var i=[];A_(i,yl,t,_d(t)),p_(NM,i)}}function DM(t,i,r){t==="focusin"?(N_(),vl=i,yl=r,vl.attachEvent("onpropertychange",D_)):t==="focusout"&&N_()}function UM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return jc(yl)}function LM(t,i){if(t==="click")return jc(i)}function OM(t,i){if(t==="input"||t==="change")return jc(i)}function IM(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var ri=typeof Object.is=="function"?Object.is:IM;function xl(t,i){if(ri(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var r=Object.keys(t),o=Object.keys(i);if(r.length!==o.length)return!1;for(o=0;o<r.length;o++){var u=r[o];if(!Xe.call(i,u)||!ri(t[u],i[u]))return!1}return!0}function Cd(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function U_(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function L_(t,i){var r=U_(t);t=0;for(var o;r;){if(r.nodeType===3){if(o=t+r.textContent.length,t<=i&&o>=i)return{node:r,offset:i-t};t=o}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=U_(r)}}function O_(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?O_(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function I_(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var i=Cd(t.document);i instanceof t.HTMLIFrameElement;){try{var r=typeof i.contentWindow.location.href=="string"}catch{r=!1}if(r)t=i.contentWindow;else break;i=Cd(t.document)}return i}function Rd(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}var PM=Sa&&"documentMode"in document&&11>=document.documentMode,Gr=null,Nd=null,Sl=null,Dd=!1;function P_(t,i,r){var o=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Dd||Gr==null||Gr!==Cd(o)||(o=Gr,"selectionStart"in o&&Rd(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Sl&&xl(Sl,o)||(Sl=o,o=ju(Nd,"onSelect"),0<o.length&&(i=new Vc("onSelect","select",null,i,r),t.push({event:i,listeners:o}),i.target=Gr)))}function Ks(t,i){var r={};return r[t.toLowerCase()]=i.toLowerCase(),r["Webkit"+t]="webkit"+i,r["Moz"+t]="moz"+i,r}var jr={animationend:Ks("Animation","AnimationEnd"),animationiteration:Ks("Animation","AnimationIteration"),animationstart:Ks("Animation","AnimationStart"),transitionrun:Ks("Transition","TransitionRun"),transitionstart:Ks("Transition","TransitionStart"),transitioncancel:Ks("Transition","TransitionCancel"),transitionend:Ks("Transition","TransitionEnd")},Ud={},z_={};Sa&&(z_=document.createElement("div").style,"AnimationEvent"in window||(delete jr.animationend.animation,delete jr.animationiteration.animation,delete jr.animationstart.animation),"TransitionEvent"in window||delete jr.transitionend.transition);function Qs(t){if(Ud[t])return Ud[t];if(!jr[t])return t;var i=jr[t],r;for(r in i)if(i.hasOwnProperty(r)&&r in z_)return Ud[t]=i[r];return t}var B_=Qs("animationend"),F_=Qs("animationiteration"),H_=Qs("animationstart"),zM=Qs("transitionrun"),BM=Qs("transitionstart"),FM=Qs("transitioncancel"),k_=Qs("transitionend"),V_=new Map,Ld="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ld.push("scrollEnd");function Bi(t,i){V_.set(t,i),On(i,[t])}var HM=0;function ba(t,i){if(t.name!=null&&t.name!=="auto")return t.name;if(i.autoName!==null)return i.autoName;t=Vi.identifierPrefix;var r=HM++;return t="_"+t+"t_"+r.toString(32)+"_",i.autoName=t}function G_(t){if(t==null||typeof t=="string")return t;var i=null,r=uo;if(r!==null)for(var o=0;o<r.length;o++){var u=t[r[o]];if(u!=null){if(u==="none")return"none";i=i==null?u:i+(" "+u)}}return i??t.default}function Ea(t,i){return t=G_(t),i=G_(i),i==null?t==="auto"?null:t:i==="auto"?null:i}var Xc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},xi=[],Xr=0,Od=0;function qc(){for(var t=Xr,i=Od=Xr=0;i<t;){var r=xi[i];xi[i++]=null;var o=xi[i];xi[i++]=null;var u=xi[i];xi[i++]=null;var f=xi[i];if(xi[i++]=null,o!==null&&u!==null){var v=o.pending;v===null?u.next=u:(u.next=v.next,v.next=u),o.pending=u}f!==0&&j_(r,u,f)}}function Wc(t,i,r,o){xi[Xr++]=t,xi[Xr++]=i,xi[Xr++]=r,xi[Xr++]=o,Od|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function Id(t,i,r,o){return Wc(t,i,r,o),Yc(t)}function Js(t,i){return Wc(t,null,null,i),Yc(t)}function j_(t,i,r){t.lanes|=r;var o=t.alternate;o!==null&&(o.lanes|=r);for(var u=!1,f=t.return;f!==null;)f.childLanes|=r,o=f.alternate,o!==null&&(o.childLanes|=r),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&i!==null&&(u=31-pn(r),t=f.hiddenUpdates,o=t[u],o===null?t[u]=[i]:o.push(i),i.lane=r|536870912),f):null}function Yc(t){if(50<Gl)throw Gl=0,zu=null,Error(s(185));for(var i=t.return;i!==null;)t=i,i=t.return;return t.tag===3?t.stateNode:null}var qr={};function kM(t,i,r,o){this.tag=t,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(t,i,r,o){return new kM(t,i,r,o)}function Pd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ma(t,i){var r=t.alternate;return r===null?(r=Kn(t.tag,i,t.key,t.mode),r.elementType=t.elementType,r.type=t.type,r.stateNode=t.stateNode,r.alternate=t,t.alternate=r):(r.pendingProps=i,r.type=t.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=t.flags&1206910976,r.childLanes=t.childLanes,r.lanes=t.lanes,r.child=t.child,r.memoizedProps=t.memoizedProps,r.memoizedState=t.memoizedState,r.updateQueue=t.updateQueue,i=t.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},r.sibling=t.sibling,r.index=t.index,r.ref=t.ref,r.refCleanup=t.refCleanup,r}function X_(t,i){t.flags&=1206910978;var r=t.alternate;return r===null?(t.childLanes=0,t.lanes=i,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=r.childLanes,t.lanes=r.lanes,t.child=r.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=r.memoizedProps,t.memoizedState=r.memoizedState,t.updateQueue=r.updateQueue,t.type=r.type,i=r.dependencies,t.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),t}function Zc(t,i,r,o,u,f){var v=0;if(o=t,typeof o=="function")Pd(o)&&(v=1);else if(typeof o=="string")v=mT(t,r,pt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(o){case He:return t=Kn(31,r,i,u),t.elementType=He,t.lanes=f,t;case H:return $s(r.children,u,f,i);case ce:v=8,u|=24;break;case re:return t=Kn(12,r,i,u|2),t.elementType=re,t.lanes=f,t;case j:return t=Kn(13,r,i,u),t.elementType=j,t.lanes=f,t;case k:return t=Kn(19,r,i,u),t.elementType=k,t.lanes=f,t;case $e:case R:return t=u|32,t=Kn(30,r,i,t),t.elementType=R,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case de:v=10;break e;case ye:v=9;break e;case Q:v=11;break e;case ue:v=14;break e;case he:v=16,o=null;break e}v=29,r=Error(s(130,t===null?"null":typeof t,"")),o=null}return i=Kn(v,r,i,u),i.elementType=t,i.type=o,i.lanes=f,i}function $s(t,i,r,o){return t=Kn(7,t,o,i),t.lanes=r,t}function zd(t,i,r){return t=Kn(6,t,null,i),t.lanes=r,t}function q_(t){var i=Kn(18,null,null,0);return i.stateNode=t,i}function Bd(t,i,r){return i=Kn(4,t.children!==null?t.children:[],t.key,i),i.lanes=r,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}var W_=new WeakMap;function Si(t,i){if(typeof t=="object"&&t!==null){var r=W_.get(t);return r!==void 0?r:(i={value:t,source:i,stack:ke(i)},W_.set(t,i),i)}return{value:t,source:i,stack:ke(i)}}var Wr=[],Yr=0,Kc=null,bl=0,bi=[],Ei=0,as=null,ia=1,aa="";function Ta(t,i){Wr[Yr++]=bl,Wr[Yr++]=Kc,Kc=t,bl=i}function Y_(t,i,r){bi[Ei++]=ia,bi[Ei++]=aa,bi[Ei++]=as,as=t;var o=ia;t=aa;var u=32-pn(o)-1;o&=~(1<<u),r+=1;var f=32-pn(i)+u;if(30<f){var v=u-u%5;f=(o&(1<<v)-1).toString(32),o>>=v,u-=v,ia=1<<32-pn(i)+u|r<<u|o,aa=f+t}else ia=1<<f|r<<u|o,aa=t}function Qc(t){t.return!==null&&(Ta(t,1),Y_(t,1,0))}function Fd(t){for(;t===Kc;)Kc=Wr[--Yr],Wr[Yr]=null,bl=Wr[--Yr],Wr[Yr]=null;for(;t===as;)as=bi[--Ei],bi[Ei]=null,aa=bi[--Ei],bi[Ei]=null,ia=bi[--Ei],bi[Ei]=null}function Z_(t,i){bi[Ei++]=ia,bi[Ei++]=aa,bi[Ei++]=as,ia=i.id,aa=i.overflow,as=t}var bn=null,Qt=null,bt=!1,ss=null,Mi=!1,Hd=Error(s(519));function rs(t){var i=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw El(Si(i,t)),Hd}function K_(t){var i=t.stateNode,r=t.type,o=t.memoizedProps;switch(i[et]=t,i[je]=o,r){case"dialog":Tt("cancel",i),Tt("close",i);break;case"iframe":case"object":case"embed":Tt("load",i);break;case"video":case"audio":for(r=0;r<Xl.length;r++)Tt(Xl[r],i);break;case"source":Tt("error",i);break;case"img":case"image":case"link":Tt("error",i),Tt("load",i);break;case"details":Tt("toggle",i);break;case"input":Tt("invalid",i),l_(i,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":Tt("invalid",i);break;case"textarea":Tt("invalid",i),u_(i,o.value,o.defaultValue,o.children)}r=o.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||i.textContent===""+r||o.suppressHydrationWarning===!0||_y(i.textContent,r)?(o.popover!=null&&(Tt("beforetoggle",i),Tt("toggle",i)),o.onScroll!=null&&Tt("scroll",i),o.onScrollEnd!=null&&Tt("scrollend",i),o.onClick!=null&&(i.onclick=na),i=!0):i=!1,i||rs(t,!0)}function Jc(t){for(bn=t.return;bn;)switch(bn.tag){case 5:case 31:case 13:Mi=!1;return;case 27:case 3:Mi=!0;return;default:bn=bn.return}}function Zr(t){if(t!==bn)return!1;if(!bt)return Jc(t),bt=!0,!1;var i=t.tag,r;if((r=i!==3&&i!==27)&&((r=i===5)&&(r=t.type,r=!(r!=="form"&&r!=="button")||gp(t.type,t.memoizedProps)),r=!r),r&&Qt&&rs(t),Jc(t),i===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qt=Py(t)}else if(i===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qt=Py(t)}else i===27?(i=Qt,bs(t.type)?(t=Tp,Tp=null,Qt=t):Qt=i):Qt=bn?Ai(t.stateNode.nextSibling):null;return!0}function er(){Qt=bn=null,bt=!1}function kd(){var t=ss;return t!==null&&($n===null?$n=t:$n.push.apply($n,t),ss=null),t}function El(t){ss===null?ss=[t]:ss.push(t)}var Vd=rt(null),tr=null,Aa=null;function os(t,i,r){Pe(Vd,i._currentValue),i._currentValue=r}function wa(t){t._currentValue=Vd.current,tt(Vd)}function $c(t,i,r){for(;t!==null;){var o=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,o!==null&&(o.childLanes|=i)):o!==null&&(o.childLanes&i)!==i&&(o.childLanes|=i),t===r)break;t=t.return}}function Gd(t,i,r,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var v=u.child;f=f.firstContext;e:for(;f!==null;){var T=f;f=u;for(var P=0;P<i.length;P++)if(T.context===i[P]){f.lanes|=r,T=f.alternate,T!==null&&(T.lanes|=r),$c(f.return,r,t),o||(v=null);break e}f=T.next}}else if(u.tag===18){if(v=u.return,v===null)throw Error(s(341));v.lanes|=r,f=v.alternate,f!==null&&(f.lanes|=r),$c(v,r,t),v=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=r,v=u.alternate,v!==null&&(v.lanes|=r),$c(u.return,r,t),v=u.child,v=v!==null?v.sibling:null):v=u.child;if(v!==null)v.return=u;else for(v=u;v!==null;){if(v===t){v=null;break}if(u=v.sibling,u!==null){u.return=v.return,v=u;break}v=v.return}u=v}}function nr(t,i,r,o){t=null;for(var u=i,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var v=u.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var T=u.type;ri(u.pendingProps.value,v.value)||(t!==null?t.push(T):t=[T])}}else if(u===w.current){if(v=u.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(So):t=[So])}u=u.return}return t!==null&&Gd(i,t,r,o),i.flags|=262144,t!==null}function eu(t){for(t=t.firstContext;t!==null;){if(!ri(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ir(t){tr=t,Aa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return Q_(tr,t)}function tu(t,i){return tr===null&&ir(t),Q_(t,i)}function Q_(t,i){var r=i._currentValue;if(i={context:i,memoizedValue:r,next:null},Aa===null){if(t===null)throw Error(s(308));Aa=i,t.dependencies={lanes:0,firstContext:i},t.flags|=524288}else Aa=Aa.next=i;return r}var VM=typeof AbortController<"u"?AbortController:function(){var t=[],i=this.signal={aborted:!1,addEventListener:function(r,o){t.push(o)}};this.abort=function(){i.aborted=!0,t.forEach(function(r){return r()})}},GM=a.unstable_scheduleCallback,jM=a.unstable_NormalPriority,cn={$$typeof:de,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function jd(){return{controller:new VM,data:new Map,refCount:0}}function Ml(t){t.refCount--,t.refCount===0&&GM(jM,function(){t.controller.abort()})}function J_(t,i){if((t.pendingLanes&4194048)!==0){var r=t.transitionTypes;for(r===null&&(r=t.transitionTypes=[]),t=0;t<i.length;t++){var o=i[t];r.indexOf(o)===-1&&r.push(o)}}}var Tl=null;function XM(t){var i=t.transitionTypes;return t.transitionTypes=null,i}var Al=null,Xd=0,ar=0,Kr=null;function qM(t,i){if(Al===null){var r=Al=[];Xd=0,ar=op(),Kr={status:"pending",value:void 0,then:function(o){r.push(o)}}}return Xd++,i.then($_,$_),i}function $_(){if(--Xd===0&&(Tl=null,Al!==null)){Kr!==null&&(Kr.status="fulfilled");var t=Al;Al=null,ar=0,Kr=null;for(var i=0;i<t.length;i++)(0,t[i])()}}function WM(t,i){var r=[],o={status:"pending",value:null,reason:null,then:function(u){r.push(u)}};return t.then(function(){o.status="fulfilled",o.value=i;for(var u=0;u<r.length;u++)(0,r[u])(i)},function(u){for(o.status="rejected",o.reason=u,u=0;u<r.length;u++)(0,r[u])(void 0)}),o}var ev=we.S;we.S=function(t,i){if(q0=F(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&qM(t,i),Tl!==null)for(var r=mo;r!==null;)J_(r,Tl),r=r.next;if(r=t.types,r!==null){for(var o=mo;o!==null;)J_(o,r),o=o.next;if(ar!==0){o=Tl,o===null&&(o=Tl=[]);for(var u=0;u<r.length;u++){var f=r[u];o.indexOf(f)===-1&&o.push(f)}}}ev!==null&&ev(t,i)};var sr=rt(null);function qd(){var t=sr.current;return t!==null?t:Yt.pooledCache}function nu(t,i){i===null?Pe(sr,sr.current):Pe(sr,i.pool)}function tv(){var t=qd();return t===null?null:{parent:cn._currentValue,pool:t}}var Qr=Error(s(460)),Wd=Error(s(474)),iu=Error(s(542)),au={then:function(){}};function nv(t){return t=t.status,t==="fulfilled"||t==="rejected"}function iv(t,i,r){switch(r=t[r],r===void 0?t.push(i):r!==i&&(i.then(na,na),i=r),i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,sv(t),t===void 0&&!("reason"in i)?Error(s(600)):t;default:if(typeof i.status=="string")i.then(na,na);else{if(t=Yt,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=i,t.status="pending",t.then(function(o){if(i.status==="pending"){var u=i;u.status="fulfilled",u.value=o}},function(o){if(i.status==="pending"){var u=i;u.status="rejected",u.reason=o}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,sv(t),t}throw or=i,Qr}}function rr(t){try{var i=t._init;return i(t._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(or=r,Qr):r}}var or=null;function av(){if(or===null)throw Error(s(459));var t=or;return or=null,t}function sv(t){if(t===Qr||t===iu)throw Error(s(483))}var Jr=null,wl=0;function su(t){var i=wl;return wl+=1,Jr===null&&(Jr=[]),iv(Jr,t,i)}function ls(t,i){i=i.props.ref,t.ref=i!==void 0?i:null}function ru(t,i){throw i.$$typeof===q?Error(s(525)):(t=Object.prototype.toString.call(i),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t)))}function rv(t){function i(J,V){if(t){var te=J.deletions;te===null?(J.deletions=[V],J.flags|=16):te.push(V)}}function r(J,V){if(!t)return null;for(;V!==null;)i(J,V),V=V.sibling;return null}function o(J){for(var V=new Map;J!==null;)J.key===null?V.set(J.index,J):V.set(J.key,J),J=J.sibling;return V}function u(J,V){return J=Ma(J,V),J.index=0,J.sibling=null,J}function f(J,V,te){return J.index=te,t?(te=J.alternate,te!==null?(te=te.index,te<V?(J.flags|=2,V):te):(J.flags|=134217730,V)):(J.flags|=1048576,V)}function v(J){return t&&J.alternate===null&&(J.flags|=134217730),J}function T(J,V,te,pe){return V===null||V.tag!==6?(V=zd(te,J.mode,pe),V.return=J,V):(V=u(V,te),V.return=J,V)}function P(J,V,te,pe){var We=te.type;return We===H?(J=oe(J,V,te.props.children,pe,te.key),ls(J,te),J):V!==null&&(V.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===he&&rr(We)===V.type)?(V=u(V,te.props),ls(V,te),V.return=J,V):(V=Zc(te.type,te.key,te.props,null,J.mode,pe),ls(V,te),V.return=J,V)}function ee(J,V,te,pe){return V===null||V.tag!==4||V.stateNode.containerInfo!==te.containerInfo||V.stateNode.implementation!==te.implementation?(V=Bd(te,J.mode,pe),V.return=J,V):(V=u(V,te.children||[]),V.return=J,V)}function oe(J,V,te,pe,We){return V===null||V.tag!==7?(V=$s(te,J.mode,pe,We),V.return=J,V):(V=u(V,te),V.return=J,V)}function _e(J,V,te){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=zd(""+V,J.mode,te),V.return=J,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case D:return te=Zc(V.type,V.key,V.props,null,J.mode,te),ls(te,V),te.return=J,te;case N:return V=Bd(V,J.mode,te),V.return=J,V;case he:return V=rr(V),_e(J,V,te)}if(Ve(V)||fe(V))return V=$s(V,J.mode,te,null),V.return=J,V;if(typeof V.then=="function")return _e(J,su(V),te);if(V.$$typeof===de)return _e(J,tu(J,V),te);ru(J,V)}return null}function Y(J,V,te,pe){var We=V!==null?V.key:null;if(typeof te=="string"&&te!==""||typeof te=="number"||typeof te=="bigint")return We!==null?null:T(J,V,""+te,pe);if(typeof te=="object"&&te!==null){switch(te.$$typeof){case D:return te.key===We?P(J,V,te,pe):null;case N:return te.key===We?ee(J,V,te,pe):null;case he:return te=rr(te),Y(J,V,te,pe)}if(Ve(te)||fe(te))return We!==null?null:oe(J,V,te,pe,null);if(typeof te.then=="function")return Y(J,V,su(te),pe);if(te.$$typeof===de)return Y(J,V,tu(J,te),pe);ru(J,te)}return null}function se(J,V,te,pe,We){if(typeof pe=="string"&&pe!==""||typeof pe=="number"||typeof pe=="bigint")return J=J.get(te)||null,T(V,J,""+pe,We);if(typeof pe=="object"&&pe!==null){switch(pe.$$typeof){case D:return J=J.get(pe.key===null?te:pe.key)||null,P(V,J,pe,We);case N:return J=J.get(pe.key===null?te:pe.key)||null,ee(V,J,pe,We);case he:return pe=rr(pe),se(J,V,te,pe,We)}if(Ve(pe)||fe(pe))return J=J.get(te)||null,oe(V,J,pe,We,null);if(typeof pe.then=="function")return se(J,V,te,su(pe),We);if(pe.$$typeof===de)return se(J,V,te,tu(V,pe),We);ru(V,pe)}return null}function Be(J,V,te,pe){for(var We=null,wt=null,it=V,lt=V=0,dn=null;it!==null&&lt<te.length;lt++){it.index>lt?(dn=it,it=null):dn=it.sibling;var Dt=Y(J,it,te[lt],pe);if(Dt===null){it===null&&(it=dn);break}t&&it&&Dt.alternate===null&&i(J,it),V=f(Dt,V,lt),wt===null?We=Dt:wt.sibling=Dt,wt=Dt,it=dn}if(lt===te.length)return r(J,it),bt&&Ta(J,lt),We;if(it===null){for(;lt<te.length;lt++)it=_e(J,te[lt],pe),it!==null&&(V=f(it,V,lt),wt===null?We=it:wt.sibling=it,wt=it);return bt&&Ta(J,lt),We}for(it=o(it);lt<te.length;lt++)dn=se(it,J,lt,te[lt],pe),dn!==null&&(t&&(Dt=dn.alternate,Dt!==null&&it.delete(Dt.key===null?lt:Dt.key)),V=f(dn,V,lt),wt===null?We=dn:wt.sibling=dn,wt=dn);return t&&it.forEach(function(ws){return i(J,ws)}),bt&&Ta(J,lt),We}function Qe(J,V,te,pe){if(te==null)throw Error(s(151));for(var We=null,wt=null,it=V,lt=V=0,dn=null,Dt=te.next();it!==null&&!Dt.done;lt++,Dt=te.next()){it.index>lt?(dn=it,it=null):dn=it.sibling;var ws=Y(J,it,Dt.value,pe);if(ws===null){it===null&&(it=dn);break}t&&it&&ws.alternate===null&&i(J,it),V=f(ws,V,lt),wt===null?We=ws:wt.sibling=ws,wt=ws,it=dn}if(Dt.done)return r(J,it),bt&&Ta(J,lt),We;if(it===null){for(;!Dt.done;lt++,Dt=te.next())Dt=_e(J,Dt.value,pe),Dt!==null&&(V=f(Dt,V,lt),wt===null?We=Dt:wt.sibling=Dt,wt=Dt);return bt&&Ta(J,lt),We}for(it=o(it);!Dt.done;lt++,Dt=te.next())Dt=se(it,J,lt,Dt.value,pe),Dt!==null&&(t&&(dn=Dt.alternate,dn!==null&&it.delete(dn.key===null?lt:dn.key)),V=f(Dt,V,lt),wt===null?We=Dt:wt.sibling=Dt,wt=Dt);return t&&it.forEach(function(wT){return i(J,wT)}),bt&&Ta(J,lt),We}function _t(J,V,te,pe){if(typeof te=="object"&&te!==null&&te.type===H&&te.key===null&&te.props.ref===void 0&&(te=te.props.children),typeof te=="object"&&te!==null){switch(te.$$typeof){case D:e:{for(var We=te.key;V!==null;){if(V.key===We){if(We=te.type,We===H){if(V.tag===7){r(J,V.sibling),pe=u(V,te.props.children),ls(pe,te),pe.return=J,J=pe;break e}}else if(V.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===he&&rr(We)===V.type){r(J,V.sibling),pe=u(V,te.props),ls(pe,te),pe.return=J,J=pe;break e}r(J,V);break}else i(J,V);V=V.sibling}te.type===H?(pe=$s(te.props.children,J.mode,pe,te.key),ls(pe,te),pe.return=J,J=pe):(pe=Zc(te.type,te.key,te.props,null,J.mode,pe),ls(pe,te),pe.return=J,J=pe)}return v(J);case N:e:{for(We=te.key;V!==null;){if(V.key===We)if(V.tag===4&&V.stateNode.containerInfo===te.containerInfo&&V.stateNode.implementation===te.implementation){r(J,V.sibling),pe=u(V,te.children||[]),pe.return=J,J=pe;break e}else{r(J,V);break}else i(J,V);V=V.sibling}pe=Bd(te,J.mode,pe),pe.return=J,J=pe}return v(J);case he:return te=rr(te),_t(J,V,te,pe)}if(Ve(te))return Be(J,V,te,pe);if(fe(te)){if(We=fe(te),typeof We!="function")throw Error(s(150));return te=We.call(te),Qe(J,V,te,pe)}if(typeof te.then=="function")return _t(J,V,su(te),pe);if(te.$$typeof===de)return _t(J,V,tu(J,te),pe);ru(J,te)}return typeof te=="string"&&te!==""||typeof te=="number"||typeof te=="bigint"?(te=""+te,V!==null&&V.tag===6?(r(J,V.sibling),pe=u(V,te),pe.return=J,J=pe):(r(J,V),pe=zd(te,J.mode,pe),pe.return=J,J=pe),v(J)):r(J,V)}return function(J,V,te,pe){try{wl=0;var We=_t(J,V,te,pe);return Jr=null,We}catch(it){if(it===Qr||it===iu)throw it;var wt=Kn(29,it,null,J.mode);return wt.lanes=pe,wt.return=J,wt}finally{}}}var lr=rv(!0),ov=rv(!1),cs=!1;function Yd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Zd(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function us(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function fs(t,i,r){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(It&2)!==0){var u=o.pending;return u===null?i.next=i:(i.next=u.next,u.next=i),o.pending=i,i=Yc(t),j_(t,null,r),i}return Wc(t,o,i,r),Yc(t)}function Cl(t,i,r){if(i=i.updateQueue,i!==null&&(i=i.shared,(r&4194048)!==0)){var o=i.lanes;o&=t.pendingLanes,r|=o,i.lanes=r,ie(t,r)}}function Kd(t,i){var r=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,r===o)){var u=null,f=null;if(r=r.firstBaseUpdate,r!==null){do{var v={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};f===null?u=f=v:f=f.next=v,r=r.next}while(r!==null);f===null?u=f=i:f=f.next=i}else u=f=i;r={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},t.updateQueue=r;return}t=r.lastBaseUpdate,t===null?r.firstBaseUpdate=i:t.next=i,r.lastBaseUpdate=i}var Qd=!1;function Rl(){if(Qd){var t=Kr;if(t!==null)throw t}}function Nl(t,i,r,o){Qd=!1;var u=t.updateQueue;cs=!1;var f=u.firstBaseUpdate,v=u.lastBaseUpdate,T=u.shared.pending;if(T!==null){u.shared.pending=null;var P=T,ee=P.next;P.next=null,v===null?f=ee:v.next=ee,v=P;var oe=t.alternate;oe!==null&&(oe=oe.updateQueue,T=oe.lastBaseUpdate,T!==v&&(T===null?oe.firstBaseUpdate=ee:T.next=ee,oe.lastBaseUpdate=P))}if(f!==null){var _e=u.baseState;v=0,oe=ee=P=null,T=f;do{var Y=T.lane&-536870913,se=Y!==T.lane;if(se?(At&Y)===Y:(o&Y)===Y){Y!==0&&Y===ar&&(Qd=!0),oe!==null&&(oe=oe.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});e:{var Be=t,Qe=T;Y=i;var _t=r;switch(Qe.tag){case 1:if(Be=Qe.payload,typeof Be=="function"){_e=Be.call(_t,_e,Y);break e}_e=Be;break e;case 3:Be.flags=Be.flags&-65537|128;case 0:if(Be=Qe.payload,Y=typeof Be=="function"?Be.call(_t,_e,Y):Be,Y==null)break e;_e=z({},_e,Y);break e;case 2:cs=!0}}Y=T.callback,Y!==null&&(t.flags|=64,se&&(t.flags|=8192),se=u.callbacks,se===null?u.callbacks=[Y]:se.push(Y))}else se={lane:Y,tag:T.tag,payload:T.payload,callback:T.callback,next:null},oe===null?(ee=oe=se,P=_e):oe=oe.next=se,v|=Y;if(T=T.next,T===null){if(T=u.shared.pending,T===null)break;se=T,T=se.next,se.next=null,u.lastBaseUpdate=se,u.shared.pending=null}}while(!0);oe===null&&(P=_e),u.baseState=P,u.firstBaseUpdate=ee,u.lastBaseUpdate=oe,f===null&&(u.shared.lanes=0),vs|=v,t.lanes=v,t.memoizedState=_e}}function lv(t,i){if(typeof t!="function")throw Error(s(191,t));t.call(i)}function cv(t,i){var r=t.callbacks;if(r!==null)for(t.callbacks=null,t=0;t<r.length;t++)lv(r[t],i)}var ds=rt(null),ou=rt(0);function uv(t,i){t=Ua,Pe(ou,t),Pe(ds,i),Ua=t|i.baseLanes}function Jd(){Pe(ou,Ua),Pe(ds,ds.current)}function $d(){Ua=ou.current,tt(ds),tt(ou)}var Cn=rt(null),In=null;function hs(t){var i=t.alternate;Pe(Rn,Rn.current&1),Pe(Cn,t),In===null&&(i===null||ds.current!==null||i.memoizedState!==null)&&(In=t)}function eh(t){Pe(Rn,Rn.current),Pe(Cn,t),In===null&&(In=t)}function fv(t){t.tag===22?(Pe(Rn,Rn.current),Pe(Cn,t),In===null&&(In=t)):ps()}function ps(){Pe(Rn,Rn.current),Pe(Cn,Cn.current)}function oi(t){tt(Cn),In===t&&(In=null),tt(Rn)}var Rn=rt(0);function Dl(t,i){Pe(Cn,Cn.current),Pe(Rn,i)}function th(t){tt(Rn),tt(Cn),In===t&&(In=null)}function lu(t){for(var i=t;i!==null;){if(i.tag===13){var r=i.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||Ep(r)||Mp(r)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!=="independent"){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Ca=0,gt=null,Vt=null,un=null,cu=!1,$r=!1,cr=!1,uu=0,Ul=0,eo=null,YM=0;function an(){throw Error(s(321))}function nh(t,i){if(i===null)return!1;for(var r=0;r<i.length&&r<t.length;r++)if(!ri(t[r],i[r]))return!1;return!0}function ih(t,i,r,o,u,f){return Ca=f,gt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,we.H=t===null||t.memoizedState===null?Yv:Zv,cr=!1,f=r(o,u),cr=!1,$r&&(f=hv(i,r,o,u)),dv(t),f}function dv(t){we.H=_u;var i=Vt!==null&&Vt.next!==null;if(Ca=0,un=Vt=gt=null,cu=!1,Ul=0,eo=null,i)throw Error(s(300));t===null||fn||(t=t.dependencies,t!==null&&eu(t)&&(fn=!0))}function hv(t,i,r,o){gt=t;var u=0;do{if($r&&(eo=null),Ul=0,$r=!1,25<=u)throw Error(s(301));if(u+=1,un=Vt=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}we.H=n1,f=i(r,o)}while($r);return f}function ZM(){var t=we.H,i=t.useState()[0];return i=typeof i.then=="function"?Ll(i):i,t=t.useState()[0],(Vt!==null?Vt.memoizedState:null)!==t&&(gt.flags|=1024),i}function ah(){var t=uu!==0;return uu=0,t}function sh(t,i,r){i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~r}function rh(t){if(cu){for(t=t.memoizedState;t!==null;){var i=t.queue;i!==null&&(i.pending=null),t=t.next}cu=!1}Ca=0,un=Vt=gt=null,$r=!1,Ul=uu=0,eo=null}function Vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?gt.memoizedState=un=t:un=un.next=t,un}function on(){if(Vt===null){var t=gt.alternate;t=t!==null?t.memoizedState:null}else t=Vt.next;var i=un===null?gt.memoizedState:un.next;if(i!==null)un=i,Vt=t;else{if(t===null)throw gt.alternate===null?Error(s(467)):Error(s(310));Vt=t,t={memoizedState:Vt.memoizedState,baseState:Vt.baseState,baseQueue:Vt.baseQueue,queue:Vt.queue,next:null},un===null?gt.memoizedState=un=t:un=un.next=t}return un}function fu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ll(t){var i=Ul;return Ul+=1,eo===null&&(eo=[]),t=iv(eo,t,i),i=gt,(un===null?i.memoizedState:un.next)===null&&(i=i.alternate,we.H=i===null||i.memoizedState===null?Yv:Zv),t}function du(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Ll(t);if(t.$$typeof===W)return;if(t.$$typeof===de)return wn(t)}throw Error(s(438,String(t)))}function oh(t){var i=null,r=gt.updateQueue;if(r!==null&&(i=r.memoCache),i==null){var o=gt.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(i={data:o.data.map(function(u){return u.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),r===null&&(r=fu(),gt.updateQueue=r),r.memoCache=i,r=i.data[i.index],r===void 0)for(r=i.data[i.index]=Array(t),o=0;o<t;o++)r[o]=at;return i.index++,r}function Ra(t,i){return typeof i=="function"?i(t):i}function hu(t){var i=on();return lh(i,Vt,t)}function lh(t,i,r){var o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=r;var u=t.baseQueue,f=o.pending;if(f!==null){if(u!==null){var v=u.next;u.next=f.next,f.next=v}i.baseQueue=u=f,o.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{i=u.next;var T=v=null,P=null,ee=i,oe=!1;do{var _e=ee.lane&-536870913;if(_e!==ee.lane?(At&_e)===_e:(Ca&_e)===_e){var Y=ee.revertLane;if(Y===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null}),_e===ar&&(oe=!0);else if((Ca&Y)===Y){ee=ee.next,Y===ar&&(oe=!0);continue}else _e={lane:0,revertLane:ee.revertLane,gesture:null,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null},P===null?(T=P=_e,v=f):P=P.next=_e,gt.lanes|=Y,vs|=Y;_e=ee.action,cr&&r(f,_e),f=ee.hasEagerState?ee.eagerState:r(f,_e)}else Y={lane:_e,revertLane:ee.revertLane,gesture:ee.gesture,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null},P===null?(T=P=Y,v=f):P=P.next=Y,gt.lanes|=_e,vs|=_e;ee=ee.next}while(ee!==null&&ee!==i);if(P===null?v=f:P.next=T,!ri(f,t.memoizedState)&&(fn=!0,oe&&(r=Kr,r!==null)))throw r;t.memoizedState=f,t.baseState=v,t.baseQueue=P,o.lastRenderedState=f}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function ch(t){var i=on(),r=i.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=t;var o=r.dispatch,u=r.pending,f=i.memoizedState;if(u!==null){r.pending=null;var v=u=u.next;do f=t(f,v.action),v=v.next;while(v!==u);ri(f,i.memoizedState)||(fn=!0),i.memoizedState=f,i.baseQueue===null&&(i.baseState=f),r.lastRenderedState=f}return[f,o]}function pv(t,i,r){var o=gt,u=on(),f=bt;if(f){if(r===void 0)throw Error(s(407));r=r()}else r=i();var v=!ri((Vt||u).memoizedState,r);if(v&&(u.memoizedState=r,fn=!0),u=u.queue,dh(_v.bind(null,o,u,t),[t]),t=u.getSnapshot!==i||v||un!==null&&(un.memoizedState.tag&1)!==0,to(t?9:8,{destroy:void 0},gv.bind(null,o,u,r,i),null),t){if(o.flags|=2048,Yt===null)throw Error(s(349));f||(Ca&127)!==0||mv(o,i,r)}return r}function mv(t,i,r){t.flags|=16384,t={getSnapshot:i,value:r},i=gt.updateQueue,i===null?(i=fu(),gt.updateQueue=i,i.stores=[t]):(r=i.stores,r===null?i.stores=[t]:r.push(t))}function gv(t,i,r,o){i.value=r,i.getSnapshot=o,vv(i)&&yv(t)}function _v(t,i,r){return r(function(){vv(i)&&yv(t)})}function vv(t){var i=t.getSnapshot;t=t.value;try{var r=i();return!ri(t,r)}catch{return!0}}function yv(t){var i=Js(t,2);i!==null&&ei(i,t,2)}function uh(t){var i=Vn();if(typeof t=="function"){var r=t;if(t=r(),cr){ln(!0);try{r()}finally{ln(!1)}}}return i.memoizedState=i.baseState=t,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:t},i}function xv(t,i,r,o){return t.baseState=r,lh(t,Vt,typeof o=="function"?o:Ra)}function KM(t,i,r,o,u){if(gu(t))throw Error(s(485));if(t=i.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};we.T!==null?r(!0):f.isTransition=!1,o(f),r=i.pending,r===null?(f.next=i.pending=f,Sv(i,f)):(f.next=r.next,i.pending=r.next=f)}}function Sv(t,i){var r=i.action,o=i.payload,u=t.state;if(i.isTransition){var f=we.T,v={};v.types=f!==null?f.types:null,we.T=v;try{var T=r(u,o),P=we.S;P!==null&&P(v,T),bv(t,i,T)}catch(ee){fh(t,i,ee)}finally{f!==null&&v.types!==null&&(f.types=v.types),we.T=f}}else try{f=r(u,o),bv(t,i,f)}catch(ee){fh(t,i,ee)}}function bv(t,i,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(o){Ev(t,i,o)},function(o){return fh(t,i,o)}):Ev(t,i,r)}function Ev(t,i,r){i.status="fulfilled",i.value=r,Mv(i),t.state=r,i=t.pending,i!==null&&(r=i.next,r===i?t.pending=null:(r=r.next,i.next=r,Sv(t,r)))}function fh(t,i,r){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do i.status="rejected",i.reason=r,Mv(i),i=i.next;while(i!==o)}t.action=null}function Mv(t){t=t.listeners;for(var i=0;i<t.length;i++)(0,t[i])()}function Tv(t,i){return i}function Av(t,i){if(bt){var r=Yt.formState;if(r!==null){e:{var o=gt;if(bt){if(Qt){t:{for(var u=Qt,f=Mi;u.nodeType!==8;){if(!f){u=null;break t}if(u=Ai(u.nextSibling),u===null){u=null;break t}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Qt=Ai(u.nextSibling),o=u.data==="F!";break e}}rs(o)}o=!1}o&&(i=r[0])}}return r=Vn(),r.memoizedState=r.baseState=i,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Tv,lastRenderedState:i},r.queue=o,r=Xv.bind(null,gt,o),o.dispatch=r,o=uh(!1),f=_h.bind(null,gt,!1,o.queue),o=Vn(),u={state:i,dispatch:null,action:t,pending:null},o.queue=u,r=KM.bind(null,gt,u,f,r),u.dispatch=r,o.memoizedState=t,[i,r,!1]}function wv(t){var i=on();return Cv(i,Vt,t)}function Cv(t,i,r){if(i=lh(t,i,Tv)[0],t=hu(Ra)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var o=Ll(i)}catch(v){throw v===Qr?iu:v}else o=i;i=on();var u=i.queue,f=u.dispatch;return r!==i.memoizedState&&(gt.flags|=2048,to(9,{destroy:void 0},QM.bind(null,u,r),null)),[o,f,t]}function QM(t,i){t.action=i}function Rv(t){var i=on(),r=Vt;if(r!==null)return Cv(i,r,t);on(),i=i.memoizedState,r=on();var o=r.queue.dispatch;return r.memoizedState=t,[i,o,!1]}function to(t,i,r,o){return t={tag:t,create:r,deps:o,inst:i,next:null},i=gt.updateQueue,i===null&&(i=fu(),gt.updateQueue=i),r=i.lastEffect,r===null?i.lastEffect=t.next=t:(o=r.next,r.next=t,t.next=o,i.lastEffect=t),t}function Nv(){return on().memoizedState}function pu(t,i,r,o){var u=Vn();gt.flags|=t,u.memoizedState=to(1|i,{destroy:void 0},r,o===void 0?null:o)}function mu(t,i,r,o){var u=on();o=o===void 0?null:o;var f=u.memoizedState.inst;Vt!==null&&o!==null&&nh(o,Vt.memoizedState.deps)?u.memoizedState=to(i,f,r,o):(gt.flags|=t,u.memoizedState=to(1|i,f,r,o))}function Dv(t,i){pu(8390656,8,t,i)}function dh(t,i){mu(2048,8,t,i)}function JM(t){gt.flags|=4;var i=gt.updateQueue;if(i===null)i=fu(),gt.updateQueue=i,i.events=[t];else{var r=i.events;r===null?i.events=[t]:r.push(t)}}function Uv(t){var i=on().memoizedState;return JM({ref:i,nextImpl:t}),function(){if((It&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}function Lv(t,i){return mu(4,2,t,i)}function Ov(t,i){return mu(4,4,t,i)}function Iv(t,i){if(typeof i=="function"){t=t();var r=i(t);return function(){typeof r=="function"?r():i(null)}}if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Pv(t,i,r){r=r!=null?r.concat([t]):null,mu(4,4,Iv.bind(null,i,t),r)}function hh(){}function zv(t,i){var r=on();i=i===void 0?null:i;var o=r.memoizedState;return i!==null&&nh(i,o[1])?o[0]:(r.memoizedState=[t,i],t)}function Bv(t,i){var r=on();i=i===void 0?null:i;var o=r.memoizedState;if(i!==null&&nh(i,o[1]))return o[0];if(o=t(),cr){ln(!0);try{t()}finally{ln(!1)}}return r.memoizedState=[o,i],o}function ph(t,i,r){return r===void 0||(Ca&1073741824)!==0&&(At&261930)===0?t.memoizedState=i:(t.memoizedState=r,t=Y0(),gt.lanes|=t,vs|=t,r)}function Fv(t,i,r,o){return ri(r,i)?r:ds.current!==null?(t=ph(t,r,o),ri(t,i)||(fn=!0),t):(Ca&106)===0||(Ca&1073741824)!==0&&(At&261930)===0?(fn=!0,t.memoizedState=r):(t=Y0(),gt.lanes|=t,vs|=t,i)}function Hv(t,i,r,o,u){var f=Ue.p;Ue.p=f!==0&&8>f?f:8;var v=we.T,T={};T.types=v!==null?v.types:null,we.T=T,_h(t,!1,i,r);try{var P=u(),ee=we.S;if(ee!==null&&ee(T,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var oe=WM(P,o);Ol(t,i,oe,fi(t))}else Ol(t,i,o,fi(t))}catch(_e){Ol(t,i,{then:function(){},status:"rejected",reason:_e},fi())}finally{Ue.p=f,v!==null&&T.types!==null&&(v.types=T.types),we.T=v}}function $M(){}function mh(t,i,r,o){if(t.tag!==5)throw Error(s(476));var u=kv(t).queue;Hv(t,u,i,xt,r===null?$M:function(){return Vv(t),r(o)})}function kv(t){var i=t.memoizedState;if(i!==null)return i;i={memoizedState:xt,baseState:xt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:xt},next:null};var r={};return i.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:r},next:null},t.memoizedState=i,t=t.alternate,t!==null&&(t.memoizedState=i),i}function Vv(t){var i=kv(t);i.next===null&&(i=t.alternate.memoizedState),Ol(t,i.next.queue,{},fi())}function gh(){return wn(So)}function Gv(){return on().memoizedState}function jv(){return on().memoizedState}function e1(t){for(var i=t.return;i!==null;){switch(i.tag){case 24:case 3:var r=fi();t=us(r);var o=fs(i,t,r);o!==null&&(ei(o,i,r),Cl(o,i,r)),i={cache:jd()},t.payload=i;return}i=i.return}}function t1(t,i,r){var o=fi();r={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},gu(t)?qv(i,r):(r=Id(t,i,r,o),r!==null&&(ei(r,t,o),Wv(r,i,o)))}function Xv(t,i,r){var o=fi();Ol(t,i,r,o)}function Ol(t,i,r,o){var u={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(gu(t))qv(i,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=i.lastRenderedReducer,f!==null))try{var v=i.lastRenderedState,T=f(v,r);if(u.hasEagerState=!0,u.eagerState=T,ri(T,v))return Wc(t,i,u,0),Yt===null&&qc(),!1}catch{}finally{}if(r=Id(t,i,u,o),r!==null)return ei(r,t,o),Wv(r,i,o),!0}return!1}function _h(t,i,r,o){if(o={lane:2,revertLane:op(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},gu(t)){if(i)throw Error(s(479))}else i=Id(t,r,o,2),i!==null&&ei(i,t,2)}function gu(t){var i=t.alternate;return t===gt||i!==null&&i===gt}function qv(t,i){$r=cu=!0;var r=t.pending;r===null?i.next=i:(i.next=r.next,r.next=i),t.pending=i}function Wv(t,i,r){if((r&4194048)!==0){var o=i.lanes;o&=t.pendingLanes,r|=o,i.lanes=r,ie(t,r)}}var _u={readContext:wn,use:du,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},Yv={readContext:wn,use:du,useCallback:function(t,i){return Vn().memoizedState=[t,i===void 0?null:i],t},useContext:wn,useEffect:Dv,useImperativeHandle:function(t,i,r){r=r!=null?r.concat([t]):null,pu(4194308,4,Iv.bind(null,i,t),r)},useLayoutEffect:function(t,i){return pu(4194308,4,t,i)},useInsertionEffect:function(t,i){pu(4,2,t,i)},useMemo:function(t,i){var r=Vn();i=i===void 0?null:i;var o=t();if(cr){ln(!0);try{t()}finally{ln(!1)}}return r.memoizedState=[o,i],o},useReducer:function(t,i,r){var o=Vn();if(r!==void 0){var u=r(i);if(cr){ln(!0);try{r(i)}finally{ln(!1)}}}else u=i;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=t1.bind(null,gt,t),[o.memoizedState,t]},useRef:function(t){var i=Vn();return t={current:t},i.memoizedState=t},useState:function(t){t=uh(t);var i=t.queue,r=Xv.bind(null,gt,i);return i.dispatch=r,[t.memoizedState,r]},useDebugValue:hh,useDeferredValue:function(t,i){var r=Vn();return ph(r,t,i)},useTransition:function(){var t=uh(!1);return t=Hv.bind(null,gt,t.queue,!0,!1),Vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,i,r){var o=gt,u=Vn();if(bt){if(r===void 0)throw Error(s(407));r=r()}else{if(r=i(),Yt===null)throw Error(s(349));(At&127)!==0||mv(o,i,r)}u.memoizedState=r;var f={value:r,getSnapshot:i};return u.queue=f,Dv(_v.bind(null,o,f,t),[t]),o.flags|=2048,to(9,{destroy:void 0},gv.bind(null,o,f,r,i),null),r},useId:function(){var t=Vn(),i=Yt.identifierPrefix;if(bt){var r=aa,o=ia;r=(o&~(1<<32-pn(o)-1)).toString(32)+r,i="_"+i+"R_"+r,r=uu++,0<r&&(i+="H"+r.toString(32)),i+="_"}else r=YM++,i="_"+i+"r_"+r.toString(32)+"_";return t.memoizedState=i},useHostTransitionStatus:gh,useFormState:Av,useActionState:Av,useOptimistic:function(t){var i=Vn();i.memoizedState=i.baseState=t;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=r,i=_h.bind(null,gt,!0,r),r.dispatch=i,[t,i]},useMemoCache:oh,useCacheRefresh:function(){return Vn().memoizedState=e1.bind(null,gt)},useEffectEvent:function(t){var i=Vn(),r={impl:t};return i.memoizedState=r,function(){if((It&2)!==0)throw Error(s(440));return r.impl.apply(void 0,arguments)}}},Zv={readContext:wn,use:du,useCallback:zv,useContext:wn,useEffect:dh,useImperativeHandle:Pv,useInsertionEffect:Lv,useLayoutEffect:Ov,useMemo:Bv,useReducer:hu,useRef:Nv,useState:function(){return hu(Ra)},useDebugValue:hh,useDeferredValue:function(t,i){var r=on();return Fv(r,Vt.memoizedState,t,i)},useTransition:function(){var t=hu(Ra)[0],i=on().memoizedState;return[typeof t=="boolean"?t:Ll(t),i]},useSyncExternalStore:pv,useId:Gv,useHostTransitionStatus:gh,useFormState:wv,useActionState:wv,useOptimistic:function(t,i){var r=on();return xv(r,Vt,t,i)},useMemoCache:oh,useCacheRefresh:jv,useEffectEvent:Uv},n1={readContext:wn,use:du,useCallback:zv,useContext:wn,useEffect:dh,useImperativeHandle:Pv,useInsertionEffect:Lv,useLayoutEffect:Ov,useMemo:Bv,useReducer:ch,useRef:Nv,useState:function(){return ch(Ra)},useDebugValue:hh,useDeferredValue:function(t,i){var r=on();return Vt===null?ph(r,t,i):Fv(r,Vt.memoizedState,t,i)},useTransition:function(){var t=ch(Ra)[0],i=on().memoizedState;return[typeof t=="boolean"?t:Ll(t),i]},useSyncExternalStore:pv,useId:Gv,useHostTransitionStatus:gh,useFormState:Rv,useActionState:Rv,useOptimistic:function(t,i){var r=on();return Vt!==null?xv(r,Vt,t,i):(r.baseState=t,[t,r.queue.dispatch])},useMemoCache:oh,useCacheRefresh:jv,useEffectEvent:Uv};function vh(t,i,r,o){i=t.memoizedState,r=r(o,i),r=r==null?i:z({},i,r),t.memoizedState=r,t.lanes===0&&(t.updateQueue.baseState=r)}var yh={enqueueSetState:function(t,i,r){t=t._reactInternals;var o=fi(),u=us(o);u.payload=i,r!=null&&(u.callback=r),i=fs(t,u,o),i!==null&&(ei(i,t,o),Cl(i,t,o))},enqueueReplaceState:function(t,i,r){t=t._reactInternals;var o=fi(),u=us(o);u.tag=1,u.payload=i,r!=null&&(u.callback=r),i=fs(t,u,o),i!==null&&(ei(i,t,o),Cl(i,t,o))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var r=fi(),o=us(r);o.tag=2,i!=null&&(o.callback=i),i=fs(t,o,r),i!==null&&(ei(i,t,r),Cl(i,t,r))}};function Kv(t,i,r,o,u,f,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,f,v):i.prototype&&i.prototype.isPureReactComponent?!xl(r,o)||!xl(u,f):!0}function Qv(t,i,r,o){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(r,o),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(r,o),i.state!==t&&yh.enqueueReplaceState(i,i.state,null)}function ur(t,i){var r=i;if("ref"in i){r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}if(t=t.defaultProps){r===i&&(r=z({},r));for(var u in t)r[u]===void 0&&(r[u]=t[u])}return r}function Jv(t){Xc(t)}function $v(t){console.error(t)}function e0(t){Xc(t)}function vu(t,i){try{var r=t.onUncaughtError;r(i.value,{componentStack:i.stack})}catch(o){setTimeout(function(){throw o})}}function t0(t,i,r){try{var o=t.onCaughtError;o(r.value,{componentStack:r.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function xh(t,i,r){return r=us(r),r.tag=3,r.payload={element:null},r.callback=function(){vu(t,i)},r}function n0(t){return t=us(t),t.tag=3,t}function i0(t,i,r,o){var u=r.type.getDerivedStateFromError;if(typeof u=="function"){var f=o.value;t.payload=function(){return u(f)},t.callback=function(){t0(i,r,o)}}var v=r.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){t0(i,r,o),typeof u!="function"&&(ys===null?ys=new Set([this]):ys.add(this));var T=o.stack;this.componentDidCatch(o.value,{componentStack:T!==null?T:""})})}function i1(t,i,r,o,u){if(r.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(i=r.alternate,i!==null&&nr(i,r,u,!0),r=Cn.current,r!==null){switch(r.tag){case 31:case 13:case 19:return In===null?Fu():r.alternate===null&&sn===0&&(sn=3),r.flags&=-257,r.flags|=65536,r.lanes=u,o===au?r.flags|=16384:(i=r.updateQueue,i===null?r.updateQueue=new Set([o]):i.add(o),ap(t,o,u)),!1;case 22:return r.flags|=65536,o===au?r.flags|=16384:(i=r.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([o])},r.updateQueue=i):(r=i.retryQueue,r===null?i.retryQueue=new Set([o]):r.add(o)),ap(t,o,u)),!1}throw Error(s(435,r.tag))}return ap(t,o,u),Fu(),!1}if(bt)return i=Cn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=u,o!==Hd&&(t=Error(s(422),{cause:o}),El(Si(t,r)))):(o!==Hd&&(i=Error(s(423),{cause:o}),El(Si(i,r))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=Si(o,r),u=xh(t.stateNode,o,u),Kd(t,u),sn!==4&&(sn=2)),!1;var f=Error(s(520),{cause:o});if(f=Si(f,r),Vl===null?Vl=[f]:Vl.push(f),sn!==4&&(sn=2),i===null)return!0;o=Si(o,r),r=i;do{switch(r.tag){case 3:return r.flags|=65536,t=u&-u,r.lanes|=t,t=xh(r.stateNode,o,t),Kd(r,t),!1;case 1:if(i=r.type,f=r.stateNode,(r.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ys===null||!ys.has(f))))return r.flags|=65536,u&=-u,r.lanes|=u,u=n0(u),i0(u,t,r,o),Kd(r,u),!1;break;case 22:if(r.memoizedState!==null)return r.flags|=65536,!1}r=r.return}while(r!==null);return!1}var Sh=Error(s(461)),fn=!1;function _n(t,i,r,o){i.child=t===null?ov(i,null,r,o):lr(i,t.child,r,o)}function a0(t,i,r,o,u){r=r.render;var f=i.ref;if("ref"in o){var v={};for(var T in o)T!=="ref"&&(v[T]=o[T])}else v=o;return ir(i),o=ih(t,i,r,v,f,u),T=ah(),t!==null&&!fn?(sh(t,i,u),Na(t,i,u)):(bt&&T&&Qc(i),i.flags|=1,_n(t,i,o,u),i.child)}function s0(t,i,r,o,u){if(t===null){var f=r.type;return typeof f=="function"&&!Pd(f)&&f.defaultProps===void 0&&r.compare===null?(i.tag=15,i.type=f,r0(t,i,f,o,u)):(t=Zc(r.type,null,o,i,i.mode,u),t.ref=i.ref,t.return=i,i.child=t)}if(f=t.child,!Rh(t,u)){var v=f.memoizedProps;if(r=r.compare,r=r!==null?r:xl,r(v,o)&&t.ref===i.ref)return Na(t,i,u)}return i.flags|=1,t=Ma(f,o),t.ref=i.ref,t.return=i,i.child=t}function r0(t,i,r,o,u){if(t!==null){var f=t.memoizedProps;if(xl(f,o)&&t.ref===i.ref)if(fn=!1,i.pendingProps=o=f,Rh(t,u))(t.flags&131072)!==0&&(fn=!0);else return i.lanes=t.lanes,Na(t,i,u)}return bh(t,i,r,o,u)}function o0(t,i,r,o){var u=o.children,f=t!==null?t.memoizedState:null;if(t===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((i.flags&128)!==0){if(f=f!==null?f.baseLanes|r:r,t!==null){for(o=i.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~f}else o=0,i.child=null;return l0(t,i,f,r,o)}if((r&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},t!==null&&nu(i,f!==null?f.cachePool:null),f!==null?uv(i,f):Jd(),fv(i);else return o=i.lanes=536870912,l0(t,i,f!==null?f.baseLanes|r:r,r,o)}else f!==null?(nu(i,f.cachePool),uv(i,f),ps(),i.memoizedState=null):(t!==null&&nu(i,null),Jd(),ps());return _n(t,i,u,r),i.child}function Il(t,i){return t!==null&&t.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function l0(t,i,r,o,u){var f=qd();return f=f===null?null:{parent:cn._currentValue,pool:f},i.memoizedState={baseLanes:r,cachePool:f},t!==null&&nu(i,null),Jd(),fv(i),t!==null&&nr(t,i,o,!0),i.childLanes=u,null}function yu(t,i){return i=xu({mode:i.mode,children:i.children},t.mode),i.ref=t.ref,t.child=i,i.return=t,i}function c0(t,i,r){return lr(i,t.child,null,r),t=yu(i,i.pendingProps),t.flags|=2,oi(i),i.memoizedState=null,t}function a1(t,i,r){var o=i.pendingProps,u=(i.flags&128)!==0;if(i.flags&=-129,t===null){if(bt){if(o.mode==="hidden")return t=yu(i,o),i.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Il(null,t);if(eh(i),(t=Qt)?(t=Iy(t,Mi),t=t!==null&&t.data==="&"?t:null,t!==null&&(i.memoizedState={dehydrated:t,treeContext:as!==null?{id:ia,overflow:aa}:null,retryLane:536870912,hydrationErrors:null},r=q_(t),r.return=i,i.child=r,bn=i,Qt=null)):t=null,t===null)throw rs(i);return i.lanes=536870912,null}return yu(i,o)}var f=t.memoizedState;if(f!==null){var v=f.dehydrated;if(eh(i),u)if(i.flags&256)i.flags&=-257,i=c0(t,i,r);else if(i.memoizedState!==null)i.child=t.child,i.flags|=128,i=null;else throw Error(s(558));else if(fn||nr(t,i,r,!1),u=(r&t.childLanes)!==0,fn||u){if(ds.current===null){if(o=Yt,o!==null&&(v=X(o,r),v!==0&&v!==f.retryLane))throw f.retryLane=v,Js(t,v),ei(o,t,v),Sh;Fu()}i=c0(t,i,r)}else t=f.treeContext,Qt=Ai(v.nextSibling),bn=i,bt=!0,ss=null,Mi=!1,t!==null&&Z_(i,t),i=yu(i,o),i.flags|=134221824;return i}return t=Ma(t.child,{mode:o.mode,children:o.children}),t.ref=i.ref,i.child=t,t.return=i,t}function no(t,i){var r=i.ref;if(r===null)t!==null&&t.ref!==null&&(i.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(s(284));(t===null||t.ref!==r)&&(i.flags|=4194816)}}function bh(t,i,r,o,u){return ir(i),r=ih(t,i,r,o,void 0,u),o=ah(),t!==null&&!fn?(sh(t,i,u),Na(t,i,u)):(bt&&o&&Qc(i),i.flags|=1,_n(t,i,r,u),i.child)}function u0(t,i,r,o,u,f){return ir(i),i.updateQueue=null,r=hv(i,o,r,u),dv(t),o=ah(),t!==null&&!fn?(sh(t,i,f),Na(t,i,f)):(bt&&o&&Qc(i),i.flags|=1,_n(t,i,r,f),i.child)}function f0(t,i,r,o,u){if(ir(i),i.stateNode===null){var f=qr,v=r.contextType;typeof v=="object"&&v!==null&&(f=wn(v)),f=new r(o,f),i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=yh,i.stateNode=f,f._reactInternals=i,f=i.stateNode,f.props=o,f.state=i.memoizedState,f.refs={},Yd(i),v=r.contextType,f.context=typeof v=="object"&&v!==null?wn(v):qr,f.state=i.memoizedState,v=r.getDerivedStateFromProps,typeof v=="function"&&(vh(i,r,v,o),f.state=i.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&yh.enqueueReplaceState(f,f.state,null),Nl(i,o,f,u),Rl(),f.state=i.memoizedState),typeof f.componentDidMount=="function"&&(i.flags|=4194308),o=!0}else if(t===null){f=i.stateNode;var T=i.memoizedProps,P=ur(r,T);f.props=P;var ee=f.context,oe=r.contextType;v=qr,typeof oe=="object"&&oe!==null&&(v=wn(oe));var _e=r.getDerivedStateFromProps;oe=typeof _e=="function"||typeof f.getSnapshotBeforeUpdate=="function",T=i.pendingProps!==T,oe||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(T||ee!==v)&&Qv(i,f,o,v),cs=!1;var Y=i.memoizedState;f.state=Y,Nl(i,o,f,u),Rl(),ee=i.memoizedState,T||Y!==ee||cs?(typeof _e=="function"&&(vh(i,r,_e,o),ee=i.memoizedState),(P=cs||Kv(i,r,P,o,Y,ee,v))?(oe||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(i.flags|=4194308)):(typeof f.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=o,i.memoizedState=ee),f.props=o,f.state=ee,f.context=v,o=P):(typeof f.componentDidMount=="function"&&(i.flags|=4194308),o=!1)}else{f=i.stateNode,Zd(t,i),v=i.memoizedProps,oe=ur(r,v),f.props=oe,_e=i.pendingProps,Y=f.context,ee=r.contextType,P=qr,typeof ee=="object"&&ee!==null&&(P=wn(ee)),T=r.getDerivedStateFromProps,(ee=typeof T=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==_e||Y!==P)&&Qv(i,f,o,P),cs=!1,Y=i.memoizedState,f.state=Y,Nl(i,o,f,u),Rl();var se=i.memoizedState;v!==_e||Y!==se||cs||t!==null&&t.dependencies!==null&&eu(t.dependencies)?(typeof T=="function"&&(vh(i,r,T,o),se=i.memoizedState),(oe=cs||Kv(i,r,oe,o,Y,se,P)||t!==null&&t.dependencies!==null&&eu(t.dependencies))?(ee||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,se,P),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,se,P)),typeof f.componentDidUpdate=="function"&&(i.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(i.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(i.flags|=1024),i.memoizedProps=o,i.memoizedState=se),f.props=o,f.state=se,f.context=P,o=oe):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(i.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(i.flags|=1024),o=!1)}return f=o,no(t,i),o=(i.flags&128)!==0,f||o?(f=i.stateNode,r=o&&typeof r.getDerivedStateFromError!="function"?null:f.render(),i.flags|=1,t!==null&&o?(i.child=lr(i,t.child,null,u),i.child=lr(i,null,r,u)):_n(t,i,r,u),i.memoizedState=f.state,t=i.child):t=Na(t,i,u),t}function d0(t,i,r,o){return er(),i.flags|=256,_n(t,i,r,o),i.child}var Eh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Mh(t){return{baseLanes:t,cachePool:tv()}}function Th(t,i,r){return t=t!==null?t.childLanes&~r:0,i&&(t|=ui),t}function h0(t,i,r){var o=i.pendingProps,u=!1,f=(i.flags&128)!==0,v;if((v=f)||(v=t!==null&&t.memoizedState===null?!1:(Rn.current&2)!==0),v&&(u=!0,i.flags&=-129),v=(i.flags&32)!==0,i.flags&=-33,t===null){if(bt){if(u?hs(i):ps(),(t=Qt)?(t=Iy(t,Mi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(i.memoizedState={dehydrated:t,treeContext:as!==null?{id:ia,overflow:aa}:null,retryLane:536870912,hydrationErrors:null},r=q_(t),r.return=i,i.child=r,bn=i,Qt=null)):t=null,t===null)throw rs(i);return Mp(t)?i.lanes=32:i.lanes=536870912,null}return f=o.children,o=o.fallback,u?(ps(),u=i.mode,f=xu({mode:"hidden",children:f},u),o=$s(o,u,r,null),f.return=i,o.return=i,f.sibling=o,i.child=f,o=i.child,o.memoizedState=Mh(r),o.childLanes=Th(t,v,r),i.memoizedState=Eh,Il(null,o)):(hs(i),Ah(i,f))}var T=t.memoizedState;if(T!==null){var P=T.dehydrated;if(P!==null)return s1(t,i,f,v,o,P,T,r)}return u?(ps(),u=o.fallback,f=i.mode,T=t.child,P=T.sibling,o=Ma(T,{mode:"hidden",children:o.children}),o.subtreeFlags=T.subtreeFlags&1206910976,P!==null?u=Ma(P,u):(u=$s(u,f,r,null),u.flags|=2),u.return=i,o.return=i,o.sibling=u,i.child=o,Il(null,o),o=i.child,u=t.child.memoizedState,u===null?u=Mh(r):(f=u.cachePool,f!==null?(T=cn._currentValue,f=f.parent!==T?{parent:T,pool:T}:f):f=tv(),u={baseLanes:u.baseLanes|r,cachePool:f}),o.memoizedState=u,o.childLanes=Th(t,v,r),i.memoizedState=Eh,Il(t.child,o)):(hs(i),r=t.child,t=r.sibling,r=Ma(r,{mode:"visible",children:o.children}),r.return=i,r.sibling=null,t!==null&&(v=i.deletions,v===null?(i.deletions=[t],i.flags|=16):v.push(t)),i.child=r,i.memoizedState=null,r)}function Ah(t,i){return i=xu({mode:"visible",children:i},t.mode),i.return=t,t.child=i}function xu(t,i){return t=Kn(22,t,null,i),t.lanes=0,t}function Su(t,i,r){return lr(i,t.child,null,r),t=Ah(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function s1(t,i,r,o,u,f,v,T){if(r)return i.flags&256?(hs(i),i.flags&=-257,Su(t,i,T)):i.memoizedState!==null?(ps(),i.child=t.child,i.flags|=128,null):(ps(),f=u.fallback,v=i.mode,u=xu({mode:"visible",children:u.children},v),f=$s(f,v,T,null),f.flags|=2,u.return=i,f.return=i,u.sibling=f,i.child=u,lr(i,t.child,null,T),u=i.child,u.memoizedState=Mh(T),u.childLanes=Th(t,o,T),i.memoizedState=Eh,Il(null,u));if(hs(i),Mp(f)){if(o=f.nextSibling&&f.nextSibling.dataset,o)var P=o.dgst;return o=P,o!==""&&(u=Error(s(419)),u.stack="",u.digest=o,El({value:u,source:null,stack:null})),Su(t,i,T)}if(fn||nr(t,i,T,!1),o=(T&t.childLanes)!==0,fn||o){if(ds.current!==null)return Su(t,i,T);if(o=Yt,o!==null&&(u=X(o,T),u!==0&&u!==v.retryLane))throw v.retryLane=u,Js(t,u),ei(o,t,u),Sh;return Ep(f)||Fu(),Su(t,i,T)}return Ep(f)?(i.flags|=192,i.child=t.child,null):(t=v.treeContext,Qt=Ai(f.nextSibling),bn=i,bt=!0,ss=null,Mi=!1,t!==null&&Z_(i,t),i=Ah(i,u.children),i.flags|=134221824,i)}function p0(t,i,r){t.lanes|=i;var o=t.alternate;o!==null&&(o.lanes|=i),$c(t.return,i,r)}function m0(t){for(var i=null;t!==null;){var r=t.alternate;r!==null&&lu(r)===null&&(i=t),t=t.sibling}return i}function bu(t,i,r,o,u,f){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:o,tail:r,tailMode:u,treeForkCount:f}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=o,v.tail=r,v.tailMode=u,v.treeForkCount=f)}function wh(t){var i=t.child;for(t.child=null;i!==null;){var r=i.sibling;i.sibling=t.child,t.child=i,i=r}}function Ch(t,i,r){var o=i.pendingProps,u=o.revealOrder,f=o.tail;o=o.children;var v=Rn.current;if(i.flags&128)return Dl(i,v),null;var T=(v&2)!==0;if(T?(v=v&1|2,i.flags|=128):v&=1,Dl(i,v),u==="backwards"&&t!==null?(wh(t),_n(t,i,o,r),wh(t)):_n(t,i,o,r),o=bt?bl:0,!T&&t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&p0(t,r,i);else if(t.tag===19)p0(t,r,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":r=m0(i.child),r===null?(u=i.child,i.child=null):(u=r.sibling,r.sibling=null,wh(i)),bu(i,!0,u,null,f,o);break;case"unstable_legacy-backwards":for(r=null,u=i.child,i.child=null;u!==null;){if(t=u.alternate,t!==null&&lu(t)===null){i.child=u;break}t=u.sibling,u.sibling=r,r=u,u=t}bu(i,!0,r,null,f,o);break;case"together":bu(i,!1,null,null,void 0,o);break;case"independent":i.memoizedState=null;break;default:r=m0(i.child),r===null?(u=i.child,i.child=null):(u=r.sibling,r.sibling=null),bu(i,!1,u,r,f,o)}return i.child}function g0(t,i,r){var o=i.pendingProps;return os(i,i.type,o.value),_n(t,i,o.children,r),i.child}function Na(t,i,r){if(t!==null&&(i.dependencies=t.dependencies),vs|=i.lanes,(r&i.childLanes)===0)if(t!==null){if(nr(t,i,r,!1),(r&i.childLanes)===0)return null}else return null;if(t!==null&&i.child!==t.child)throw Error(s(153));if(i.child!==null){for(t=i.child,r=Ma(t,t.pendingProps),i.child=r,r.return=i;t.sibling!==null;)t=t.sibling,r=r.sibling=Ma(t,t.pendingProps),r.return=i;r.sibling=null}return i.child}function Rh(t,i){return(t.lanes&i)!==0?!0:(t=t.dependencies,!!(t!==null&&eu(t)))}function r1(t,i,r){switch(i.tag){case 3:ae(i,i.stateNode.containerInfo),os(i,cn,t.memoizedState.cache),er();break;case 27:case 5:be(i);break;case 4:ae(i,i.stateNode.containerInfo);break;case 10:os(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,eh(i),null;break;case 13:var o=i.memoizedState;if(o!==null){if(o.dehydrated!==null)return hs(i),i.flags|=128,null;o=nr(t,i,r,!1);var u=i.child.childLanes;return o||(r&u)!==0?h0(t,i,r):(hs(i),t=Na(t,i,r),t!==null?t.sibling:null)}hs(i);break;case 19:if(i.flags&128)return Ch(t,i,r);if(u=(t.flags&128)!==0,o=(r&i.childLanes)!==0,o||(nr(t,i,r,!1),o=(r&i.childLanes)!==0),u){if(o)return Ch(t,i,r);i.flags|=128}if(u=i.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Dl(i,Rn.current),o)break;return null;case 22:return i.lanes=0,o0(t,i,r,i.pendingProps);case 24:os(i,cn,t.memoizedState.cache)}return Na(t,i,r)}function _0(t,i,r){if(t!==null)if(t.memoizedProps!==i.pendingProps)fn=!0;else{if(!Rh(t,r)&&(i.flags&128)===0)return fn=!1,r1(t,i,r);fn=(t.flags&131072)!==0}else fn=!1,bt&&(i.flags&1048576)!==0&&Y_(i,bl,i.index);switch(i.lanes=0,i.tag){case 16:e:{var o=i.pendingProps;if(t=rr(i.elementType),i.type=t,typeof t=="function")Pd(t)?(o=ur(t,o),i.tag=1,i=f0(null,i,t,o,r)):(i.tag=0,i=bh(null,i,t,o,r));else{if(t!=null){var u=t.$$typeof;if(u===Q){i.tag=11,i=a0(null,i,t,o,r);break e}else if(u===ue){i.tag=14,i=s0(null,i,t,o,r);break e}else if(u===de){i.tag=10,i.type=t,i=g0(null,i,r);break e}}throw i=Le(t)||t,Error(s(306,i,""))}}return i;case 0:return bh(t,i,i.type,i.pendingProps,r);case 1:return o=i.type,u=ur(o,i.pendingProps),f0(t,i,o,u,r);case 3:e:{if(ae(i,i.stateNode.containerInfo),t===null)throw Error(s(387));o=i.pendingProps;var f=i.memoizedState;u=f.element,Zd(t,i),Nl(i,o,null,r);var v=i.memoizedState;if(o=v.cache,os(i,cn,o),o!==f.cache&&Gd(i,[cn],r,!0),Rl(),o=v.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:v.cache},i.updateQueue.baseState=f,i.memoizedState=f,i.flags&256){i=d0(t,i,o,r);break e}else if(o!==u){u=Si(Error(s(424)),i),El(u),i=d0(t,i,o,r);break e}else{switch(t=i.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Qt=Ai(t.firstChild),bn=i,bt=!0,ss=null,Mi=!0,r=ov(i,null,o,r),i.child=r;r;)r.flags=r.flags&-3|134221824,r=r.sibling}else{if(er(),o===u){i=Na(t,i,r);break e}_n(t,i,o,r)}i=i.child}return i;case 26:return no(t,i),t===null?(r=Vy(i.type,null,i.pendingProps,null))?i.memoizedState=r:bt||(i.stateNode=Sy(i.type,i.pendingProps,L.current,i)):i.memoizedState=Vy(i.type,t.memoizedProps,i.pendingProps,t.memoizedState),null;case 27:return be(i),t===null&&bt&&(o=i.stateNode=By(i.type,i.pendingProps,L.current),bn=i,Mi=!0,u=Qt,bs(i.type)?(Tp=u,Qt=Ai(o.firstChild)):Qt=u),_n(t,i,i.pendingProps.children,r),no(t,i),t===null&&(i.flags|=4194304),i.child;case 5:return t===null&&bt&&((u=o=Qt)&&(o=eT(o,i.type,i.pendingProps,Mi),o!==null?(i.stateNode=o,bn=i,Qt=Ai(o.firstChild),Mi=!1,u=!0):u=!1),u||rs(i)),be(i),u=i.type,f=i.pendingProps,v=t!==null?t.memoizedProps:null,o=f.children,gp(u,f)?o=null:v!==null&&gp(u,v)&&(i.flags|=32),i.memoizedState!==null&&(u=ih(t,i,ZM,null,null,r),So._currentValue=u),no(t,i),_n(t,i,o,r),i.child;case 6:return t===null&&bt&&((t=r=Qt)&&(r=tT(r,i.pendingProps,Mi),r!==null?(i.stateNode=r,bn=i,Qt=null,t=!0):t=!1),t||rs(i)),null;case 13:return h0(t,i,r);case 4:return ae(i,i.stateNode.containerInfo),o=i.pendingProps,t===null?i.child=lr(i,null,o,r):_n(t,i,o,r),i.child;case 11:return a0(t,i,i.type,i.pendingProps,r);case 7:return o=i.pendingProps,no(t,i),_n(t,i,o,r),i.child;case 8:return _n(t,i,i.pendingProps.children,r),i.child;case 12:return _n(t,i,i.pendingProps.children,r),i.child;case 10:return g0(t,i,r);case 9:return u=i.type._context,o=i.pendingProps.children,ir(i),u=wn(u),o=o(u),i.flags|=1,_n(t,i,o,r),i.child;case 14:return s0(t,i,i.type,i.pendingProps,r);case 15:return r0(t,i,i.type,i.pendingProps,r);case 19:return Ch(t,i,r);case 31:return a1(t,i,r);case 22:return o0(t,i,r,i.pendingProps);case 24:return ir(i),o=wn(cn),t===null?(u=qd(),u===null&&(u=Yt,f=jd(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=r),u=f),i.memoizedState={parent:o,cache:u},Yd(i),os(i,cn,u)):((t.lanes&r)!==0&&(Zd(t,i),Nl(i,null,null,r),Rl()),u=t.memoizedState,f=i.memoizedState,u.parent!==o?(u={parent:o,cache:o},i.memoizedState=u,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=u),os(i,cn,o)):(o=f.cache,os(i,cn,o),o!==u.cache&&Gd(i,[cn],r,!0))),_n(t,i,i.pendingProps.children,r),i.child;case 30:return i.stateNode===null&&(i.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=i.pendingProps,o.name!=null&&o.name!=="auto"?i.flags|=t===null?18882560:18874368:bt&&Qc(i),t!==null&&t.memoizedProps.name!==o.name?i.flags|=4194816:no(t,i),_n(t,i,o.children,r),i.child;case 29:throw i.pendingProps}throw Error(s(156,i.tag))}function Da(t){t.flags|=4}function Nh(t,i,r,o,u){var f;if((f=(t.mode&32)!==0)&&(f=r===null?qy(i,o):qy(i,o)&&(o.src!==r.src||o.srcSet!==r.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(J0())t.flags|=8192;else throw or=au,Wd}else t.flags&=-16777217}function v0(t,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Wy(i))if(J0())t.flags|=8192;else throw or=au,Wd}function Eu(t,i){i!==null&&(t.flags|=4),t.flags&16384&&(i=t.tag!==22?Zs():536870912,t.lanes|=i,oo|=i)}function Pl(t,i){if(!bt)switch(t.tailMode){case"visible":break;case"collapsed":for(var r=t.tail,o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null;break;default:for(i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?t.tail=null:r.sibling=null}}function Jt(t){var i=t.alternate!==null&&t.alternate.child===t.child,r=0,o=0;if(i)for(var u=t.child;u!==null;)r|=u.lanes|u.childLanes,o|=u.subtreeFlags&1206910976,o|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)r|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=r,i}function o1(t,i,r){var o=i.pendingProps;switch(Fd(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Jt(i),null;case 1:return Jt(i),null;case 3:return r=i.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),i.memoizedState.cache!==o&&(i.flags|=2048),wa(cn),ve(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(Zr(i)?Da(i):t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,kd())),Jt(i),null;case 26:var u=i.type,f=i.memoizedState;return t===null?(Da(i),f!==null?(Jt(i),v0(i,f)):(Jt(i),Nh(i,u,null,o,r))):f?f!==t.memoizedState?(Da(i),Jt(i),v0(i,f)):(Jt(i),i.flags&=-16777217):(t=t.memoizedProps,t!==o&&Da(i),Jt(i),Nh(i,u,t,o,r)),null;case 27:if(ge(i),r=L.current,u=i.type,t!==null&&i.stateNode!=null)t.memoizedProps!==o&&Da(i);else{if(!o){if(i.stateNode===null)throw Error(s(166));return Jt(i),i.subtreeFlags&=-33554433,null}t=pt.current,Zr(i)?K_(i):(t=By(u,o,r),i.stateNode=t,Da(i))}return Jt(i),i.subtreeFlags&=-33554433,null;case 5:if(ge(i),u=i.type,t!==null&&i.stateNode!=null)t.memoizedProps!==o&&Da(i);else{if(!o){if(i.stateNode===null)throw Error(s(166));return Jt(i),i.subtreeFlags&=-33554433,null}if(f=pt.current,Zr(i))K_(i);else{var v=Wl(L.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?v.createElement("select",{is:o.is}):v.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?v.createElement(u,{is:o.is}):v.createElement(u)}}f[et]=i,f[je]=o;e:for(v=i.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===i)break e;for(;v.sibling===null;){if(v.return===null||v.return===i)break e;v=v.return}v.sibling.return=v.return,v=v.sibling}i.stateNode=f;e:switch(Dn(f,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&Da(i)}}return Jt(i),i.subtreeFlags&=-33554433,Nh(i,i.type,t===null?null:t.memoizedProps,i.pendingProps,r),null;case 6:if(t&&i.stateNode!=null)t.memoizedProps!==o&&Da(i);else{if(typeof o!="string"&&i.stateNode===null)throw Error(s(166));if(t=L.current,Zr(i)){if(t=i.stateNode,r=i.memoizedProps,o=null,u=bn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[et]=i,t=!!(t.nodeValue===r||o!==null&&o.suppressHydrationWarning===!0||_y(t.nodeValue,r)),t||rs(i,!0)}else t=Wl(t).createTextNode(o),t[et]=i,i.stateNode=t}return Jt(i),null;case 31:if(r=i.memoizedState,t===null||t.memoizedState!==null){if(o=Zr(i),r!==null){if(t===null){if(!o)throw Error(s(318));if(t=i.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[et]=i}else er(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Jt(i),t=!1}else r=kd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=r),t=!0;if(!t)return i.flags&256?(oi(i),i):(oi(i),null);if((i.flags&128)!==0)throw Error(s(558))}return Jt(i),null;case 13:if(o=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Zr(i),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=i.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[et]=i}else er(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Jt(i),u=!1}else u=kd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return i.flags&256?(oi(i),i):(oi(i),null)}return oi(i),(i.flags&128)!==0?(i.lanes=r,i):(r=o!==null,t=t!==null&&t.memoizedState!==null,r&&(o=i.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==u&&(o.flags|=2048)),r!==t&&r&&(i.child.flags|=8192),Eu(i,i.updateQueue),Jt(i),null);case 4:return ve(),t===null&&fp(i.stateNode.containerInfo),i.flags|=67108864,Jt(i),null;case 10:return wa(i.type),Jt(i),null;case 19:if(th(i),o=i.memoizedState,o===null)return Jt(i),null;if(u=(i.flags&128)!==0,f=o.rendering,f===null)if(u)Pl(o,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(f=lu(t),f!==null){for(i.flags|=128,Pl(o,!1),t=f.updateQueue,i.updateQueue=t,Eu(i,t),i.subtreeFlags=0,t=r,r=i.child;r!==null;)X_(r,t),r=r.sibling;return Dl(i,Rn.current&1|2),bt&&Ta(i,o.treeForkCount),i.child}t=t.sibling}o.tail!==null&&F()>Iu&&(i.flags|=128,u=!0,Pl(o,!1),i.lanes=4194304)}else{if(!u)if(t=lu(f),t!==null){if(i.flags|=128,u=!0,t=t.updateQueue,i.updateQueue=t,Eu(i,t),Pl(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!f.alternate&&!bt)return Jt(i),null}else 2*F()-o.renderingStartTime>Iu&&r!==536870912&&(i.flags|=128,u=!0,Pl(o,!1),i.lanes=4194304);o.isBackwards?(f.sibling=i.child,i.child=f):(t=o.last,t!==null?t.sibling=f:i.child=f,o.last=f)}if(o.tail!==null){t=o.tail;e:{for(r=t;r!==null;){if(r.alternate!==null){r=!1;break e}r=r.sibling}r=!0}return o.rendering=t,o.tail=t.sibling,o.renderingStartTime=F(),t.sibling=null,f=Rn.current,f=u?f&1|2:f&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!r||bt?Dl(i,f):(r=f,Pe(Cn,i),Pe(Rn,r),In===null&&(In=i)),bt&&Ta(i,o.treeForkCount),t}return Jt(i),null;case 22:case 23:return oi(i),$d(),o=i.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(i.flags|=8192):o&&(i.flags|=8192),o?(r&536870912)!==0&&(i.flags&128)===0&&(Jt(i),i.subtreeFlags&6&&(i.flags|=8192)):Jt(i),r=i.updateQueue,r!==null&&Eu(i,r.retryQueue),r=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),o=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(o=i.memoizedState.cachePool.pool),o!==r&&(i.flags|=2048),t!==null&&tt(sr),null;case 24:return r=null,t!==null&&(r=t.memoizedState.cache),i.memoizedState.cache!==r&&(i.flags|=2048),wa(cn),Jt(i),null;case 25:return null;case 30:return i.flags|=33554432,Jt(i),null}throw Error(s(156,i.tag))}function l1(t,i){switch(Fd(i),i.tag){case 1:return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return wa(cn),ve(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 26:case 27:case 5:return ge(i),null;case 31:if(i.memoizedState!==null){if(oi(i),i.alternate===null)throw Error(s(340));er()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 13:if(oi(i),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(s(340));er()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return th(i),t=i.flags,t&65536?(i.flags=t&-65537|128,t=i.memoizedState,t!==null&&(t.rendering=null,t.tail=null),i.flags|=4,i):null;case 4:return ve(),null;case 10:return wa(i.type),null;case 22:case 23:return oi(i),$d(),t!==null&&tt(sr),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 24:return wa(cn),null;case 25:return null;default:return null}}function y0(t,i){switch(Fd(i),i.tag){case 3:wa(cn),ve();break;case 26:case 27:case 5:ge(i);break;case 4:ve();break;case 31:i.memoizedState!==null&&oi(i);break;case 13:oi(i);break;case 19:th(i);break;case 10:wa(i.type);break;case 22:case 23:oi(i),$d(),t!==null&&tt(sr);break;case 24:wa(cn)}}function zl(t,i){try{var r=i.updateQueue,o=r!==null?r.lastEffect:null;if(o!==null){var u=o.next;r=u;do{if((r.tag&t)===t){o=void 0;var f=r.create,v=r.inst;o=f(),v.destroy=o}r=r.next}while(r!==u)}}catch(T){Ft(i,i.return,T)}}function ms(t,i,r){try{var o=i.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var f=u.next;o=f;do{if((o.tag&t)===t){var v=o.inst,T=v.destroy;if(T!==void 0){v.destroy=void 0,u=i;var P=r,ee=T;try{ee()}catch(oe){Ft(u,P,oe)}}}o=o.next}while(o!==f)}}catch(oe){Ft(i,i.return,oe)}}function x0(t){var i=t.updateQueue;if(i!==null){var r=t.stateNode;try{cv(i,r)}catch(o){Ft(t,t.return,o)}}}function S0(t,i,r){r.props=ur(t.type,t.memoizedProps),r.state=t.memoizedState;try{r.componentWillUnmount()}catch(o){Ft(t,i,o)}}function sa(t,i){try{var r=t.ref;if(r!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:var u=t.stateNode,f=ba(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=Cy(f)),o=u.ref;break;case 7:if(t.stateNode===null){var v=new di(t);_(t.child,!1,J1,v,void 0,void 0),t.stateNode=v}o=t.stateNode;break;default:o=t.stateNode}typeof r=="function"?t.refCleanup=r(o):r.current=o}}catch(T){Ft(t,i,T)}}function Nn(t,i){var r=t.ref,o=t.refCleanup;if(r!==null)if(typeof o=="function")try{o()}catch(u){Ft(t,i,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(u){Ft(t,i,u)}else r.current=null}function Mu(t,i){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&i!==null)for(var r=0;r<i.length;r++)Oy(t.stateNode,i[r])}function b0(t){for(var i=t.return;i!==null&&(Uh(i)&&Oy(t.stateNode,i.stateNode),!Dh(i));)i=i.return}function Bl(t){for(var i=t.return;i!==null&&(Uh(i)&&$1(t.stateNode,i.stateNode),!Dh(i));)i=i.return}function Dh(t){return t.tag===5||t.tag===3||t.tag===27}function Uh(t){return t&&t.tag===7&&t.stateNode!==null}function Lh(t){var i=t.type,r=t.memoizedProps,o=t.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":r.autoFocus&&o.focus();break e;case"img":r.src?o.src=r.src:r.srcSet&&(o.srcset=r.srcSet)}}catch(u){Ft(t,t.return,u)}}function Oh(t,i,r){try{var o=t.stateNode;O1(o,t.type,r,i),o[je]=i}catch(u){Ft(t,t.return,u)}}function E0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&bs(t.type)||t.tag===4}function Ih(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||E0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&bs(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ph(t,i,r,o){var u=t.tag;if(u===5||u===6)u=t.stateNode,i?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(u,i):(i=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,i.appendChild(u),r=r._reactRootContainer,r!=null||i.onclick!==null||(i.onclick=na)),Mu(t,o),Ot=!0;else if(u!==4&&(u===27&&(Mu(t,o),o=null,bs(t.type)&&(r=t.stateNode,i=null)),t=t.child,t!==null))for(Ph(t,i,r,o),t=t.sibling;t!==null;)Ph(t,i,r,o),t=t.sibling}function Tu(t,i,r,o){var u=t.tag;if(u===5||u===6)u=t.stateNode,i?r.insertBefore(u,i):r.appendChild(u),Mu(t,o),Ot=!0;else if(u!==4&&(u===27&&(Mu(t,o),o=null,bs(t.type)&&(r=t.stateNode)),t=t.child,t!==null))for(Tu(t,i,r,o),t=t.sibling;t!==null;)Tu(t,i,r,o),t=t.sibling}function M0(t){var i=t.stateNode,r=t.memoizedProps;try{for(var o=t.type,u=i.attributes;u.length;)i.removeAttributeNode(u[0]);Dn(i,o,r),i[et]=t,i[je]=r}catch(f){Ft(t,t.return,f)}}var Au=!1,li=null;function T0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Au=!0)}var ra=null;function A0(){var t=ra;return ra=null,t}var Qn=0;function io(t,i,r,o,u){return Qn=0,w0(t.child,i,r,o,u)}function w0(t,i,r,o,u){for(var f=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(o!==null){var T=yp(v);o.push(T),T.view&&(f=!0)}else f||yp(v).view&&(f=!0);Au=!0,Ay(v,Qn===0?i:i+"_"+Qn,r),Qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||w0(t.child,i,r,o,u)&&(f=!0));t=t.sibling}return f}function oa(t,i){for(;t!==null;)t.tag===5?wy(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||oa(t.child,i)),t=t.sibling}function wu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(wu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var i=t.memoizedProps;if(i.name==null||i.name==="auto")throw Error(s(544));var r=i.name;i=Ea(i.default,i.share),i!=="none"&&(io(t,r,i,null,!1)||oa(t.child,!1))}t=t.sibling}}function zh(t,i){if(t.tag===30){var r=t.stateNode,o=t.memoizedProps,u=ba(o,r),f=Ea(o.default,r.paired?o.share:o.enter);f!=="none"?io(t,u,f,null,!1)?(wu(t),r.paired||i||fo(t,o.onEnter)):oa(t.child,!1):wu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)zh(t,i),t=t.sibling;else wu(t)}function Bh(t){if(li!==null&&li.size!==0){var i=li;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var r=t.memoizedProps,o=r.name;if(o!=null&&o!=="auto"){var u=i.get(o);if(u!==void 0){var f=Ea(r.default,r.share);if(f!=="none"&&(io(t,o,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,fo(t,r.onShare)):oa(t.child,!1)),i.delete(o),i.size===0)break}}}Bh(t)}t=t.sibling}}}function Fh(t){if(t.tag===30){var i=t.memoizedProps,r=ba(i,t.stateNode),o=li!==null?li.get(r):void 0,u=Ea(i.default,o!==void 0?i.share:i.exit);u!=="none"&&(io(t,r,u,null,!1)?o!==void 0?(u=t.stateNode,o.paired=u,u.paired=o,li.delete(r),fo(t,i.onShare)):fo(t,i.onExit):oa(t.child,!1)),li!==null&&Bh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Fh(t),t=t.sibling;else li!==null&&Bh(t)}function C0(t){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=ba(i,t.stateNode);i=Ea(i.default,i.update),t.flags&=-5,i!=="none"&&io(t,r,i,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&C0(t);t=t.sibling}}function Hh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.stateNode;i.paired!==null&&(i.paired=null,oa(t.child,!1))}Hh(t)}t=t.sibling}}function Cu(t){if(t.tag===30)t.stateNode.paired=null,oa(t.child,!1),Hh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Cu(t),t=t.sibling;else Hh(t)}function R0(t){for(t=t.child;t!==null;)t.tag===30?oa(t.child,!1):(t.subtreeFlags&33554432)!==0&&R0(t),t=t.sibling}function kh(t,i,r,o,u,f,v){for(var T=!1;i!==null;){if(i.tag===5){var P=i.stateNode;if(f!==null&&Qn<f.length){var ee=f[Qn],oe=yp(P);(ee.view||oe.view)&&(T=!0);var _e;if(_e=(t.flags&4)===0)if(oe.clip)_e=!0;else{_e=ee.rect;var Y=oe.rect;_e=_e.y!==Y.y||_e.x!==Y.x||_e.height!==Y.height||_e.width!==Y.width}_e&&(t.flags|=4),oe.abs?oe=!ee.abs:(ee=ee.rect,oe=oe.rect,oe=ee.height!==oe.height||ee.width!==oe.width),oe&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Ay(P,Qn===0?r:r+"_"+Qn,u),T&&(t.flags&4)!==0||(ra===null&&(ra=[]),ra.push(P,Qn===0?o:o+"_"+Qn,i.memoizedProps)),Qn++}else(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&v?t.flags|=i.flags&32:kh(t,i.child,r,o,u,f,v)&&(T=!0));i=i.sibling}return T}function N0(t,i){for(t=t.child;t!==null;){if(t.tag===30){var r=t.memoizedProps,o=t.stateNode,u=ba(r,o),f=Ea(r.default,r.update),v;v=t.memoizedState,t.memoizedState=null,o=t;var T=t.child;Qn=0,u=kh(o,T,u,u,f,v,!1),(t.flags&4)!==0&&u&&fo(t,r.onUpdate)}else(t.subtreeFlags&33554432)!==0&&N0(t);t=t.sibling}}var En=!1,Pt=!1,la=!1,Vh=!1,D0=typeof WeakSet=="function"?WeakSet:Set,Mn=null,ca=!1,Fl=!1,Ru=!1,Gh=!1;function c1(t,i,r){if(t=t.containerInfo,pp=bo,t=I_(t),Rd(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var f=u.anchorOffset,v=u.focusNode;u=u.focusOffset;try{o.nodeType,v.nodeType}catch{o=null;break e}var T=0,P=-1,ee=-1,oe=0,_e=0,Y=t,se=null;t:for(;;){for(var Be;Y!==o||f!==0&&Y.nodeType!==3||(P=T+f),Y!==v||u!==0&&Y.nodeType!==3||(ee=T+u),Y.nodeType===3&&(T+=Y.nodeValue.length),(Be=Y.firstChild)!==null;)se=Y,Y=Be;for(;;){if(Y===t)break t;if(se===o&&++oe===f&&(P=T),se===v&&++_e===u&&(ee=T),(Be=Y.nextSibling)!==null)break;Y=se,se=Y.parentNode}Y=Be}o=P===-1||ee===-1?null:{start:P,end:ee}}else o=null}o=o||{start:0,end:0}}else o=null;for(mp={focusedElem:t,selectionRange:o},bo=!1,r=(r&335544064)===r,Mn=i,i=r?9270:1024;Mn!==null;){if(t=Mn,r&&(o=t.deletions,o!==null))for(f=0;f<o.length;f++)r&&Fh(o[f]);if(t.alternate===null&&(t.flags&2)!==0)r&&T0(t),Nu(r);else{if(t.tag===22){if(o=t.alternate,t.memoizedState!==null){o!==null&&o.memoizedState===null&&r&&Fh(o),Nu(r);continue}else if(o!==null&&o.memoizedState!==null){r&&T0(t),Nu(r);continue}}o=t.child,(t.subtreeFlags&i)!==0&&o!==null?(o.return=t,Mn=o):(r&&C0(t),Nu(r))}}li=null}function Nu(t){for(;Mn!==null;){var i=Mn,r=t,o=i.alternate,u=i.flags;switch(i.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&o!==null){r=void 0,u=o.memoizedProps,o=o.memoizedState;var f=i.stateNode;try{var v=ur(i.type,u);r=f.getSnapshotBeforeUpdate(v,o),f.__reactInternalSnapshotBeforeUpdate=r}catch(T){Ft(i,i.return,T)}}break;case 3:if((u&1024)!==0){if(o=i.stateNode.containerInfo,r=o.nodeType,r===9)bp(o);else if(r===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":bp(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:r&&o!==null&&(r=ba(o.memoizedProps,o.stateNode),u=i.memoizedProps,u=Ea(u.default,u.update),u!=="none"&&io(o,r,u,o.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(o=i.sibling,o!==null){o.return=i.return,Mn=o;break}Mn=i.return}}function U0(t,i,r){var o=r.flags;switch(r.tag){case 0:case 11:case 15:ua(t,r),o&4&&zl(5,r);break;case 1:if(ua(t,r),o&4)if(t=r.stateNode,i===null)try{t.componentDidMount()}catch(v){Ft(r,r.return,v)}else{var u=ur(r.type,i.memoizedProps);i=i.memoizedState;try{t.componentDidUpdate(u,i,t.__reactInternalSnapshotBeforeUpdate)}catch(v){Ft(r,r.return,v)}}o&64&&x0(r),o&512&&sa(r,r.return);break;case 3:if(ua(t,r),o&64&&(t=r.updateQueue,t!==null)){if(i=null,r.child!==null)switch(r.child.tag){case 27:case 5:i=r.child.stateNode;break;case 1:i=r.child.stateNode}try{cv(t,i)}catch(v){Ft(r,r.return,v)}}break;case 27:i===null&&o&4&&M0(r);case 26:case 5:ua(t,r),i===null&&o&4&&Lh(r),o&512&&sa(r,r.return);break;case 12:ua(t,r);break;case 31:ua(t,r),o&4&&P0(t,r);break;case 13:ua(t,r),o&4&&z0(t,r),o&64&&(t=r.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(r=S1.bind(null,r),nT(t,r))));break;case 22:if(o=r.memoizedState!==null||En,!o){var f=i!==null&&i.memoizedState!==null||Pt;i=En,u=Pt,En=o,(Pt=f)&&!u?(o=2,(r.subtreeFlags&8772)!==0&&(o|=1),ki(t,r,o)):ua(t,r),En=i,Pt=u}break;case 30:ua(t,r),o&512&&sa(r,r.return);break;case 7:o&512&&sa(r,r.return);default:ua(t,r)}}function jh(t,i){for(t=t.child;t!==null;)L0(t,i),t=t.sibling}function L0(t,i){switch(t.tag){case 5:case 26:try{var r=t.stateNode;if(i){var o=r.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,v=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(P){Ft(t,t.return,P)}Xh(t,i);break;case 6:try{t.stateNode.nodeValue=i?"":t.memoizedProps,Ot=!0}catch(P){Ft(t,t.return,P)}break;case 18:try{var T=t.stateNode;i?Ty(T,!0):Ty(t.stateNode,!1)}catch(P){Ft(t,t.return,P)}break;case 22:case 23:t.memoizedState===null&&jh(t,i);break;default:jh(t,i)}}function Xh(t,i){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var r=t,o=i;switch(r.tag){case 4:L0(r,o);break e;case 22:r.memoizedState===null&&Xh(r,o);break e;default:Xh(r,o)}}t=t.sibling}}function O0(t){var i=t.alternate;i!==null&&(t.alternate=null,O0(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&Rt(i)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var en=null,Jn=!1;function Fi(t,i,r){for(r=r.child;r!==null;)I0(t,i,r),r=r.sibling}function I0(t,i,r){if(qt&&typeof qt.onCommitFiberUnmount=="function")try{qt.onCommitFiberUnmount(Et,r)}catch{}switch(r.tag){case 26:Pt||Nn(r,i),Fi(t,i,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&!Pt&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:Pt||Nn(r,i),Bl(r);var o=en,u=Jn;bs(r.type)&&(en=r.stateNode,Jn=!1),Fi(t,i,r),Fy(r.stateNode,r.type,r.memoizedProps),en=o,Jn=u;break;case 5:Pt||Nn(r,i),Bl(r);case 6:if(r.tag===6&&Bl(r),o=en,u=Jn,en=null,Fi(t,i,r),en=o,Jn=u,en!==null)if(Jn)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(r.stateNode),Ot=!0}catch(f){Ft(r,i,f)}else try{en.removeChild(r.stateNode),Ot=!0}catch(f){Ft(r,i,f)}break;case 18:en!==null&&(Jn?(t=en,My(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,r.stateNode),Eo(t)):My(en,r.stateNode));break;case 4:o=en,u=Jn,en=r.stateNode.containerInfo,Jn=!0,Fi(t,i,r),en=o,Jn=u;break;case 0:case 11:case 14:case 15:ms(2,r,i),Pt||ms(4,r,i),Fi(t,i,r);break;case 1:Pt||(Nn(r,i),o=r.stateNode,typeof o.componentWillUnmount=="function"&&S0(r,i,o)),Fi(t,i,r);break;case 21:Fi(t,i,r);break;case 22:Pt=(o=Pt)||r.memoizedState!==null,Fi(t,i,r),Pt=o;break;case 30:Nn(r,i),Fi(t,i,r);break;case 7:Pt||Nn(r,i),Fi(t,i,r);break;default:Fi(t,i,r)}}function P0(t,i){if(i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Eo(t)}catch(r){Ft(i,i.return,r)}}}function z0(t,i){if(i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Eo(t)}catch(r){Ft(i,i.return,r)}}function u1(t){switch(t.tag){case 31:case 13:case 19:var i=t.stateNode;return i===null&&(i=t.stateNode=new D0),i;case 22:return t=t.stateNode,i=t._retryCache,i===null&&(i=t._retryCache=new D0),i;default:throw Error(s(435,t.tag))}}function Du(t,i){var r=u1(t);i.forEach(function(o){if(!r.has(o)){r.add(o);var u=b1.bind(null,t,o);o.then(u,u)}})}function Gn(t,i,r){var o=i.deletions;if(o!==null)for(var u=0;u<o.length;u++){var f=o[u],v=t,T=i,P=T;e:for(;P!==null;){switch(P.tag){case 27:if(bs(P.type)){en=P.stateNode,Jn=!1;break e}break;case 5:en=P.stateNode,Jn=!1;break e;case 3:case 4:en=P.stateNode.containerInfo,Jn=!0;break e}P=P.return}if(en===null)throw Error(s(160));I0(v,T,f),en=null,Jn=!1,v=f.alternate,v!==null&&(v.return=null),f.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)B0(i,t,r),i=i.sibling}var Hi=null;function B0(t,i,r){var o=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(o=t.updateQueue,o=o!==null?o.events:null,o!==null))for(var f=0;f<o.length;f++){var v=o[f];v.ref.impl=v.nextImpl}Gn(i,t,r),jn(t),u&4&&(ms(3,t,t.return),zl(3,t),ms(5,t,t.return));break;case 1:Gn(i,t,r),jn(t),u&512&&(Pt||o===null||Nn(o,o.return)),u&64&&En&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(r=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=r===null?i:r.concat(i))));break;case 26:if(f=Hi,Gn(i,t,r),jn(t),u&512&&(Pt||o===null||Nn(o,o.return)),u&4)if(u=o!==null?o.memoizedState:null,r=t.memoizedState,o===null)if(r===null)if(t.stateNode===null)if(En)t.stateNode=Sy(t.type,t.memoizedProps,i.containerInfo,t);else{e:{i=t.type,r=t.memoizedProps,u=f.ownerDocument||f;t:switch(i){case"title":o=u.getElementsByTagName("title")[0],(!o||o[Je]||o[et]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=u.createElement(i),u.head.insertBefore(o,u.querySelector("head > title"))),Dn(o,i,r),o[et]=t,ht(o),i=o;break e;case"link":if(f=Xy("link","href",u).get(i+(r.href||""))){for(v=0;v<f.length;v++)if(o=f[v],o.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&o.getAttribute("rel")===(r.rel==null?null:r.rel)&&o.getAttribute("title")===(r.title==null?null:r.title)&&o.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){f.splice(v,1);break t}}o=u.createElement(i),Dn(o,i,r),u.head.appendChild(o);break;case"meta":if(f=Xy("meta","content",u).get(i+(r.content||""))){for(v=0;v<f.length;v++)if(o=f[v],o.getAttribute("content")===(r.content==null?null:""+r.content)&&o.getAttribute("name")===(r.name==null?null:r.name)&&o.getAttribute("property")===(r.property==null?null:r.property)&&o.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&o.getAttribute("charset")===(r.charSet==null?null:r.charSet)){f.splice(v,1);break t}}o=u.createElement(i),Dn(o,i,r),u.head.appendChild(o);break;default:throw Error(s(468,i))}o[et]=t,ht(o),i=o}t.stateNode=i}else En||Rp(f,t.type,t.stateNode);else t.stateNode=jy(f,r,t.memoizedProps);else u!==r?(u===null?(i=o.stateNode,i===null||Pt||i.parentNode.removeChild(i)):u.count--,r===null?En||Rp(f,t.type,t.stateNode):jy(f,r,t.memoizedProps)):r===null&&t.stateNode!==null&&Oh(t,t.memoizedProps,o.memoizedProps);break;case 27:Gn(i,t,r),jn(t),u&512&&(Pt||o===null||Nn(o,o.return)),o!==null&&u&4&&Oh(t,t.memoizedProps,o.memoizedProps);break;case 5:if(f=la,la=!1,Gn(i,t,r),la=f,jn(t),u&512&&(Pt||o===null||Nn(o,o.return)),t.flags&32){i=t.stateNode;try{Fr(i,""),Ot=!0}catch(oe){Ft(t,t.return,oe)}}u&4&&t.stateNode!=null&&(i=t.memoizedProps,Oh(t,i,o!==null?o.memoizedProps:i)),u&1024&&(Vh=!0);break;case 6:if(Gn(i,t,r),jn(t),u&4){if(t.stateNode===null)throw Error(s(162));i=t.memoizedProps,r=t.stateNode;try{r.nodeValue=i,Ot=!0}catch(oe){Ft(t,t.return,oe)}}break;case 3:if(Ot=!1,qu=null,f=Hi,Hi=Yl(i.containerInfo),Gn(i,t,r),Hi=f,jn(t),u&4&&o!==null&&o.memoizedState.isDehydrated)try{Eo(i.containerInfo)}catch(oe){Ft(t,t.return,oe)}Vh&&(Vh=!1,F0(t)),Ot=!1;break;case 4:u=la,la=En,o=s_(),f=Hi,Hi=Yl(t.stateNode.containerInfo),Gn(i,t,r),jn(t),Hi=f,Ot&&Fl&&(Ru=!0),Ot=o,la=u;break;case 12:Gn(i,t,r),jn(t);break;case 31:Gn(i,t,r),jn(t),u&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Du(t,i)));break;case 13:Gn(i,t,r),jn(t),t.child.flags&8192&&t.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(Ou=F()),u&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Du(t,i)));break;case 22:f=t.memoizedState!==null,v=o!==null&&o.memoizedState!==null;var T=En,P=Pt,ee=la;En=T||f,la=ee||f,Pt=P||v,Gn(i,t,r),Pt=P,la=ee,En=T,jn(t),u&8192&&(i=t.stateNode,i._visibility=f?i._visibility&-2:i._visibility|1,!f||o===null||v||En||Pt||(i=v||Pt,r=En,o=Pt,En=f||En,Pt=i,gs(t,2),En=r,Pt=o),!f&&la||jh(t,f)),u&4&&(i=t.updateQueue,i!==null&&(r=i.retryQueue,r!==null&&(i.retryQueue=null,Du(t,r))));break;case 19:Gn(i,t,r),jn(t),u&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Du(t,i)));break;case 30:u&512&&(Pt||o===null||Nn(o,o.return)),u=s_(),f=Fl,v=(r&335544064)===r,T=t.memoizedProps,Fl=v&&Ea(T.default,T.update)!=="none",Gn(i,t,r),jn(t),v&&o!==null&&Ot&&(t.flags|=4),Fl=f,Ot=u;break;case 21:break;case 7:u&512&&(Pt||o===null||Nn(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=t);default:Gn(i,t,r),jn(t)}}function jn(t){var i=t.flags;if(i&2){try{for(var r,o=t.return;o!==null;){if(E0(o)){r=o;break}o=o.return}o=null;for(var u=t.return;u!==null;){if(Uh(u)){var f=u.stateNode;o===null?o=[f]:o.push(f)}if(Dh(u))break;u=u.return}var v=o;if(r==null)throw Error(s(160));switch(r.tag){case 27:var T=r.stateNode,P=Ih(t);Tu(t,P,T,v);break;case 5:var ee=r.stateNode;r.flags&32&&(Fr(ee,""),r.flags&=-33);var oe=Ih(t);Tu(t,oe,ee,v);break;case 3:case 4:var _e=r.stateNode.containerInfo,Y=Ih(t);Ph(t,Y,_e,v);break;default:throw Error(s(161))}}catch(se){Ft(t,t.return,se)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function F0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var i=t;F0(i),i.tag===5&&i.flags&1024&&(i=i.stateNode,bo=!0,i.reset(),bo=!1),t=t.sibling}}function ao(t,i){if(i.subtreeFlags&9270)for(i=i.child;i!==null;)H0(i,t),i=i.sibling;else N0(i)}function H0(t,i){var r=t.alternate;if(r===null)zh(t,!1);else switch(t.tag){case 3:if(Gh=ca=!1,A0(),ao(i,t),!ca&&!Ru){if(t=ra,t!==null)for(var o=0;o<t.length;o+=3){r=t[o];var u=t[o+1];wy(r,t[o+2]),r=r.ownerDocument.documentElement,r!==null&&r.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=i.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Gh=!0}ra=null;break;case 5:ao(i,t);break;case 4:o=ca,ca=!1,ao(i,t),ca&&(Ru=!0),ca=o;break;case 22:t.memoizedState===null&&(r.memoizedState!==null?zh(t,!1):ao(i,t));break;case 30:o=ca,u=A0(),ca=!1,ao(i,t),ca&&(t.flags|=4);var f=t.memoizedProps,v=t.stateNode;i=ba(f,v),v=ba(r.memoizedProps,v);var T=Ea(f.default,f.update);T==="none"?i=!1:(f=r.memoizedState,r.memoizedState=null,r=t.child,Qn=0,i=kh(t,r,i,v,T,f,!0),Qn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&i?(fo(t,t.memoizedProps.onUpdate),ra=u):u!==null&&(u.push.apply(u,ra),ra=u),ca=(t.flags&32)!==0?!0:o;break;default:ao(i,t)}}function ua(t,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)U0(t,i.alternate,i),i=i.sibling}function gs(t,i){for(t=t.child;t!==null;){var r=t,o=i;switch(r.tag){case 0:case 11:case 14:case 15:ms(4,r,r.return),gs(r,o);break;case 1:Nn(r,r.return);var u=r.stateNode;typeof u.componentWillUnmount=="function"&&S0(r,r.return,u),gs(r,o);break;case 27:(o&2)!==0&&Fy(r.stateNode,r.type,r.memoizedProps);case 5:Nn(r,r.return),r.tag!==5&&r.tag!==27||Bl(r),gs(r,o);break;case 6:Bl(r);break;case 26:Nn(r,r.return),u=r.stateNode,r.memoizedState!==null||u===null||Pt||u.parentNode.removeChild(u),gs(r,o);break;case 22:r.memoizedState===null&&gs(r,o);break;case 30:Nn(r,r.return),gs(r,o);break;case 7:Nn(r,r.return);default:gs(r,o)}t=t.sibling}}function ki(t,i,r){for(r=(i.subtreeFlags&8772)!==0?r:r&-2,i=i.child;i!==null;){var o=i.alternate,u=t,f=i,v=f.flags,T=(r&1)!==0;switch(f.tag){case 0:case 11:case 15:ki(u,f,r),zl(4,f);break;case 1:if(ki(u,f,r),o=f,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(oe){Ft(o,o.return,oe)}if(o=f,u=o.updateQueue,u!==null){var P=o.stateNode;try{var ee=u.shared.hiddenCallbacks;if(ee!==null)for(u.shared.hiddenCallbacks=null,u=0;u<ee.length;u++)lv(ee[u],P)}catch(oe){Ft(o,o.return,oe)}}T&&v&64&&x0(f),sa(f,f.return);break;case 27:(r&2)!==0&&M0(f);case 5:f.tag!==5&&f.tag!==27||b0(f),ki(u,f,r),T&&o===null&&v&4&&Lh(f),sa(f,f.return);break;case 6:b0(f);break;case 26:P=f.stateNode,f.memoizedState!==null||P===null||En||Rp(Yl(P.ownerDocument),f.type,P),ki(u,f,r),T&&o===null&&v&4&&Lh(f),sa(f,f.return);break;case 12:ki(u,f,r);break;case 31:ki(u,f,r),T&&v&4&&P0(u,f);break;case 13:ki(u,f,r),T&&v&4&&z0(u,f);break;case 22:f.memoizedState===null&&ki(u,f,r),sa(f,f.return);break;case 30:ki(u,f,r),sa(f,f.return);break;case 7:sa(f,f.return);default:ki(u,f,r)}i=i.sibling}}function qh(t,i){var r=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),t=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(t=i.memoizedState.cachePool.pool),t!==r&&(t!=null&&t.refCount++,r!=null&&Ml(r))}function Wh(t,i){t=null,i.alternate!==null&&(t=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==t&&(i.refCount++,t!=null&&Ml(t))}function Ti(t,i,r,o){var u=(r&335544064)===r;if(i.subtreeFlags&(u?10262:10256))for(i=i.child;i!==null;)k0(t,i,r,o),i=i.sibling;else u&&R0(i)}function k0(t,i,r,o){var u=(r&335544064)===r;u&&i.alternate===null&&i.return!==null&&i.return.alternate!==null&&Cu(i);var f=i.flags;switch(i.tag){case 0:case 11:case 15:Ti(t,i,r,o),f&2048&&zl(9,i);break;case 1:Ti(t,i,r,o);break;case 3:Ti(t,i,r,o),u&&Gh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,i.alternate!==null&&(f=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==f&&(i.refCount++,f!=null&&Ml(f)));break;case 12:if(f&2048){Ti(t,i,r,o),f=i.stateNode;try{var v=i.memoizedProps,T=v.id,P=v.onPostCommit;typeof P=="function"&&P(T,i.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(ee){Ft(i,i.return,ee)}}else Ti(t,i,r,o);break;case 31:Ti(t,i,r,o);break;case 13:Ti(t,i,r,o);break;case 23:break;case 22:v=i.stateNode,T=i.alternate,i.memoizedState!==null?(u&&T!==null&&T.memoizedState===null&&Cu(T),v._visibility&2?Ti(t,i,r,o):Hl(t,i)):(u&&T!==null&&T.memoizedState!==null&&Cu(i),v._visibility&2?Ti(t,i,r,o):(v._visibility|=2,so(t,i,r,o,(i.subtreeFlags&10256)!==0||!1))),f&2048&&qh(T,i);break;case 24:Ti(t,i,r,o),f&2048&&Wh(i.alternate,i);break;case 30:u&&(f=i.alternate,f!==null&&(oa(f.child,!0),oa(i.child,!0))),Ti(t,i,r,o);break;default:Ti(t,i,r,o)}}function so(t,i,r,o,u){for(u=u&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var f=t,v=i,T=r,P=o,ee=v.flags;switch(v.tag){case 0:case 11:case 15:so(f,v,T,P,u),zl(8,v);break;case 23:break;case 22:var oe=v.stateNode;v.memoizedState!==null?oe._visibility&2?so(f,v,T,P,u):Hl(f,v):(oe._visibility|=2,so(f,v,T,P,u)),u&&ee&2048&&qh(v.alternate,v);break;case 24:so(f,v,T,P,u),u&&ee&2048&&Wh(v.alternate,v);break;default:so(f,v,T,P,u)}i=i.sibling}}function Hl(t,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var r=t,o=i,u=o.flags;switch(o.tag){case 22:Hl(r,o),u&2048&&qh(o.alternate,o);break;case 24:Hl(r,o),u&2048&&Wh(o.alternate,o);break;default:Hl(r,o)}i=i.sibling}}var fr=8192;function dr(t,i,r){if(t.subtreeFlags&fr)for(t=t.child;t!==null;)V0(t,i,r),t=t.sibling}function V0(t,i,r){switch(t.tag){case 26:dr(t,i,r),t.flags&fr&&(t.memoizedState!==null?gT(r,Hi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(i&335544128)===i&&Zy(r,t)));break;case 5:dr(t,i,r),t.flags&fr&&(t=t.stateNode,(i&335544128)===i&&Zy(r,t));break;case 3:case 4:var o=Hi;Hi=Yl(t.stateNode.containerInfo),dr(t,i,r),Hi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=fr,fr=16777216,dr(t,i,r),fr=o):dr(t,i,r));break;case 30:if((t.flags&fr)!==0&&(o=t.memoizedProps.name,o!=null&&o!=="auto")){var u=t.stateNode;u.paired=null,li===null&&(li=new Map),li.set(o,u)}dr(t,i,r);break;default:dr(t,i,r)}}function G0(t){var i=t.alternate;if(i!==null&&(t=i.child,t!==null)){i.child=null;do i=t.sibling,t.sibling=null,t=i;while(t!==null)}}function kl(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var o=i[r];Mn=o,X0(o,t)}G0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)j0(t),t=t.sibling}function j0(t){switch(t.tag){case 0:case 11:case 15:kl(t),t.flags&2048&&ms(9,t,t.return);break;case 3:kl(t);break;case 12:kl(t);break;case 22:var i=t.stateNode;t.memoizedState!==null&&i._visibility&2&&(t.return===null||t.return.tag!==13)?(i._visibility&=-3,Uu(t)):kl(t);break;default:kl(t)}}function Uu(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var o=i[r];Mn=o,X0(o,t)}G0(t)}for(t=t.child;t!==null;){switch(i=t,i.tag){case 0:case 11:case 15:ms(8,i,i.return),Uu(i);break;case 22:r=i.stateNode,r._visibility&2&&(r._visibility&=-3,Uu(i));break;default:Uu(i)}t=t.sibling}}function X0(t,i){for(;Mn!==null;){var r=Mn;switch(r.tag){case 0:case 11:case 15:ms(8,r,i);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var o=r.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Ml(r.memoizedState.cache)}if(o=r.child,o!==null)o.return=r,Mn=o;else e:for(r=t;Mn!==null;){o=Mn;var u=o.sibling,f=o.return;if(O0(o),o===r){Mn=null;break e}if(u!==null){u.return=f,Mn=u;break e}Mn=f}}}var f1={getCacheForType:function(t){var i=wn(cn),r=i.data.get(t);return r===void 0&&(r=t(),i.data.set(t,r)),r},cacheSignal:function(){return wn(cn).controller.signal}},d1=typeof WeakMap=="function"?WeakMap:Map,It=0,Yt=null,Mt=null,At=0,Bt=0,ci=null,_s=!1,ro=!1,Yh=!1,Ua=0,sn=0,vs=0,hr=0,Lu=0,ui=0,oo=0,Vl=null,$n=null,Zh=!1,Ou=0,q0=0,Iu=1/0,Pu=null,ys=null,tn=0,Vi=null,pr=null,fa=0,Kh=0,Qh=null,W0=null,lo=null,co=null,uo=null,Gl=0,zu=null;function fi(){return(It&2)!==0&&At!==0?At&-At:we.T!==null?op():Ye()}function Y0(){if(ui===0)if((At&536870912)===0||bt){var t=ta;ta<<=1,(ta&3932160)===0&&(ta=262144),ui=t}else ui=536870912;return t=Cn.current,t!==null&&(t.flags|=32),ui}function fo(t,i){if(i!=null){var r=t.stateNode,o=r.ref;o===null&&(o=r.ref=Cy(ba(t.memoizedProps,r))),co===null&&(co=[]),co.push(i.bind(null,o))}}function ei(t,i,r){(t===Yt&&(Bt===2||Bt===9)||t.cancelPendingCommit!==null)&&(ho(t,0),xs(t,At,ui,!1)),M(t,r),((It&2)===0||t!==Yt)&&(t===Yt&&((It&2)===0&&(hr|=r),sn===4&&xs(t,At,ui,!1)),da(t))}function Z0(t,i,r){if((It&6)!==0)throw Error(s(327));var o=!r&&(i&127)===0&&(i&t.expiredLanes)===0||zi(t,i),u=o?m1(t,i):$h(t,i,!0),f=o;do{if(u===0){ro&&!o&&xs(t,i,0,!1);break}else{if(r=t.current.alternate,f&&!h1(r)){u=$h(t,i,!1),f=!1;continue}if(u===2){if(f=i,t.errorRecoveryDisabledLanes&f)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){i=v;e:{var T=t;u=Vl;var P=T.current.memoizedState.isDehydrated;if(P&&(ho(T,v).flags|=256),v=$h(T,v,!1),v!==2&&v!==6){if(Yh&&!P){T.errorRecoveryDisabledLanes|=f,hr|=f,u=4;break e}f=$n,$n=u,f!==null&&($n===null?$n=f:$n.push.apply($n,f))}u=v}if(f=!1,u!==2)continue}}if(u===1){ho(t,0),xs(t,i,0,!0);break}e:{switch(o=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((i&4194048)!==i&&(i&62914560)!==i)break;case 6:xs(o,i,ui,!_s);break e;case 2:$n=null;break;case 3:case 5:break;default:throw Error(s(329))}if((i&62914560)===i&&(u=Ou+300-F(),10<u)){if(xs(o,i,ui,!_s),Pi(o,0,!0)!==0)break e;fa=i,o.timeoutHandle=vp(K0.bind(null,o,r,$n,Pu,Zh,i,ui,hr,oo,_s,f,"Throttled",-0,0),u);break e}K0(o,r,$n,Pu,Zh,i,ui,hr,oo,_s,f,null,-0,0)}}break}while(!0);da(t)}function K0(t,i,r,o,u,f,v,T,P,ee,oe,_e,Y,se){t.timeoutHandle=-1;var Be=i.subtreeFlags,Qe=(f&335544064)===f;if(_e=null,(Qe||Be&8192||(Be&16785408)===16785408)&&(_e={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:na},li=null,V0(i,f,_e),Qe&&(Be=_e,Qe=t.containerInfo,Qe=(Qe.nodeType===9?Qe:Qe.ownerDocument).__reactViewTransition,Qe!=null&&(Be.count++,Be.waitingForViewTransition=!0,Be=Ql.bind(Be),Qe.finished.then(Be,Be))),Be=(f&62914560)===f?Ou-F():(f&4194048)===f?q0-F():0,Be=_T(_e,Be),Be!==null)){fa=f,t.cancelPendingCommit=Be(ay.bind(null,t,i,f,r,o,u,v,T,P,ee,oe,_e,null,Y,se)),xs(t,f,v,!ee);return}ay(t,i,f,r,o,u,v,T,P,ee,oe,_e)}function h1(t){for(var i=t;;){var r=i.tag;if((r===0||r===11||r===15)&&i.flags&16384&&(r=i.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var o=0;o<r.length;o++){var u=r[o],f=u.getSnapshot;u=u.value;try{if(!ri(f(),u))return!1}catch{return!1}}if(r=i.child,i.subtreeFlags&16384&&r!==null)r.return=i,i=r;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function xs(t,i,r,o){i=es(t,i),i&=~Lu,i&=~hr,t.suspendedLanes|=i,t.pingedLanes&=~i,o&&(t.warmLanes|=i),o=t.expirationTimes;for(var u=i;0<u;){var f=31-pn(u),v=1<<f;o[f]=-1,u&=~v}r!==0&&$(t,r,i)}function Bu(){return(It&6)===0?(jl(0),!1):!0}function Jh(){if(Mt!==null){if(Bt===0)var t=Mt.return;else t=Mt,Aa=tr=null,rh(t),Jr=null,wl=0,t=Mt;for(;t!==null;)y0(t.alternate,t),t=t.return;Mt=null}}function ho(t,i){var r=t.timeoutHandle;return r!==-1&&(t.timeoutHandle=-1,z1(r)),r=t.cancelPendingCommit,r!==null&&(t.cancelPendingCommit=null,r()),fa=0,Jh(),Yt=t,Mt=r=Ma(t.current,null),At=i,Bt=0,ci=null,_s=!1,ro=zi(t,i),Yh=!1,oo=ui=Lu=hr=vs=sn=0,$n=Vl=null,Zh=!1,Ua=es(t,i),qc(),r}function Q0(t,i){gt=null,we.H=_u,i===Qr||i===iu?(i=av(),Bt=3):i===Wd?(i=av(),Bt=4):Bt=i===Sh?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,ci=i,Mt===null&&(sn=1,vu(t,Si(i,t.current)))}function J0(){var t=Cn.current;return t===null?!0:(At&4194048)===At?In===null:(At&62914560)===At||(At&536870912)!==0?t===In:!1}function $0(){var t=we.H;return we.H=_u,t===null?_u:t}function ey(){var t=we.A;return we.A=f1,t}function Fu(){sn=4,_s||(At&4194048)!==At&&Cn.current!==null||(ro=!0),(vs&134217727)===0&&(hr&134217727)===0||Yt===null||xs(Yt,At,ui,!1)}function $h(t,i,r){var o=It;It|=2;var u=$0(),f=ey();(Yt!==t||At!==i)&&(Pu=null,ho(t,i)),i=!1;var v=sn;e:do try{if(Bt!==0&&Mt!==null){var T=Mt,P=ci;switch(Bt){case 8:Jh(),v=6;break e;case 3:case 2:case 9:case 6:Cn.current===null&&(i=!0);var ee=Bt;if(Bt=0,ci=null,po(t,T,P,ee),r&&ro){v=0;break e}break;default:ee=Bt,Bt=0,ci=null,po(t,T,P,ee)}}p1(),v=sn;break}catch(oe){Q0(t,oe)}while(!0);return i&&t.shellSuspendCounter++,Aa=tr=null,It=o,we.H=u,we.A=f,Mt===null&&(Yt=null,At=0,qc()),v}function p1(){for(;Mt!==null;)ty(Mt)}function m1(t,i){var r=It;It|=2;var o=$0(),u=ey();Yt!==t||At!==i?(Pu=null,Iu=F()+500,ho(t,i)):ro=zi(t,i);e:do try{if(Bt!==0&&Mt!==null){i=Mt;var f=ci;t:switch(Bt){case 1:Bt=0,ci=null,po(t,i,f,1);break;case 2:case 9:if(nv(f)){Bt=0,ci=null,ny(i);break}i=function(){Bt!==2&&Bt!==9||Yt!==t||(Bt=7),da(t)},f.then(i,i);break e;case 3:Bt=7;break e;case 4:Bt=5;break e;case 7:nv(f)?(Bt=0,ci=null,ny(i)):(Bt=0,ci=null,po(t,i,f,7));break;case 5:var v=null;switch(Mt.tag){case 26:v=Mt.memoizedState;case 5:case 27:var T=Mt;if(v?Wy(v):T.stateNode.complete){Bt=0,ci=null;var P=T.sibling;if(P!==null)Mt=P;else{var ee=T.return;ee!==null?(Mt=ee,Hu(ee)):Mt=null}break t}}Bt=0,ci=null,po(t,i,f,5);break;case 6:Bt=0,ci=null,po(t,i,f,6);break;case 8:Jh(),sn=6;break e;default:throw Error(s(462))}}g1();break}catch(oe){Q0(t,oe)}while(!0);return Aa=tr=null,we.H=o,we.A=u,It=r,Mt!==null?0:(Yt=null,At=0,qc(),sn)}function g1(){for(;Mt!==null&&!st();)ty(Mt)}function ty(t){var i=_0(t.alternate,t,Ua);t.memoizedProps=t.pendingProps,i===null?Hu(t):Mt=i}function ny(t){var i=t,r=i.alternate;switch(i.tag){case 15:case 0:i=u0(r,i,i.pendingProps,i.type,void 0,At);break;case 11:i=u0(r,i,i.pendingProps,i.type.render,i.ref,At);break;case 5:rh(i);var o=i;o===bn&&(bt?(Jc(o),o.tag===5&&o.stateNode!=null&&(Qt=o.stateNode)):(Jc(o),bt=!0));default:y0(r,i),i=Mt=X_(i,Ua),i=_0(r,i,Ua)}t.memoizedProps=t.pendingProps,i===null?Hu(t):Mt=i}function po(t,i,r,o){Aa=tr=null,rh(i),Jr=null,wl=0;var u=i.return;try{if(i1(t,u,i,r,At)){sn=1,vu(t,Si(r,t.current)),Mt=null;return}}catch(f){if(u!==null)throw Mt=u,f;sn=1,vu(t,Si(r,t.current)),Mt=null;return}i.flags&32768?(bt||o===1?t=!0:ro||(At&536870912)!==0?t=!1:(_s=t=!0,(o===2||o===9||o===3||o===6)&&(o=Cn.current,o!==null&&o.tag===13&&(o.flags|=16384))),iy(i,t)):Hu(i)}function Hu(t){var i=t;do{if((i.flags&32768)!==0){iy(i,_s);return}t=i.return;var r=o1(i.alternate,i,Ua);if(r!==null){Mt=r;return}if(i=i.sibling,i!==null){Mt=i;return}Mt=i=t}while(i!==null);sn===0&&(sn=5)}function iy(t,i){do{var r=l1(t.alternate,t);if(r!==null){r.flags&=32767,Mt=r;return}if(r=t.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!i&&(t=t.sibling,t!==null)){Mt=t;return}Mt=t=r}while(t!==null);sn=6,Mt=null}function ay(t,i,r,o,u,f,v,T,P,ee,oe,_e){t.cancelPendingCommit=null;do ku();while(tn!==0);if((It&6)!==0)throw Error(s(327));if(i!==null){if(i===t.current)throw Error(s(177));t===Yt&&(Mt=Yt=null,At=0),pr=i,Vi=t,fa=r,Qh=u,W0=o,_1(t,i,r,v,T,P,_e)}}function _1(t,i,r,o,u,f,v){var T=i.lanes|i.childLanes;if(Kh=T,T|=Od,B(t,r,T,o,u,f),co=null,(r&335544064)===r?(uo=XM(t),o=10262):(uo=null,o=10256),(i.subtreeFlags&o)!==0||(i.flags&o)!==0?(t.callbackNode=null,t.callbackPriority=0,E1(Oe,function(){return ip(),null})):(t.callbackNode=null,t.callbackPriority=0),Au=!1,o=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||o){o=we.T,we.T=null,u=Ue.p,Ue.p=2,f=It,It|=4;try{c1(t,i,r)}finally{It=f,Ue.p=u,we.T=o}}tn=1,Au?lo=G1(v,t.containerInfo,uo,ep,tp,y1,np,ip,v1):(ep(),tp(),np())}function v1(t){if(tn!==0){var i=Vi.onRecoverableError;i(t,{componentStack:null})}}function y1(){tn===3&&(tn=0,H0(pr,Vi),tn=4)}function ep(){if(tn===1){tn=0;var t=Vi,i=pr,r=fa,o=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||o){o=we.T,we.T=null;var u=Ue.p;Ue.p=2;var f=It;It|=4;try{Fl=Ru=!1,B0(i,t,r),r=mp;var v=I_(t.containerInfo),T=r.focusedElem,P=r.selectionRange;if(v!==T&&T&&T.ownerDocument&&O_(T.ownerDocument.documentElement,T)){if(P!==null&&Rd(T)){var ee=P.start,oe=P.end;if(oe===void 0&&(oe=ee),"selectionStart"in T)T.selectionStart=ee,T.selectionEnd=Math.min(oe,T.value.length);else{var _e=T.ownerDocument||document,Y=_e&&_e.defaultView||window;if(Y.getSelection){var se=Y.getSelection(),Be=T.textContent.length,Qe=Math.min(P.start,Be),_t=P.end===void 0?Qe:Math.min(P.end,Be);!se.extend&&Qe>_t&&(v=_t,_t=Qe,Qe=v);var J=L_(T,Qe),V=L_(T,_t);if(J&&V&&(se.rangeCount!==1||se.anchorNode!==J.node||se.anchorOffset!==J.offset||se.focusNode!==V.node||se.focusOffset!==V.offset)){var te=_e.createRange();te.setStart(J.node,J.offset),se.removeAllRanges(),Qe>_t?(se.addRange(te),se.extend(V.node,V.offset)):(te.setEnd(V.node,V.offset),se.addRange(te))}}}}for(_e=[],se=T;se=se.parentNode;)se.nodeType===1&&_e.push({element:se,left:se.scrollLeft,top:se.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<_e.length;T++){var pe=_e[T];pe.element.scrollLeft=pe.left,pe.element.scrollTop=pe.top}}bo=!!pp,mp=pp=null}finally{It=f,Ue.p=u,we.T=o}}t.current=i,tn=2}}function tp(){if(tn===2){tn=0;var t=Vi,i=pr,r=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||r){r=we.T,we.T=null;var o=Ue.p;Ue.p=2;var u=It;It|=4;try{U0(t,i.alternate,i)}finally{It=u,Ue.p=o,we.T=r}}tn=3}}function np(){if(tn===4||tn===3){tn=0;var t=lo;lo=null,Ct();var i=Vi,r=pr,o=fa,u=W0,f=(o&335544064)===o?10262:10256;if((r.subtreeFlags&f)!==0||(r.flags&f)!==0?tn=5:(tn=0,pr=Vi=null,sy(i,i.pendingLanes)),f=i.pendingLanes,f===0&&(ys=null),Ie(o),r=r.stateNode,qt&&typeof qt.onCommitFiberRoot=="function")try{qt.onCommitFiberRoot(Et,r,void 0,(r.current.flags&128)===128)}catch{}if(u!==null){r=we.T,f=Ue.p,Ue.p=2,we.T=null;try{for(var v=i.onRecoverableError,T=0;T<u.length;T++){var P=u[T];v(P.value,{componentStack:P.stack})}}finally{we.T=r,Ue.p=f}}if(u=co,v=uo,uo=null,u!==null&&(co=null,v===null&&(v=[]),t!==null))for(P=0;P<u.length;P++)r=(0,u[P])(v),r!==void 0&&t.finished.finally(r);(fa&3)!==0&&ku(),da(i),f=i.pendingLanes,(o&261930)!==0&&(f&42)!==0?i===zu?Gl++:(Gl=0,zu=i):(Gl=0,zu=null),jl(0)}}function sy(t,i){(t.pooledCacheLanes&=i)===0&&(i=t.pooledCache,i!=null&&(t.pooledCache=null,Ml(i)))}function ku(){return lo!==null&&(lo.skipTransition(),lo=null),ep(),tp(),np(),ip()}function ip(){if(tn!==5)return!1;var t=Vi,i=Kh;Kh=0;var r=Ie(fa),o=we.T,u=Ue.p;try{Ue.p=32>r?32:r,we.T=null,r=Qh,Qh=null;var f=Vi,v=fa;if(tn=0,pr=Vi=null,fa=0,(It&6)!==0)throw Error(s(331));var T=It;if(It|=4,j0(f.current),k0(f,f.current,v,r),It=T,jl(0,!1),qt&&typeof qt.onPostCommitFiberRoot=="function")try{qt.onPostCommitFiberRoot(Et,f)}catch{}return!0}finally{Ue.p=u,we.T=o,sy(t,i)}}function ry(t,i,r){i=Si(r,i),i=xh(t.stateNode,i,2),t=fs(t,i,2),t!==null&&(M(t,2),da(t))}function Ft(t,i,r){if(t.tag===3)ry(t,t,r);else for(;i!==null;){if(i.tag===3){ry(i,t,r);break}else if(i.tag===1){var o=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(ys===null||!ys.has(o))){t=Si(r,t),r=n0(2),o=fs(i,r,2),o!==null&&(i0(r,o,i,t),M(o,2),da(o));break}}i=i.return}}function ap(t,i,r){var o=t.pingCache;if(o===null){o=t.pingCache=new d1;var u=new Set;o.set(i,u)}else u=o.get(i),u===void 0&&(u=new Set,o.set(i,u));u.has(r)||(Yh=!0,u.add(r),t=x1.bind(null,t,i,r),i.then(t,t))}function x1(t,i,r){var o=t.pingCache;o!==null&&o.delete(i),t.pingedLanes|=t.suspendedLanes&r,t.warmLanes&=~r,Yt===t&&(At&r)===r&&((sn===4||sn===3&&(At&62914560)===At&&300>F()-Ou)&&(It&2)===0?ho(t,0):Lu|=r,oo===At&&(oo=0)),da(t)}function oy(t,i){i===0&&(i=Zs()),t=Js(t,i),t!==null&&(M(t,i),da(t))}function S1(t){var i=t.memoizedState,r=0;i!==null&&(r=i.retryLane),oy(t,r)}function b1(t,i){var r=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(r=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(i),oy(t,r)}function E1(t,i){return Me(t,i)}var mo=null,go=null,sp=!1,Vu=!1,rp=!1,Ss=0;function da(t){t!==go&&t.next===null&&(go===null?mo=go=t:go=go.next=t),Vu=!0,sp||(sp=!0,T1())}function jl(t,i){if(!rp&&Vu){rp=!0;do for(var r=!1,o=mo;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var f=0;else{var v=o.suspendedLanes,T=o.pingedLanes;f=(1<<31-pn(42|t)+1)-1,f&=u&~(v&~T),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(r=!0,fy(o,f))}else f=At,f=Pi(o,o===Yt?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||zi(o,f)||(r=!0,fy(o,f));o=o.next}while(r);rp=!1}}function M1(){ly()}function ly(){Vu=sp=!1;var t=0;Ss!==0&&P1()&&(t=Ss);for(var i=F(),r=null,o=mo;o!==null;){var u=o.next,f=cy(o,i);f===0?(o.next=null,r===null?mo=u:r.next=u,u===null&&(go=r)):(r=o,(t!==0||(f&3)!==0)&&(Vu=!0)),o=u}tn!==0&&tn!==5||jl(t),Ss!==0&&(Ss=0)}function cy(t,i){for(var r=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var v=31-pn(f),T=1<<v,P=u[v];P===-1?((T&r)===0||(T&o)!==0)&&(u[v]=zr(T,i)):P<=i&&(t.expiredLanes|=T),f&=~T}if(i=Yt,r=At,r=Pi(t,t===i?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,r===0||t===i&&(Bt===2||Bt===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&ct(o),t.callbackNode=null,t.callbackPriority=0;if((r&3)===0||zi(t,r)){if(i=r&-r,i===t.callbackPriority)return i;switch(o!==null&&ct(o),Ie(r)){case 2:case 8:r=xe;break;case 32:r=Oe;break;case 268435456:r=ot;break;default:r=Oe}return o=uy.bind(null,t),r=Me(r,o),t.callbackPriority=i,t.callbackNode=r,i}return o!==null&&o!==null&&ct(o),t.callbackPriority=2,t.callbackNode=null,2}function uy(t,i){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var r=t.callbackNode;if(ku()&&t.callbackNode!==r)return null;var o=At;return o=Pi(t,t===Yt?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(Z0(t,o,i),cy(t,F()),t.callbackNode!=null&&t.callbackNode===r?uy.bind(null,t):null)}function fy(t,i){if(ku())return null;Z0(t,i,!0)}function T1(){B1(function(){(It&6)!==0?Me(le,M1):ly()})}function op(){if(Ss===0){var t=ar;t===0&&(t=ya,ya<<=1,(ya&261888)===0&&(ya=256)),Ss=t}return Ss}function dy(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Bc(t)}function A1(t,i,r,o,u){if(i==="submit"&&r&&r.stateNode===u){var f=dy((u[je]||null).action),v=o.submitter;v&&(i=(i=v[je]||null)?dy(i.formAction):v.getAttribute("formAction"),i!==null&&(f=i,v=null));var T=new Vc("action","action",null,o,u);t.push({event:T,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ss!==0){var P=new FormData(u,v);mh(r,{pending:!0,data:P,method:u.method,action:f},null,P)}}else typeof f=="function"&&(T.preventDefault(),P=new FormData(u,v),mh(r,{pending:!0,data:P,method:u.method,action:f},f,P))},currentTarget:u}]})}}for(var lp=0;lp<Ld.length;lp++){var cp=Ld[lp],w1=cp.toLowerCase(),C1=cp[0].toUpperCase()+cp.slice(1);Bi(w1,"on"+C1)}Bi(B_,"onAnimationEnd"),Bi(F_,"onAnimationIteration"),Bi(H_,"onAnimationStart"),Bi("dblclick","onDoubleClick"),Bi("focusin","onFocus"),Bi("focusout","onBlur"),Bi(zM,"onTransitionRun"),Bi(BM,"onTransitionStart"),Bi(FM,"onTransitionCancel"),Bi(k_,"onTransitionEnd"),Hn("onMouseEnter",["mouseout","mouseover"]),Hn("onMouseLeave",["mouseout","mouseover"]),Hn("onPointerEnter",["pointerout","pointerover"]),Hn("onPointerLeave",["pointerout","pointerover"]),On("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),On("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),On("onBeforeInput",["compositionend","keypress","textInput","paste"]),On("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),On("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),On("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),R1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Xl));function hy(t,i){i=(i&4)!==0;for(var r=0;r<t.length;r++){var o=t[r],u=o.event;o=o.listeners;e:{var f=void 0;if(i)for(var v=o.length-1;0<=v;v--){var T=o[v],P=T.instance,ee=T.currentTarget;if(T=T.listener,P!==f&&u.isPropagationStopped())break e;f=T,u.currentTarget=ee;try{f(u)}catch(oe){Xc(oe)}u.currentTarget=null,f=P}else for(v=0;v<o.length;v++){if(T=o[v],P=T.instance,ee=T.currentTarget,T=T.listener,P!==f&&u.isPropagationStopped())break e;f=T,u.currentTarget=ee;try{f(u)}catch(oe){Xc(oe)}u.currentTarget=null,f=P}}}}function Tt(t,i){var r=i[zt];r===void 0&&(r=i[zt]=new Set);var o=t+"__bubble";r.has(o)||(py(i,t,2,!1),r.add(o))}function up(t,i,r){var o=0;i&&(o|=4),py(r,t,o,i)}var Gu="_reactListening"+Math.random().toString(36).slice(2);function fp(t){if(!t[Gu]){t[Gu]=!0,ts.forEach(function(r){r!=="selectionchange"&&(R1.has(r)||up(r,!1,t),up(r,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[Gu]||(i[Gu]=!0,up("selectionchange",!1,i))}}function py(t,i,r,o){switch(ix(i)){case 2:var u=ST;break;case 8:u=bT;break;default:u=Dp}r=u.bind(null,i,r,t),u=void 0,!yd||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(i,r,{capture:!0,passive:u}):t.addEventListener(i,r,!0):u!==void 0?t.addEventListener(i,r,{passive:u}):t.addEventListener(i,r,!1)}function dp(t,i,r,o,u){var f=o;if((i&1)===0&&(i&2)===0&&o!==null)e:for(;;){if(o===null)return;var v=o.tag;if(v===3||v===4){var T=o.stateNode.containerInfo;if(T===u)break;if(v===4)for(v=o.return;v!==null;){var P=v.tag;if((P===3||P===4)&&v.stateNode.containerInfo===u)return;v=v.return}for(;T!==null;){if(v=mn(T),v===null)return;if(P=v.tag,P===5||P===6||P===26||P===27){o=f=v;continue e}T=T.parentNode}}o=o.return}p_(function(){var ee=f,oe=_d(r),_e=[];e:{var Y=V_.get(t);if(Y!==void 0){var se=Vc,Be=t;switch(t){case"keypress":if(Hc(r)===0)break e;case"keydown":case"keyup":se=hM;break;case"focusin":Be="focus",se=Ed;break;case"focusout":Be="blur",se=Ed;break;case"beforeblur":case"afterblur":se=Ed;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":se=__;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":se=tM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":se=vM;break;case B_:case F_:case H_:se=aM;break;case k_:se=xM;break;case"scroll":case"scrollend":se=$E;break;case"wheel":se=bM;break;case"copy":case"cut":case"paste":se=rM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":se=y_;break;case"submit":se=gM;break;case"toggle":case"beforetoggle":se=MM}var Qe=(i&4)!==0,_t=!Qe&&(t==="scroll"||t==="scrollend"),J=Qe?Y!==null?Y+"Capture":null:Y;Qe=[];for(var V=ee,te;V!==null;){var pe=V;if(te=pe.stateNode,pe=pe.tag,pe!==5&&pe!==26&&pe!==27||te===null||J===null||(pe=hl(V,J),pe!=null&&Qe.push(ql(V,pe,te))),_t)break;V=V.return}0<Qe.length&&(Y=new se(Y,Be,null,r,oe),_e.push({event:Y,listeners:Qe}))}}if((i&7)===0){e:{if(se=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",se&&r!==gd&&(Be=r.relatedTarget||r.fromElement)&&(mn(Be)||Be[St]))break e;(Y||se)&&(Be=oe.window===oe?oe:(se=oe.ownerDocument)?se.defaultView||se.parentWindow:window,Y?(se=r.relatedTarget||r.toElement,Y=ee,se=se?mn(se):null,se!==null&&(_t=c(se),Qe=se.tag,se!==_t||Qe!==5&&Qe!==27&&Qe!==6)&&(se=null)):(Y=null,se=ee),Y!==se&&(Qe=__,pe="onMouseLeave",J="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Qe=y_,pe="onPointerLeave",J="onPointerEnter",V="pointer"),_t=Y==null?Be:gn(Y),te=se==null?Be:gn(se),Be=new Qe(pe,V+"leave",Y,r,oe),Be.target=_t,Be.relatedTarget=te,pe=null,mn(oe)===ee&&(Qe=new Qe(J,V+"enter",se,r,oe),Qe.target=te,Qe.relatedTarget=_t,pe=Qe),_t=pe,Qe=Y&&se?G(Y,se,N1):null,Y!==null&&my(_e,Be,Y,Qe,!1),se!==null&&_t!==null&&my(_e,_t,se,Qe,!0)))}e:{if(Y=ee?gn(ee):window,se=Y.nodeName&&Y.nodeName.toLowerCase(),se==="select"||se==="input"&&Y.type==="file")var We=w_;else if(T_(Y))if(C_)We=OM;else{We=UM;var wt=DM}else se=Y.nodeName,!se||se.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?ee&&md(ee.elementType)&&(We=w_):We=LM;if(We&&(We=We(t,ee))){A_(_e,We,r,oe);break e}wt&&wt(t,Y,ee)}switch(wt=ee?gn(ee):window,t){case"focusin":(T_(wt)||wt.contentEditable==="true")&&(Gr=wt,Nd=ee,Sl=null);break;case"focusout":Sl=Nd=Gr=null;break;case"mousedown":Dd=!0;break;case"contextmenu":case"mouseup":case"dragend":Dd=!1,P_(_e,r,oe);break;case"selectionchange":if(PM)break;case"keydown":case"keyup":P_(_e,r,oe)}var it;if(Td)e:{switch(t){case"compositionstart":var lt="onCompositionStart";break e;case"compositionend":lt="onCompositionEnd";break e;case"compositionupdate":lt="onCompositionUpdate";break e}lt=void 0}else Vr?E_(t,r)&&(lt="onCompositionEnd"):t==="keydown"&&r.keyCode===229&&(lt="onCompositionStart");lt&&(x_&&r.locale!=="ko"&&(Vr||lt!=="onCompositionStart"?lt==="onCompositionEnd"&&Vr&&(it=m_()):(ns=oe,xd="value"in ns?ns.value:ns.textContent,Vr=!0)),wt=ju(ee,lt),0<wt.length&&(lt=new v_(lt,t,null,r,oe),_e.push({event:lt,listeners:wt}),it?lt.data=it:(it=M_(r),it!==null&&(lt.data=it)))),(it=AM?wM(t,r):CM(t,r))&&(lt=ju(ee,"onBeforeInput"),0<lt.length&&(wt=new v_("onBeforeInput","beforeinput",null,r,oe),_e.push({event:wt,listeners:lt}),wt.data=it)),A1(_e,t,ee,r,oe)}hy(_e,i)})}function ql(t,i,r){return{instance:t,listener:i,currentTarget:r}}function ju(t,i){for(var r=i+"Capture",o=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=hl(t,r),u!=null&&o.unshift(ql(t,u,f)),u=hl(t,i),u!=null&&o.push(ql(t,u,f))),t.tag===3)return o;t=t.return}return[]}function N1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function my(t,i,r,o,u){for(var f=i._reactName,v=[];r!==null&&r!==o;){var T=r,P=T.alternate,ee=T.stateNode;if(T=T.tag,P!==null&&P===o)break;T!==5&&T!==26&&T!==27||ee===null||(P=ee,u?(ee=hl(r,f),ee!=null&&v.unshift(ql(r,ee,P))):u||(ee=hl(r,f),ee!=null&&v.push(ql(r,ee,P)))),r=r.return}v.length!==0&&t.push({event:i,listeners:v})}var D1=/\r\n?/g,U1=/\u0000|\uFFFD/g;function gy(t){return(typeof t=="string"?t:""+t).replace(D1,`
`).replace(U1,"")}function _y(t,i){return i=gy(i),gy(t)===i}function Ht(t,i,r,o,u,f){switch(r){case"children":if(typeof o=="string")i==="body"||i==="textarea"&&o===""||Fr(t,o);else if(typeof o=="number"||typeof o=="bigint")i!=="body"&&Fr(t,""+o);else return;break;case"className":zc(t,"class",o);break;case"tabIndex":zc(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":zc(t,r,o);break;case"style":d_(t,o,f);return;case"data":if(i!=="object"){zc(t,"data",o);break}case"src":case"href":if(o===""&&(i!=="a"||r!=="href")){t.removeAttribute(r);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(r);break}o=Bc(o),t.setAttribute(r,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(r==="formAction"?(i!=="input"&&Ht(t,i,"name",u.name,u,null),Ht(t,i,"formEncType",u.formEncType,u,null),Ht(t,i,"formMethod",u.formMethod,u,null),Ht(t,i,"formTarget",u.formTarget,u,null)):(Ht(t,i,"encType",u.encType,u,null),Ht(t,i,"method",u.method,u,null),Ht(t,i,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(r);break}o=Bc(o),t.setAttribute(r,o);break;case"onClick":o!=null&&(t.onclick=na);return;case"onScroll":o!=null&&Tt("scroll",t);return;case"onScrollEnd":o!=null&&Tt("scrollend",t);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(r=o.__html,r!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==r&&(t.innerHTML=r)}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}r=Bc(o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(r,o):t.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(r,""):t.removeAttribute(r);break;case"capture":case"download":o===!0?t.setAttribute(r,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(r,o):t.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(r,o):t.removeAttribute(r);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(r):t.setAttribute(r,o);break;case"popover":Tt("beforetoggle",t),Tt("toggle",t),Pc(t,"popover",o);break;case"xlinkActuate":xa(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":xa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":xa(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":xa(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":xa(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":xa(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":xa(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":xa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":xa(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Pc(t,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")r=QE.get(r)||r,Pc(t,r,o);else return}Ot=!0}function hp(t,i,r,o,u,f){switch(r){case"style":d_(t,o,f);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(r=o.__html,r!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==r&&(t.innerHTML=r)}}break;case"children":if(typeof o=="string")Fr(t,o);else if(typeof o=="number"||typeof o=="bigint")Fr(t,""+o);else return;break;case"onScroll":o!=null&&Tt("scroll",t);return;case"onScrollEnd":o!=null&&Tt("scrollend",t);return;case"onClick":o!=null&&(t.onclick=na);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Fn.hasOwnProperty(r))e:{if(r[0]==="o"&&r[1]==="n"&&(u=r.endsWith("Capture"),f=r.slice(2,u?r.length-7:void 0),i=t[je]||null,i=i!=null?i[r]:null,typeof i=="function"&&t.removeEventListener(f,i,u),typeof o=="function")){typeof i!="function"&&i!==null&&(r in t?t[r]=null:t.hasAttribute(r)&&t.removeAttribute(r)),t.addEventListener(f,o,u);break e}Ot=!0,r in t?t[r]=o:o===!0?t.setAttribute(r,""):Pc(t,r,o)}return}Ot=!0}function Dn(t,i,r){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Tt("error",t),Tt("load",t);var o=!1,u=!1,f;for(f in r)if(r.hasOwnProperty(f)){var v=r[f];if(v!=null)switch(f){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,i));default:Ht(t,i,f,v,r,null)}}u&&Ht(t,i,"srcSet",r.srcSet,r,null),o&&Ht(t,i,"src",r.src,r,null);return;case"input":Tt("invalid",t);var T=f=v=u=null,P=null,ee=null;for(o in r)if(r.hasOwnProperty(o)){var oe=r[o];if(oe!=null)switch(o){case"name":u=oe;break;case"type":v=oe;break;case"checked":P=oe;break;case"defaultChecked":ee=oe;break;case"value":f=oe;break;case"defaultValue":T=oe;break;case"children":case"dangerouslySetInnerHTML":if(oe!=null)throw Error(s(137,i));break;default:Ht(t,i,o,oe,r,null)}}l_(t,f,T,P,ee,v,u,!1);return;case"select":Tt("invalid",t),o=v=f=null;for(u in r)if(r.hasOwnProperty(u)&&(T=r[u],T!=null))switch(u){case"value":f=T;break;case"defaultValue":v=T;break;case"multiple":o=T;default:Ht(t,i,u,T,r,null)}i=f,r=v,t.multiple=!!o,i!=null?Br(t,!!o,i,!1):r!=null&&Br(t,!!o,r,!0);return;case"textarea":Tt("invalid",t),f=u=o=null;for(v in r)if(r.hasOwnProperty(v)&&(T=r[v],T!=null))switch(v){case"value":o=T;break;case"defaultValue":u=T;break;case"children":f=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Ht(t,i,v,T,r,null)}u_(t,o,u,f);return;case"option":for(P in r)if(r.hasOwnProperty(P)&&(o=r[P],o!=null))switch(P){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Ht(t,i,P,o,r,null)}return;case"dialog":Tt("beforetoggle",t),Tt("toggle",t),Tt("cancel",t),Tt("close",t);break;case"iframe":case"object":Tt("load",t);break;case"video":case"audio":for(o=0;o<Xl.length;o++)Tt(Xl[o],t);break;case"image":Tt("error",t),Tt("load",t);break;case"details":Tt("toggle",t);break;case"embed":case"source":case"link":Tt("error",t),Tt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ee in r)if(r.hasOwnProperty(ee)&&(o=r[ee],o!=null))switch(ee){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,i));default:Ht(t,i,ee,o,r,null)}return;default:if(md(i)){for(oe in r)r.hasOwnProperty(oe)&&(o=r[oe],o!==void 0&&hp(t,i,oe,o,r,void 0));return}}for(T in r)r.hasOwnProperty(T)&&(o=r[T],o!=null&&Ht(t,i,T,o,r,null))}var L1={};function O1(t,i,r,o){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,v=null,T=null,P=null,ee=null,oe=null;for(se in r){var _e=r[se];if(r.hasOwnProperty(se)&&_e!=null)switch(se){case"checked":break;case"value":break;case"defaultValue":P=_e;default:o.hasOwnProperty(se)||Ht(t,i,se,null,o,_e)}}for(var Y in o){var se=o[Y];if(_e=r[Y],o.hasOwnProperty(Y)&&(se!=null||_e!=null))switch(Y){case"type":se!==_e&&(Ot=!0),f=se;break;case"name":se!==_e&&(Ot=!0),u=se;break;case"checked":se!==_e&&(Ot=!0),ee=se;break;case"defaultChecked":se!==_e&&(Ot=!0),oe=se;break;case"value":se!==_e&&(Ot=!0),v=se;break;case"defaultValue":se!==_e&&(Ot=!0),T=se;break;case"children":case"dangerouslySetInnerHTML":if(se!=null)throw Error(s(137,i));break;default:se!==_e&&Ht(t,i,Y,se,o,_e)}}hd(t,v,T,P,ee,oe,f,u);return;case"select":se=v=T=Y=null;for(f in r)if(P=r[f],r.hasOwnProperty(f)&&P!=null)switch(f){case"value":break;case"multiple":se=P;default:o.hasOwnProperty(f)||Ht(t,i,f,null,o,P)}for(u in o)if(f=o[u],P=r[u],o.hasOwnProperty(u)&&(f!=null||P!=null))switch(u){case"value":f!==P&&(Ot=!0),Y=f;break;case"defaultValue":f!==P&&(Ot=!0),T=f;break;case"multiple":f!==P&&(Ot=!0),v=f;default:f!==P&&Ht(t,i,u,f,o,P)}i=T,r=v,o=se,Y!=null?Br(t,!!r,Y,!1):!!o!=!!r&&(i!=null?Br(t,!!r,i,!0):Br(t,!!r,r?[]:"",!1));return;case"textarea":se=Y=null;for(T in r)if(u=r[T],r.hasOwnProperty(T)&&u!=null&&!o.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Ht(t,i,T,null,o,u)}for(v in o)if(u=o[v],f=r[v],o.hasOwnProperty(v)&&(u!=null||f!=null))switch(v){case"value":u!==f&&(Ot=!0),Y=u;break;case"defaultValue":u!==f&&(Ot=!0),se=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Ht(t,i,v,u,o,f)}c_(t,Y,se);return;case"option":for(var Be in r)if(Y=r[Be],r.hasOwnProperty(Be)&&Y!=null&&!o.hasOwnProperty(Be))switch(Be){case"selected":t.selected=!1;break;default:Ht(t,i,Be,null,o,Y)}for(P in o)if(Y=o[P],se=r[P],o.hasOwnProperty(P)&&Y!==se&&(Y!=null||se!=null))switch(P){case"selected":Y!==se&&(Ot=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol";break;default:Ht(t,i,P,Y,o,se)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Qe in r)Y=r[Qe],r.hasOwnProperty(Qe)&&Y!=null&&!o.hasOwnProperty(Qe)&&Ht(t,i,Qe,null,o,Y);for(ee in o)if(Y=o[ee],se=r[ee],o.hasOwnProperty(ee)&&Y!==se&&(Y!=null||se!=null))switch(ee){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(s(137,i));break;default:Ht(t,i,ee,Y,o,se)}return;default:if(md(i)){for(var _t in r)Y=r[_t],r.hasOwnProperty(_t)&&Y!==void 0&&!o.hasOwnProperty(_t)&&hp(t,i,_t,void 0,o,Y);for(oe in o)Y=o[oe],se=r[oe],!o.hasOwnProperty(oe)||Y===se||Y===void 0&&se===void 0||hp(t,i,oe,Y,o,se);return}}for(var J in r)Y=r[J],r.hasOwnProperty(J)&&Y!=null&&!o.hasOwnProperty(J)&&Ht(t,i,J,null,o,Y);for(_e in o)Y=o[_e],se=r[_e],!o.hasOwnProperty(_e)||Y===se||Y==null&&se==null||Ht(t,i,_e,Y,o,se)}function vy(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function I1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,i=0,r=performance.getEntriesByType("resource"),o=0;o<r.length;o++){var u=r[o],f=u.transferSize,v=u.initiatorType,T=u.duration;if(f&&T&&vy(v)){for(v=0,T=u.responseEnd,o+=1;o<r.length;o++){var P=r[o],ee=P.startTime;if(ee>T)break;var oe=P.transferSize,_e=P.initiatorType;oe&&vy(_e)&&(P=P.responseEnd,v+=oe*(P<T?1:(T-ee)/(P-ee)))}if(--o,i+=8*(f+v)/(u.duration/1e3),t++,10<t)break}}if(0<t)return i/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var pp=null,mp=null;function Wl(t){return t.nodeType===9?t:t.ownerDocument}function yy(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function xy(t,i){if(t===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&i==="foreignObject"?0:t}function Sy(t,i,r,o){return r=Wl(r).createElement(t),r[et]=o,r[je]=i,Dn(r,t,i),ht(r),r}function gp(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var _p=null;function P1(){var t=window.event;return t&&t.type==="popstate"?t===_p?!1:(_p=t,!0):(_p=null,!1)}var vp=typeof setTimeout=="function"?setTimeout:void 0,z1=typeof clearTimeout=="function"?clearTimeout:void 0,by=typeof Promise=="function"?Promise:void 0,Ey=typeof requestAnimationFrame=="function"?requestAnimationFrame:vp,B1=typeof queueMicrotask=="function"?queueMicrotask:typeof by<"u"?function(t){return by.resolve(null).then(t).catch(F1)}:vp;function F1(t){setTimeout(function(){throw t})}function bs(t){return t==="head"}function My(t,i){var r=i,o=0;do{var u=r.nextSibling;if(t.removeChild(r),u&&u.nodeType===8)if(r=u.data,r==="/$"||r==="/&"){if(o===0){t.removeChild(u),Eo(i);return}o--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")o++;else if(r==="html")Ap(t.ownerDocument.documentElement);else if(r==="head"){r=t.ownerDocument.head,Ap(r);for(var f=r.firstChild;f;){var v=f.nextSibling,T=f.nodeName;f[Je]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&f.rel.toLowerCase()==="stylesheet"||r.removeChild(f),f=v}}else r==="body"&&Ap(t.ownerDocument.body);r=u}while(r);Eo(i)}function Ty(t,i){var r=t;t=0;do{var o=r.nextSibling;if(r.nodeType===1?i?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(i?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),o&&o.nodeType===8)if(r=o.data,r==="/$"){if(t===0)break;t--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||t++;r=o}while(r)}function Ay(t,i,r){if(i=CSS.escape(i)!==i?"r-"+btoa(i).replace(/=/g,""):i,t.style.viewTransitionName=i,r!=null&&(t.style.viewTransitionClass=r),r=getComputedStyle(t),r.display==="inline"){if(i=t.getClientRects(),i.length===1)var o=1;else for(var u=o=0;u<i.length;u++){var f=i[u];0<f.width&&0<f.height&&o++}o===1&&(t=t.style,t.display=i.length===1?"inline-block":"block",t.marginTop="-"+r.paddingTop,t.marginBottom="-"+r.paddingBottom)}}function wy(t,i){t=t.style,i=i.style;var r=i!=null?i.hasOwnProperty("viewTransitionName")?i.viewTransitionName:i.hasOwnProperty("view-transition-name")?i["view-transition-name"]:null:null;t.viewTransitionName=r==null||typeof r=="boolean"?"":(""+r).trim(),r=i!=null?i.hasOwnProperty("viewTransitionClass")?i.viewTransitionClass:i.hasOwnProperty("view-transition-class")?i["view-transition-class"]:null:null,t.viewTransitionClass=r==null||typeof r=="boolean"?"":(""+r).trim(),t.display==="inline-block"&&(i==null?t.display=t.margin="":(r=i.display,t.display=r==null||typeof r=="boolean"?"":r,r=i.margin,r!=null?t.margin=r:(r=i.hasOwnProperty("marginTop")?i.marginTop:i["margin-top"],t.marginTop=r==null||typeof r=="boolean"?"":r,i=i.hasOwnProperty("marginBottom")?i.marginBottom:i["margin-bottom"],t.marginBottom=i==null||typeof i=="boolean"?"":i)))}function H1(t,i,r){return r=r.ownerDocument.defaultView,{rect:t,abs:i.position==="absolute"||i.position==="fixed",clip:i.clipPath!=="none"||i.overflow!=="visible"||i.filter!=="none"||i.mask!=="none"||i.mask!=="none"||i.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=r.innerHeight&&t.left<=r.innerWidth}}function yp(t){var i=t.getBoundingClientRect(),r=getComputedStyle(t);return H1(i,r,t)}function k1(t){return t.documentElement.clientHeight}function V1(t){this.addEventListener("load",t),this.addEventListener("error",t)}function G1(t,i,r,o,u,f,v,T,P){var ee=i.nodeType===9?i:i.ownerDocument;try{var oe=ee.startViewTransition({update:function(){var Y=ee.defaultView,se=Y.navigation&&Y.navigation.transition,Be=ee.fonts.status;o();var Qe=[];if(Be==="loaded"&&(k1(ee),ee.fonts.status==="loading"&&Qe.push(ee.fonts.ready)),Be=Qe.length,t!==null)for(var _t=t.suspenseyImages,J=0,V=0;V<_t.length;V++){var te=_t[V];if(!te.complete){var pe=te.getBoundingClientRect();if(0<pe.bottom&&0<pe.right&&pe.top<Y.innerHeight&&pe.left<Y.innerWidth){if(J+=Yy(te),J>Wu){Qe.length=Be;break}te=new Promise(V1.bind(te)),Qe.push(te)}}}if(0<Qe.length)return Y=Promise.race([Promise.all(Qe),new Promise(function(We){return setTimeout(We,500)})]).then(u,u),(se?Promise.allSettled([se.finished,Y]):Y).then(f,f);if(u(),se)return se.finished.then(f,f);f()},types:r});ee.__reactViewTransition=oe;var _e=[];return oe.ready.then(function(){for(var Y=ee.documentElement.getAnimations({subtree:!0}),se=0;se<Y.length;se++){var Be=Y[se],Qe=Be.effect,_t=Qe.pseudoElement;if(_t!=null&&_t.startsWith("::view-transition")){_e.push(Be),Be=Qe.getKeyframes();for(var J=_t=void 0,V=!0,te=0;te<Be.length;te++){var pe=Be[te],We=pe.width;if(_t===void 0)_t=We;else if(_t!==We){V=!1;break}if(We=pe.height,J===void 0)J=We;else if(J!==We){V=!1;break}delete pe.width,delete pe.height,pe.transform==="none"&&delete pe.transform}V&&_t!==void 0&&J!==void 0&&(Qe.setKeyframes(Be),V=getComputedStyle(Qe.target,Qe.pseudoElement),V.width!==_t||V.height!==J)&&(V=Be[0],V.width=_t,V.height=J,V=Be[Be.length-1],V.width=_t,V.height=J,Qe.setKeyframes(Be))}}v()},function(Y){ee.__reactViewTransition===oe&&(ee.__reactViewTransition=null);try{if(typeof Y=="object"&&Y!==null)switch(Y.name){case"InvalidStateError":(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null)}Y!==null&&P(Y)}finally{o(),u(),v()}}),oe.finished.finally(function(){for(var Y=0;Y<_e.length;Y++)_e[Y].cancel();ee.__reactViewTransition===oe&&(ee.__reactViewTransition=null),T()}),oe}catch{return o(),u(),v(),null}}function mr(t,i){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+i+")"}mr.prototype.animate=function(t,i){return i=typeof i=="number"?{duration:i}:z({},i),i.pseudoElement=this._selector,this._scope.animate(t,i)},mr.prototype.getAnimations=function(){for(var t=this._scope,i=this._selector,r=t.getAnimations({subtree:!0}),o=[],u=0;u<r.length;u++){var f=r[u].effect;f!==null&&f.target===t&&f.pseudoElement===i&&o.push(r[u])}return o},mr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Cy(t){return{name:t,group:new mr("group",t),imagePair:new mr("image-pair",t),old:new mr("old",t),new:new mr("new",t)}}function di(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}di.prototype.addEventListener=function(t,i,r){var o=null,u=null;if(!(r!=null&&typeof r!="boolean"&&(o=r.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Ny(f,t,i,r)===-1){var v=this,T=i;r!=null&&typeof r!="boolean"&&r.once===!0&&(T=function(P){v.removeEventListener(t,i,r),typeof i=="function"?i.call(this,P):i.handleEvent(P)}),o!==null&&(u=v.removeEventListener.bind(v,t,i,r),o.addEventListener("abort",u,{once:!0}),u=o.removeEventListener.bind(o,"abort",u)),o=_o(r),f.push({type:t,listener:i,optionsOrUseCapture:r,attachedListener:T,cleanup:u}),_(this._fragmentFiber.child,!1,j1,t,T,o)}this._eventListeners=f}};function j1(t,i,r,o){return S(t).addEventListener(i,r,o),!1}di.prototype.removeEventListener=function(t,i,r){var o=this._eventListeners;if(o!==null&&(i=Ny(o,t,i,r),i!==-1)){var u=o[i];r=u.attachedListener;var f=u.cleanup;u=_o(u.optionsOrUseCapture),_(this._fragmentFiber.child,!1,X1,t,r,u),o.splice(i,1),f!==null&&f()}};function X1(t,i,r,o){return S(t).removeEventListener(i,r,o),!1}function _o(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Ry(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Ny(t,i,r,o){if(t.length===0)return-1;o=Ry(o);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===i&&f.listener===r&&Ry(f.optionsOrUseCapture)===o)return u}return-1}di.prototype.dispatchEvent=function(t){var i=y(this._fragmentFiber);if(i===null)return!0;i=S(i);var r=this._eventListeners;if(r!==null&&0<r.length||!t.bubbles){var o=i.nodeType===9?i.createComment(""):document.createTextNode("");if(r)for(var u=0;u<r.length;u++){var f=r[u];o.addEventListener(f.type,f.attachedListener,_o(f.optionsOrUseCapture))}if(i.appendChild(o),t=o.dispatchEvent(t),r)for(u=0;u<r.length;u++)f=r[u],o.removeEventListener(f.type,f.attachedListener,_o(f.optionsOrUseCapture));return i.removeChild(o),t}return i.dispatchEvent(t)},di.prototype.focus=function(t){_(this._fragmentFiber.child,!0,Dy,t,void 0,void 0)};function Dy(t,i){return t.tag===6?!1:(t=S(t),iT(t,i))}di.prototype.focusLast=function(t){var i=[];_(this._fragmentFiber.child,!0,xp,i,void 0,void 0);for(var r=i.length-1;0<=r&&!Dy(i[r],t);r--);};function xp(t,i){return i.push(t),!1}di.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=S(t),t=Wl(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,q1,t,void 0,void 0))};function q1(t,i){return t.tag===6?!1:(t=S(t),t===i||t.contains(i)?(i.blur(),!0):!1)}di.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,W1,t,void 0,void 0)};function W1(t,i){return t.tag===6||(t=S(t),i.observe(t)),!1}di.prototype.unobserveUsing=function(t){var i=this._observers;if(i!==null&&i.has(t)){i.delete(t),_(this._fragmentFiber.child,!1,Y1,t,void 0,void 0);for(var r=i=0;r<Gi.length;r++){var o=Gi[r];o.fragmentInstance===this&&o.observer===t?t.unobserve(o.instance):Gi[i++]=o}Gi.length=i}};function Y1(t,i){return t.tag===6||(t=S(t),i.unobserve(t)),!1}var Gi=[],Sp=!1;function Z1(t,i,r){Gi.push({fragmentInstance:t,observer:i,instance:r}),Sp||(Sp=!0,aT(function(){Sp=!1;var o=Gi;Gi=[];for(var u=0;u<o.length;u++){var f=o[u];f.observer.unobserve(f.instance)}}))}di.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,K1,t,void 0,void 0),t};function K1(t,i){if(t.tag===6){t=t.stateNode;var r=t.ownerDocument.createRange();r.selectNodeContents(t),i.push.apply(i,r.getClientRects())}else t=S(t),i.push.apply(i,t.getClientRects());return!1}di.prototype.getRootNode=function(t){var i=y(this._fragmentFiber);return i===null?this:S(i).getRootNode(t)},di.prototype.compareDocumentPosition=function(t){var i=y(this._fragmentFiber);if(i===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var r=[];_(this._fragmentFiber.child,!1,xp,r,void 0,void 0);var o=S(i);if(r.length===0){if(r=o,b(this._fragmentFiber)){e:{for(i=this._fragmentFiber.return;i!==null;){if(i.tag===4){i=i.stateNode.containerInfo;break e}if(i.tag===3||i.tag===5||i.tag===27)break;i=i.return}i=null}i!=null&&(r=i)}i=this._fragmentFiber;var u=o=r.compareDocumentPosition(t);return r===t?u=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(r=A(i)[1],r===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=S(r).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}i=S(r[0]),u=S(r[r.length-1]);var f=b(this._fragmentFiber)?i.parentElement:o;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=f.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=i.compareDocumentPosition(t),T=u.compareDocumentPosition(t),P=v&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=o&&f&&v&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,i=o&&i===t||f&&u===t||P||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&i===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,i&Node.DOCUMENT_POSITION_DISCONNECTED||i&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Q1(i,this._fragmentFiber,r[0],r[r.length-1],t)?i:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Q1(t,i,r,o,u){var f=mn(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(r=!!f)e:{for(;f!==null;){if(f.tag===7&&(f===i||f.alternate===i)){r=!0;break e}f=f.return}r=!1}return r}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;e:{for(f=i,i=y(i);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==i&&f.alternate!==i)){f=!0;break e}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((i=!!f)&&!(i=f===r)&&(i=G(r,f,Z),i===null?i=!1:(_(i,!0,O,f,r),f=x,x=null,i=f!==null)),i):t&Node.DOCUMENT_POSITION_FOLLOWING?((i=!!f)&&!(i=f===o)&&(i=G(o,f,Z),i===null?i=!1:(_(i,!0,U,f,o),f=x,I=x=null,i=f!==null)),i):!1}function Uy(t,i){var r=t.ownerDocument.createRange();r.selectNodeContents(t),t=r.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,i?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}di.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var i=[];_(this._fragmentFiber.child,!1,xp,i,void 0,void 0);var r=t!==!1;if(i.length===0){var o=A(this._fragmentFiber);if(o=r?o[1]||o[0]||y(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){t=S(o),Uy(t,r);return}if(o=S(o),o.nodeType!==9){if(o.nodeType===11){r="host"in o?o.host:null,r!==null&&r.scrollIntoView(t);return}o.scrollIntoView(t)}}for(o=r?i.length-1:0;o!==(r?-1:i.length);){var u=i[o];u.tag===6?(u=S(u),Uy(u,r)):S(u).scrollIntoView(t),o+=r?-1:1}};function J1(t,i){return t=S(t),Ly(t,i),!1}function Ly(t,i){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(i)}function Oy(t,i){var r=i._eventListeners;if(r!==null)for(var o=0;o<r.length;o++){var u=r[o];t.addEventListener(u.type,u.attachedListener,_o(u.optionsOrUseCapture))}t.nodeType!==3&&(r=i._observers,r!==null&&r.forEach(function(f){for(var v=0,T=0;T<Gi.length;T++){var P=Gi[T];(P.fragmentInstance!==i||P.observer!==f||P.instance!==t)&&(Gi[v++]=P)}Gi.length=v,f.observe(t)}),Ly(t,i))}function $1(t,i){var r=i._eventListeners;if(r!==null)for(var o=0;o<r.length;o++){var u=r[o];t.removeEventListener(u.type,u.attachedListener,_o(u.optionsOrUseCapture))}t.nodeType!==3&&(r=i._observers,r!==null&&r.forEach(function(f){typeof f.rootMargin=="string"?Z1(i,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(i))}function bp(t){var i=t.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var r=i;switch(i=i.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":bp(r),Rt(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}t.removeChild(r)}}function eT(t,i,r,o){for(;t.nodeType===1;){var u=r;if(t.nodeName.toLowerCase()!==i.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[Je])switch(i){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(i==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Ai(t.nextSibling),t===null)break}return null}function tT(t,i,r){if(i==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!r||(t=Ai(t.nextSibling),t===null))return null;return t}function Iy(t,i){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=Ai(t.nextSibling),t===null))return null;return t}function Ep(t){return t.data==="$?"||t.data==="$~"}function Mp(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function nT(t,i){var r=t.ownerDocument;if(t.data==="$~")t._reactRetry=i;else if(t.data!=="$?"||r.readyState!=="loading")i();else{var o=function(){i(),r.removeEventListener("DOMContentLoaded",o)};r.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function Ai(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return t}var Tp=null;function Py(t){t=t.nextSibling;for(var i=0;t;){if(t.nodeType===8){var r=t.data;if(r==="/$"||r==="/&"){if(i===0)return Ai(t.nextSibling);i--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||i++}t=t.nextSibling}return null}function zy(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var r=t.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(i===0)return t;i--}else r!=="/$"&&r!=="/&"||i++}t=t.previousSibling}return null}function iT(t,i){function r(){o=!0}if(t.ownerDocument.activeElement===t)return!0;var o=!1;try{t.ownerDocument.addEventListener("focus",r,!0),(t.focus||HTMLElement.prototype.focus).call(t,i)}finally{t.ownerDocument.removeEventListener("focus",r,!0)}return o}function aT(t){Ey(function(){Ey(function(i){return t(i)})})}function By(t,i,r){switch(i=Wl(r),t){case"html":if(t=i.documentElement,!t)throw Error(s(452));return t;case"head":if(t=i.head,!t)throw Error(s(453));return t;case"body":if(t=i.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Fy(t,i,r){for(var o in r){var u=r[o];r.hasOwnProperty(o)&&u!=null&&Ht(t,i,o,null,L1,u)}r.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===na&&(t.onclick=null),Rt(t)}function Ap(t){for(var i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Rt(t)}var wi=new Map,Hy=new Set;function Yl(t){if(typeof t.getRootNode=="function"){var i=t.getRootNode();if(i.nodeType===9||i.nodeType===11)return i}return t.nodeType===9?t:t.ownerDocument}var La=Ue.d;Ue.d={f:sT,r:rT,D:oT,C:lT,L:cT,m:uT,X:dT,S:fT,M:hT};function sT(){var t=La.f(),i=Bu();return t||i}function rT(t){var i=ii(t);i!==null&&i.tag===5&&i.type==="form"?Vv(i):La.r(t)}var vo=typeof document>"u"?null:document;function ky(t,i,r){var o=vo;if(o&&typeof i=="string"&&i){var u=yi(i);u='link[rel="'+t+'"][href="'+u+'"]',typeof r=="string"&&(u+='[crossorigin="'+r+'"]'),Hy.has(u)||(Hy.add(u),t={rel:t,crossOrigin:r,href:i},o.querySelector(u)===null&&(i=o.createElement("link"),Dn(i,"link",t),ht(i),o.head.appendChild(i)))}}function oT(t){La.D(t),ky("dns-prefetch",t,null)}function lT(t,i){La.C(t,i),ky("preconnect",t,i)}function cT(t,i,r){La.L(t,i,r);var o=vo;if(o&&t&&i){var u='link[rel="preload"][as="'+yi(i)+'"]';i==="image"&&r&&r.imageSrcSet?(u+='[imagesrcset="'+yi(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(u+='[imagesizes="'+yi(r.imageSizes)+'"]')):u+='[href="'+yi(t)+'"]';var f=u;switch(i){case"style":f=yo(t);break;case"script":f=xo(t)}if(!(wi.has(f)||(t=z({rel:"preload",href:i==="image"&&r&&r.imageSrcSet?void 0:t,as:i},r),wi.set(f,t),o.querySelector(u)!==null||i==="style"&&o.querySelector(Zl(f))||i==="script"&&o.querySelector(Kl(f))))){var v=o.createElement("link");Dn(v,"link",t),i==="style"&&(v[Zn]=!0,v.onload=v.onerror=function(){ai(v)}),ht(v),o.head.appendChild(v)}}}function uT(t,i){La.m(t,i);var r=vo;if(r&&t){var o=i&&typeof i.as=="string"?i.as:"script",u='link[rel="modulepreload"][as="'+yi(o)+'"][href="'+yi(t)+'"]',f=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=xo(t)}if(!wi.has(f)&&(t=z({rel:"modulepreload",href:t},i),wi.set(f,t),r.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(Kl(f)))return}o=r.createElement("link"),Dn(o,"link",t),ht(o),r.head.appendChild(o)}}}function fT(t,i,r){La.S(t,i,r);var o=vo;if(o&&t){var u=vi(o).hoistableStyles,f=yo(t);i=i||"default";var v=u.get(f);if(!v){var T={loading:0,preload:null};if(v=o.querySelector(Zl(f)))T.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":i},r),(r=wi.get(f))&&wp(t,r);var P=v=o.createElement("link");ht(P),Dn(P,"link",t),P._p=new Promise(function(ee,oe){P.onload=ee,P.onerror=oe}),P.addEventListener("load",function(){T.loading|=1}),P.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Xu(v,i,o)}v={type:"stylesheet",instance:v,count:1,state:T},u.set(f,v)}}}function dT(t,i){La.X(t,i);var r=vo;if(r&&t){var o=vi(r).hoistableScripts,u=xo(t),f=o.get(u);f||(f=r.querySelector(Kl(u)),f||(t=z({src:t,async:!0},i),(i=wi.get(u))&&Cp(t,i),f=r.createElement("script"),ht(f),Dn(f,"link",t),r.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function hT(t,i){La.M(t,i);var r=vo;if(r&&t){var o=vi(r).hoistableScripts,u=xo(t),f=o.get(u);f||(f=r.querySelector(Kl(u)),f||(t=z({src:t,async:!0,type:"module"},i),(i=wi.get(u))&&Cp(t,i),f=r.createElement("script"),ht(f),Dn(f,"link",t),r.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function Vy(t,i,r,o){var u=(u=L.current)?Yl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(r=yo(r.href),i=vi(u).hoistableStyles,o=i.get(r),o||(o={type:"style",instance:null,count:0,state:null},i.set(r,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){t=yo(r.href);var f=vi(u).hoistableStyles,v=f.get(t);if(v||(u=u.ownerDocument||u,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,v),(f=u.querySelector(Zl(t)))?f._p||(v.instance=f,v.state.loading=5):(f=wi.get(t),f||(f={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},wi.set(t,f)),pT(u,t,f,v.state))),i&&o===null)throw Error(s(528,""));return v}if(i&&o!==null)throw Error(s(529,""));return null;case"script":return i=r.async,r=r.src,typeof r=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(r=xo(r),i=vi(u).hoistableScripts,o=i.get(r),o||(o={type:"script",instance:null,count:0,state:null},i.set(r,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function yo(t){return'href="'+yi(t)+'"'}function Zl(t){return'link[rel="stylesheet"]['+t+"]"}function Gy(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function pT(t,i,r,o){if(i=t.querySelector('link[rel="preload"][as="style"]['+i+"]")){if(i[Zn]!==!0){o.loading=1;return}}else i=t.createElement("link"),i[Zn]=!0,i.onload=i.onerror=ai.bind(null,i),Dn(i,"link",r),ht(i),t.head.appendChild(i);o.preload=i,i.addEventListener("load",function(){return o.loading|=1}),i.addEventListener("error",function(){return o.loading|=2})}function xo(t){return'[src="'+yi(t)+'"]'}function Kl(t){return"script[async]"+t}function jy(t,i,r){if(i.count++,i.instance===null)switch(i.type){case"style":var o=t.querySelector('style[data-href~="'+yi(r.href)+'"]');if(o)return i.instance=o,ht(o),o;var u=z({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),ht(o),Dn(o,"style",u),Xu(o,r.precedence,t),i.instance=o;case"stylesheet":u=yo(r.href);var f=t.querySelector(Zl(u));if(f)return i.state.loading|=4,i.instance=f,ht(f),f;o=Gy(r),(u=wi.get(u))&&wp(o,u),f=(t.ownerDocument||t).createElement("link"),ht(f);var v=f;return v._p=new Promise(function(T,P){v.onload=T,v.onerror=P}),Dn(f,"link",o),i.state.loading|=4,Xu(f,r.precedence,t),i.instance=f;case"script":return f=xo(r.src),(u=t.querySelector(Kl(f)))?(i.instance=u,ht(u),u):(o=r,(u=wi.get(f))&&(o=z({},r),Cp(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),ht(u),Dn(u,"link",o),t.head.appendChild(u),i.instance=u);case"void":return null;default:throw Error(s(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(o=i.instance,i.state.loading|=4,Xu(o,r.precedence,t));return i.instance}function Xu(t,i,r){for(var o=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,f=u,v=0;v<o.length;v++){var T=o[v];if(T.dataset.precedence===i)f=T;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(i=r.nodeType===9?r.head:r,i.insertBefore(t,i.firstChild))}function wp(t,i){t.crossOrigin==null&&(t.crossOrigin=i.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=i.referrerPolicy),t.title==null&&(t.title=i.title)}function Cp(t,i){t.crossOrigin==null&&(t.crossOrigin=i.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=i.referrerPolicy),t.integrity==null&&(t.integrity=i.integrity)}var qu=null;function Xy(t,i,r){if(qu===null){var o=new Map,u=qu=new Map;u.set(r,o)}else u=qu,o=u.get(r),o||(o=new Map,u.set(r,o));if(o.has(t))return o;for(o.set(t,null),r=r.getElementsByTagName(t),u=0;u<r.length;u++){var f=r[u];if(!(f[Je]||f[et]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(i)||"";v=t+v;var T=o.get(v);T?T.push(f):o.set(v,[f])}}return o}function Rp(t,i,r){t=t.ownerDocument||t,t.head.insertBefore(r,i==="title"?t.querySelector("head > title"):null)}function mT(t,i,r){if(r===1||i.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return t=i.disabled,typeof i.precedence=="string"&&t==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function qy(t,i){return t==="img"&&i.src!=null&&i.src!==""&&i.onLoad==null&&i.loading!=="lazy"}function Wy(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Yy(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Zy(t,i){typeof i.decode=="function"&&(t.imgCount++,i.complete||(t.imgBytes+=Yy(i),t.suspenseyImages.push(i)),t=vT.bind(t),i.decode().then(t,t))}function gT(t,i,r,o){if(r.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var u=yo(o.href),f=i.querySelector(Zl(u));if(f){i=f._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(t.count++,t=Ql.bind(t),i.then(t,t)),r.state.loading|=4,r.instance=f,ht(f);return}f=i.ownerDocument||i,o=Gy(o),(u=wi.get(u))&&wp(o,u),f=f.createElement("link"),ht(f);var v=f;v._p=new Promise(function(T,P){v.onload=T,v.onerror=P}),Dn(f,"link",o),r.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(r,i),(i=r.state.preload)&&(r.state.loading&3)===0&&(t.count++,r=Ql.bind(t),i.addEventListener("load",r),i.addEventListener("error",r))}}var Wu=0;function _T(t,i){return t.stylesheets&&t.count===0&&Zu(t,t.stylesheets),0<t.count||0<t.imgCount?function(r){var o=setTimeout(function(){if(t.stylesheets&&Zu(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+i);0<t.imgBytes&&Wu===0&&(Wu=62500*I1());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Zu(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Wu?50:800)+i);return t.unsuspend=r,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function Ky(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Zu(t,t.stylesheets);else if(t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}}}function Ql(){this.count--,Ky(this)}function vT(){this.imgCount--,Ky(this)}var Yu=null;function Zu(t,i){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Yu=new Map,i.forEach(yT,t),Yu=null,Ql.call(t))}function yT(t,i){if(!(i.state.loading&4)){var r=Yu.get(t);if(r)var o=r.get(null);else{r=new Map,Yu.set(t,r);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var v=u[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(r.set(v.dataset.precedence,v),o=v)}o&&r.set(null,o)}u=i.instance,v=u.getAttribute("data-precedence"),f=r.get(v)||o,f===o&&r.set(null,u),r.set(v,u),this.count++,o=Ql.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),i.state.loading|=4}}var So={$$typeof:de,Provider:null,Consumer:null,_currentValue:xt,_currentValue2:xt,_threadCount:0};function xT(t,i,r,o,u,f,v,T,P){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ae(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ae(0),this.hiddenUpdates=Ae(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.transitionTypes=null,this.incompleteTransitions=new Map}function Qy(t,i,r,o,u,f,v,T,P,ee,oe,_e){return t=new xT(t,i,r,v,P,ee,oe,_e,T),i=1,f===!0&&(i|=24),f=Kn(3,null,null,i),t.current=f,f.stateNode=t,i=jd(),i.refCount++,t.pooledCache=i,i.refCount++,f.memoizedState={element:o,isDehydrated:r,cache:i},Yd(f),t}function Jy(t){return t?(t=qr,t):qr}function $y(t,i,r,o,u,f){u=Jy(u),o.context===null?o.context=u:o.pendingContext=u,o=us(i),o.payload={element:r},f=f===void 0?null:f,f!==null&&(o.callback=f),r=fs(t,o,i),r!==null&&(ei(r,t,i),Cl(r,t,i))}function ex(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var r=t.retryLane;t.retryLane=r!==0&&r<i?r:i}}function Np(t,i){ex(t,i),(t=t.alternate)&&ex(t,i)}function tx(t){if(t.tag===13||t.tag===31){var i=Js(t,67108864);i!==null&&ei(i,t,67108864),Np(t,67108864)}}function nx(t){if(t.tag===13||t.tag===31){var i=fi();i=Ee(i);var r=Js(t,i);r!==null&&ei(r,t,i),Np(t,i)}}var bo=!0;function ST(t,i,r,o){var u=we.T;we.T=null;var f=Ue.p;try{Ue.p=2,Dp(t,i,r,o)}finally{Ue.p=f,we.T=u}}function bT(t,i,r,o){var u=we.T;we.T=null;var f=Ue.p;try{Ue.p=8,Dp(t,i,r,o)}finally{Ue.p=f,we.T=u}}function Dp(t,i,r,o){if(bo){var u=Up(o);if(u===null)dp(t,i,o,Ku,r),ax(t,o);else if(MT(u,t,i,r,o))o.stopPropagation();else if(ax(t,o),i&4&&-1<ET.indexOf(t)){for(;u!==null;){var f=ii(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=_i(f.pendingLanes);if(v!==0){var T=f;for(T.pendingLanes|=2,T.entangledLanes|=2;v;){var P=1<<31-pn(v);T.entanglements[1]|=P,v&=~P}da(f),(It&6)===0&&(Iu=F()+500,jl(0))}}break;case 31:case 13:T=Js(f,2),T!==null&&ei(T,f,2),Bu(),Np(f,2)}if(f=Up(o),f===null&&dp(t,i,o,Ku,r),f===u)break;u=f}u!==null&&o.stopPropagation()}else dp(t,i,o,null,r)}}function Up(t){return t=_d(t),Lp(t)}var Ku=null;function Lp(t){if(Ku=null,t=mn(t),t!==null){var i=c(t);if(i===null)t=null;else{var r=i.tag;if(r===13){if(t=d(i),t!==null)return t;t=null}else if(r===31){if(t=h(i),t!==null)return t;t=null}else if(r===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null)}}return Ku=t,null}function ix(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ne()){case le:return 2;case xe:return 8;case Oe:case Fe:return 32;case ot:return 268435456;default:return 32}default:return 32}}var Op=!1,Es=null,Ms=null,Ts=null,Jl=new Map,$l=new Map,As=[],ET="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ax(t,i){switch(t){case"focusin":case"focusout":Es=null;break;case"dragenter":case"dragleave":Ms=null;break;case"mouseover":case"mouseout":Ts=null;break;case"pointerover":case"pointerout":Jl.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":$l.delete(i.pointerId)}}function ec(t,i,r,o,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:i,domEventName:r,eventSystemFlags:o,nativeEvent:f,targetContainers:[u]},i!==null&&(i=ii(i),i!==null&&tx(i)),t):(t.eventSystemFlags|=o,i=t.targetContainers,u!==null&&i.indexOf(u)===-1&&i.push(u),t)}function MT(t,i,r,o,u){switch(i){case"focusin":return Es=ec(Es,t,i,r,o,u),!0;case"dragenter":return Ms=ec(Ms,t,i,r,o,u),!0;case"mouseover":return Ts=ec(Ts,t,i,r,o,u),!0;case"pointerover":var f=u.pointerId;return Jl.set(f,ec(Jl.get(f)||null,t,i,r,o,u)),!0;case"gotpointercapture":return f=u.pointerId,$l.set(f,ec($l.get(f)||null,t,i,r,o,u)),!0}return!1}function sx(t){var i=mn(t.target);if(i!==null){var r=c(i);if(r!==null){if(i=r.tag,i===13){if(i=d(r),i!==null){t.blockedOn=i,qe(t.priority,function(){nx(r)});return}}else if(i===31){if(i=h(r),i!==null){t.blockedOn=i,qe(t.priority,function(){nx(r)});return}}else if(i===3&&r.stateNode.current.memoizedState.isDehydrated){t.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Qu(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var r=Up(t.nativeEvent);if(r===null){r=t.nativeEvent;var o=new r.constructor(r.type,r);gd=o,r.target.dispatchEvent(o),gd=null}else return i=ii(r),i!==null&&tx(i),t.blockedOn=r,!1;i.shift()}return!0}function rx(t,i,r){Qu(t)&&r.delete(i)}function TT(){Op=!1,Es!==null&&Qu(Es)&&(Es=null),Ms!==null&&Qu(Ms)&&(Ms=null),Ts!==null&&Qu(Ts)&&(Ts=null),Jl.forEach(rx),$l.forEach(rx)}function Ju(t,i){t.blockedOn===i&&(t.blockedOn=null,Op||(Op=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,TT)))}var $u=null;function ox(t){$u!==t&&($u=t,a.unstable_scheduleCallback(a.unstable_NormalPriority,function(){$u===t&&($u=null);for(var i=0;i<t.length;i+=3){var r=t[i],o=t[i+1],u=t[i+2];if(typeof o!="function"){if(Lp(o||r)===null)continue;break}var f=ii(r);f!==null&&(t.splice(i,3),i-=3,mh(f,{pending:!0,data:u,method:r.method,action:o},o,u))}}))}function Eo(t){function i(P){return Ju(P,t)}Es!==null&&Ju(Es,t),Ms!==null&&Ju(Ms,t),Ts!==null&&Ju(Ts,t),Jl.forEach(i),$l.forEach(i);for(var r=0;r<As.length;r++){var o=As[r];o.blockedOn===t&&(o.blockedOn=null)}for(;0<As.length&&(r=As[0],r.blockedOn===null);)sx(r),r.blockedOn===null&&As.shift();if(r=(t.ownerDocument||t).$$reactFormReplay,r!=null)for(o=0;o<r.length;o+=3){var u=r[o],f=r[o+1],v=u[je]||null;if(typeof f=="function")v||ox(r);else if(v){var T=null;if(f&&f.hasAttribute("formAction")){if(u=f,v=f[je]||null)T=v.formAction;else if(Lp(u)!==null)continue}else T=v.action;typeof T=="function"?r[o+1]=T:(r.splice(o,3),o-=3),ox(r)}}}function lx(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return u=v})},focusReset:"manual",scroll:"manual"})}function i(){u!==null&&(u(),u=null),o||setTimeout(r,20)}function r(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(r,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),u!==null&&(u(),u=null)}}}function Ip(t){this._internalRoot=t}ef.prototype.render=Ip.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(s(409));var r=i.current,o=fi();$y(r,o,t,i,null,null)},ef.prototype.unmount=Ip.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;$y(t.current,2,null,t,null,null),Bu(),i[St]=null}};function ef(t){this._internalRoot=t}ef.prototype.unstable_scheduleHydration=function(t){if(t){var i=Ye();t={blockedOn:null,target:t,priority:i};for(var r=0;r<As.length&&i!==0&&i<As[r].priority;r++);As.splice(r,0,t),r===0&&sx(t)}};var cx=e.version;if(cx!=="19.3.1")throw Error(s(527,cx,"19.3.1"));Ue.findDOMNode=function(t){var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(i),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var AT={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:we,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tf=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tf.isDisabled&&tf.supportsFiber)try{Et=tf.inject(AT),qt=tf}catch{}}return nc.createRoot=function(t,i){if(!l(t))throw Error(s(299));var r=!1,o="",u=Jv,f=$v,v=e0;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(o=i.identifierPrefix),i.onUncaughtError!==void 0&&(u=i.onUncaughtError),i.onCaughtError!==void 0&&(f=i.onCaughtError),i.onRecoverableError!==void 0&&(v=i.onRecoverableError)),i=Qy(t,1,!1,null,null,r,o,null,u,f,v,lx),t[St]=i.current,fp(t),new Ip(i)},nc.hydrateRoot=function(t,i,r){if(!l(t))throw Error(s(299));var o=!1,u="",f=Jv,v=$v,T=e0,P=null;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onUncaughtError!==void 0&&(f=r.onUncaughtError),r.onCaughtError!==void 0&&(v=r.onCaughtError),r.onRecoverableError!==void 0&&(T=r.onRecoverableError),r.formState!==void 0&&(P=r.formState)),i=Qy(t,1,!0,i,r??null,o,u,P,f,v,T,lx),i.context=Jy(null),r=i.current,o=fi(),o=Ee(o),u=us(o),u.callback=null,fs(r,u,o),r=o,i.current.lanes=r,M(i,r),da(i),t[St]=i.current,fp(t),new ef(i)},nc.version="19.3.1",nc}var yx;function zT(){if(yx)return Bp.exports;yx=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(e){console.error(e)}}return a(),Bp.exports=PT(),Bp.exports}var BT=zT();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FT=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),pb=(...a)=>a.filter((e,n,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var HT={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kT=Ce.forwardRef(({color:a="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:s,className:l="",children:c,iconNode:d,...h},p)=>Ce.createElement("svg",{ref:p,...HT,width:e,height:e,stroke:a,strokeWidth:s?Number(n)*24/Number(e):n,className:pb("lucide",l),...h},[...d.map(([m,g])=>Ce.createElement(m,g)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sn=(a,e)=>{const n=Ce.forwardRef(({className:s,...l},c)=>Ce.createElement(kT,{ref:c,iconNode:e,className:pb(`lucide-${FT(a)}`,s),...l}));return n.displayName=`${a}`,n};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VT=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],GT=Sn("ArrowUp",VT);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jT=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],mb=Sn("BookOpen",jT);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XT=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],gb=Sn("Check",XT);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qT=[["path",{d:"M12 13v8",key:"1l5pq0"}],["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"m8 17 4-4 4 4",key:"1quai1"}]],WT=Sn("CloudUpload",qT);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YT=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Rm=Sn("Compass",YT);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZT=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],KT=Sn("Copy",ZT);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QT=[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]],JT=Sn("List",QT);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $T=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],eA=Sn("MapPin",$T);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tA=[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]],nA=Sn("Maximize2",tA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iA=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]],Rg=Sn("MessageCircle",iA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aA=[["path",{d:"M5 12h14",key:"1ays0h"}]],sA=Sn("Minus",aA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rA=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Ng=Sn("Plus",rA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oA=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],lA=Sn("Search",oA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cA=[["path",{d:"M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5",key:"1uzm8b"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],ed=Sn("SquareCheckBig",cA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uA=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],fA=Sn("Square",uA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dA=[["path",{d:"M7 10v12",key:"1qc93n"}],["path",{d:"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",key:"emmmcr"}]],hA=Sn("ThumbsUp",dA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pA=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],mA=Sn("Trash2",pA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gA=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],xx=Sn("User",gA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _A=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],td=Sn("X",_A),vA=[{id:"map",label:"Map",icon:Rm},{id:"ask",label:"Ask",icon:Rg},{id:"quiz",label:"Quiz",icon:ed},{id:"library",label:"Library",icon:mb}];function yA({activeTab:a,onSelectTab:e,user:n,onOpenAuth:s}){const l=((n==null?void 0:n.displayName)||(n==null?void 0:n.email)||"S").charAt(0).toUpperCase();return E.jsxs("aside",{"aria-label":"Primary Navigation",className:"anim-rail-in fixed bottom-0 inset-x-0 z-30 h-[68px] bg-[#fffdf8] border-t border-[#e4ddcf] flex items-center justify-around px-2 min-[820px]:static min-[820px]:h-full min-[820px]:w-[76px] min-[820px]:flex-col min-[820px]:justify-between min-[820px]:border-t-0 min-[820px]:border-r min-[820px]:py-5 min-[820px]:px-2 shrink-0",children:[E.jsx("div",{className:"hidden min-[820px]:flex flex-col items-center gap-1",children:E.jsx("div",{"aria-hidden":"true",className:"w-10 h-10 rounded-full bg-[#201d18] text-[#fffdf8] flex items-center justify-center font-heading italic text-[20px] shadow-warm",children:"s"})}),E.jsxs("nav",{role:"tablist","aria-label":"StudyBuddy views",className:"flex items-center justify-around w-full min-[820px]:flex-col min-[820px]:gap-2",children:[vA.map(c=>{const d=c.icon,h=a===c.id;return E.jsxs("button",{type:"button",role:"tab","aria-selected":h,"aria-label":c.label,onClick:()=>e(c.id),style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:`min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-[16px] flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-all duration-300 cursor-pointer ${h?"bg-[#f6e3d9] text-[#c4552b]":"text-[#5c564b] hover:bg-[#efeae0] hover:text-[#201d18]"}`,children:[E.jsx(d,{className:"w-[19px] h-[19px]",strokeWidth:h?2.2:1.8}),E.jsx("span",{children:c.label})]},c.id)}),E.jsx("button",{type:"button",onClick:s,"aria-label":n?`Account: ${n.email||n.displayName}`:"Sign in or register",className:"min-[820px]:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full cursor-pointer",children:n!=null&&n.photoURL?E.jsx("img",{src:n.photoURL,alt:"",referrerPolicy:"no-referrer",className:"w-8 h-8 rounded-full object-cover border border-[#e4ddcf]"}):E.jsx("span",{className:`w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-semibold ${n?"bg-[#201d18] text-[#fffdf8]":"bg-[#efeae0] text-[#5c564b] border border-[#e4ddcf]"}`,children:n?l:E.jsx(xx,{className:"w-4 h-4"})})})]}),E.jsx("div",{className:"hidden min-[820px]:flex flex-col items-center",children:E.jsx("button",{type:"button",onClick:s,"aria-label":n?`Account: ${n.email||n.displayName}`:"Sign in or register",title:n?`${n.displayName||n.email} (click to manage)`:"Sign in / Register",className:"min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-105 cursor-pointer",children:n!=null&&n.photoURL?E.jsx("img",{src:n.photoURL,alt:"",referrerPolicy:"no-referrer",className:"w-10 h-10 rounded-full object-cover border border-[#e4ddcf] shadow-warm"}):E.jsx("span",{className:`w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-semibold border transition-colors ${n?"bg-[#201d18] text-[#fffdf8] border-[#201d18]":"bg-[#efeae0] text-[#5c564b] border-[#e4ddcf] hover:border-[#c4552b]"}`,children:n?l:E.jsx(xx,{className:"w-4 h-4"})})})})]})}const Sx={map:{title:"Knowledge Map",subtitle:"Explore connected concepts from your uploaded study notes"},ask:{title:"Study Tutor",subtitle:"RAG-powered answers grounded in your notes with inline citations"},quiz:{title:"Practice Quiz",subtitle:"Targeted 5-question checks prioritizing your weakest topics"},library:{title:"Notes Library",subtitle:"Upload PDFs, Markdown, or text files and track study progress"}};function xA({activeTab:a,searchQuery:e,onSearchChange:n,onOpenUpload:s}){const l=Ce.useRef(null),c=Sx[a]||Sx.map;return Ce.useEffect(()=>{const d=h=>{var p;(h.metaKey||h.ctrlKey)&&h.key.toLowerCase()==="k"&&(h.preventDefault(),(p=l.current)==null||p.focus())};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[]),E.jsxs("header",{className:"anim-rise shrink-0 bg-[#fffdf8] border-b border-[#e4ddcf] px-4 py-3 min-[820px]:px-7 min-[820px]:py-3.5 flex items-center justify-between gap-4",style:{"--stagger":"60ms"},children:[E.jsxs("div",{className:"anim-title min-w-0",children:[E.jsx("h1",{className:"font-heading text-[21px] min-[820px]:text-[24px] font-semibold tracking-tight text-[#201d18] leading-tight truncate",children:c.title}),E.jsx("p",{className:"text-[12.5px] text-[#5c564b] truncate hidden sm:block",children:c.subtitle})]},a),E.jsxs("div",{className:"flex items-center gap-2.5 shrink-0",children:[E.jsxs("div",{className:"hidden min-[820px]:flex items-center gap-2 bg-[#efeae0] border border-[#e4ddcf] rounded-full px-3.5 min-h-[44px] w-[260px] lg:w-[300px] focus-within:border-[#c4552b] focus-within:bg-[#fffdf8] transition-colors",children:[E.jsx(lA,{className:"w-4 h-4 text-[#8d8577] shrink-0","aria-hidden":"true"}),E.jsx("input",{ref:l,type:"search",value:e,onChange:d=>n(d.target.value),placeholder:"Search concepts or notes...","aria-label":"Search concepts or notes",className:"w-full bg-transparent text-[13.5px] text-[#201d18] placeholder-[#8d8577] focus:outline-none"}),e?E.jsx("button",{type:"button",onClick:()=>n(""),"aria-label":"Clear search",className:"text-[#8d8577] hover:text-[#201d18] p-1 cursor-pointer",children:E.jsx(td,{className:"w-3.5 h-3.5"})}):E.jsx("kbd",{className:"text-[11px] font-medium text-[#8d8577] bg-[#fffdf8] border border-[#e4ddcf] rounded-full px-2 py-0.5 shrink-0",children:"⌘K"})]}),E.jsxs("button",{type:"button",onClick:s,style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:"min-h-[44px] px-4 py-2 rounded-full bg-[#c4552b] text-[#fffdf8] text-[13.5px] font-medium flex items-center gap-1.5 shadow-warm hover:bg-[#b14821] active:scale-[0.98] transition-all duration-300 cursor-pointer",children:[E.jsx(Ng,{className:"w-4 h-4","aria-hidden":"true"}),E.jsx("span",{children:"Upload notes"})]})]})]})}function SA({activeTab:a,onSelectTab:e,searchQuery:n,onSearchChange:s,onOpenUpload:l,user:c,onOpenAuth:d,children:h}){return E.jsxs("div",{className:"h-screen w-screen overflow-hidden bg-[#f6f3ec] text-[#201d18] flex flex-col min-[820px]:flex-row",children:[E.jsx(yA,{activeTab:a,onSelectTab:e,user:c,onOpenAuth:d}),E.jsxs("div",{className:"flex-1 min-w-0 flex flex-col pb-[68px] min-[820px]:pb-0 overflow-hidden",children:[E.jsx(xA,{activeTab:a,searchQuery:n,onSearchChange:s,onOpenUpload:l}),E.jsx("main",{className:"flex-1 min-h-0 relative flex flex-col overflow-hidden",children:h})]})]})}function bA({isOpen:a,user:e,authEnabled:n,onClose:s,onGoogleSignIn:l,onEmailAuth:c,onSignOut:d}){const[h,p]=Ce.useState("login"),[m,g]=Ce.useState(""),[_,y]=Ce.useState(""),[b,A]=Ce.useState(""),[C,S]=Ce.useState(!1),[x,I]=Ce.useState("");if(Ce.useEffect(()=>{if(!a)return;I("");const Z=G=>{G.key==="Escape"&&s()};return window.addEventListener("keydown",Z),()=>window.removeEventListener("keydown",Z)},[a,s]),!a)return null;const O=async Z=>{Z.preventDefault(),I(""),S(!0);try{await c({mode:h,name:m.trim(),email:_.trim(),password:b}),s()}catch(G){I(G.message||"Authentication failed.")}finally{S(!1)}},U=async()=>{I(""),S(!0);try{await l(),s()}catch(Z){I(Z.message||"Google sign-in failed.")}finally{S(!1)}};return E.jsx("div",{role:"dialog","aria-modal":"true","aria-labelledby":"authModalHeading",onClick:Z=>{Z.target===Z.currentTarget&&s()},className:"anim-backdrop fixed inset-0 z-50 bg-[#201d18]/25 backdrop-blur-md flex items-center justify-center p-4",children:E.jsxs("div",{className:"anim-modal w-full max-w-[390px] bg-[#fffdf8] border border-[#e4ddcf] rounded-[28px] shadow-warm-lg p-6",children:[E.jsxs("div",{className:"flex items-start justify-between gap-3 mb-4",children:[E.jsxs("div",{children:[E.jsx("h2",{id:"authModalHeading",className:"font-heading text-[22px] font-semibold text-[#201d18]",children:e?"Your account":"Welcome to StudyBuddy"}),E.jsx("p",{className:"text-[13px] text-[#5c564b] mt-0.5",children:e?"Your notes and quizzes sync privately to Firebase.":"Sign in to sync your 3D map, notes, and quiz mastery."})]}),E.jsx("button",{type:"button",onClick:s,"aria-label":"Close sign in dialog",className:"min-h-[44px] min-w-[44px] -mt-2 -mr-2 rounded-full flex items-center justify-center text-[#5c564b] hover:bg-[#efeae0] hover:text-[#201d18] transition-colors cursor-pointer",children:E.jsx(td,{className:"w-4 h-4"})})]}),e?E.jsxs("div",{className:"space-y-4",children:[E.jsxs("div",{className:"rounded-[16px] bg-[#efeae0] p-4 flex items-center gap-3",children:[e.photoURL?E.jsx("img",{src:e.photoURL,alt:"",referrerPolicy:"no-referrer",className:"w-11 h-11 rounded-full object-cover border border-[#e4ddcf]"}):E.jsx("span",{className:"w-11 h-11 rounded-full bg-[#201d18] text-[#fffdf8] flex items-center justify-center font-semibold",children:(e.displayName||e.email||"S").charAt(0).toUpperCase()}),E.jsxs("div",{className:"min-w-0",children:[E.jsx("div",{className:"text-[14px] font-semibold text-[#201d18] truncate",children:e.displayName||"Learner"}),E.jsx("div",{className:"text-[12.5px] text-[#5c564b] truncate",children:e.email})]})]}),E.jsx("button",{type:"button",onClick:async()=>{await d(),s()},className:"w-full min-h-[44px] rounded-full bg-[#201d18] text-[#fffdf8] text-[13.5px] font-medium hover:bg-[#353028] transition-colors cursor-pointer",children:"Sign out"})]}):n?E.jsxs("div",{className:"space-y-4",children:[E.jsxs("div",{role:"tablist",className:"grid grid-cols-2 p-1 rounded-full bg-[#efeae0] border border-[#e4ddcf]",children:[E.jsx("button",{type:"button",role:"tab","aria-selected":h==="login",onClick:()=>{p("login"),I("")},className:`min-h-[38px] rounded-full text-[13px] font-medium transition-colors cursor-pointer ${h==="login"?"bg-[#fffdf8] text-[#201d18] shadow-warm":"text-[#5c564b] hover:text-[#201d18]"}`,children:"Sign in"}),E.jsx("button",{type:"button",role:"tab","aria-selected":h==="register",onClick:()=>{p("register"),I("")},className:`min-h-[38px] rounded-full text-[13px] font-medium transition-colors cursor-pointer ${h==="register"?"bg-[#fffdf8] text-[#201d18] shadow-warm":"text-[#5c564b] hover:text-[#201d18]"}`,children:"Register"})]}),E.jsxs("button",{type:"button",disabled:C,onClick:U,className:"w-full min-h-[44px] px-4 rounded-full bg-[#fffdf8] border border-[#e4ddcf] hover:border-[#c4552b] text-[13.5px] font-medium text-[#201d18] flex items-center justify-center gap-2.5 shadow-warm transition-colors cursor-pointer disabled:opacity-60",children:[E.jsxs("svg",{viewBox:"0 0 24 24",width:"18",height:"18","aria-hidden":"true",children:[E.jsx("path",{fill:"#EA4335",d:"M12 10.2v3.9h5.4c-.2 1.3-1.5 3.8-5.4 3.8-3.3 0-5.9-2.7-5.9-6s2.7-6 5.9-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z"}),E.jsx("path",{fill:"#34A853",d:"M3.6 7.4l3.2 2.3C7.7 7.6 9.7 6 12 6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 8.3 2.5 5.1 4.6 3.6 7.4z"}),E.jsx("path",{fill:"#FBBC05",d:"M12 21.5c2.5 0 4.7-.8 6.3-2.3l-2.9-2.4c-.8.6-1.9 1-3.4 1-3.8 0-5.1-2.5-5.4-3.8l-3.2 2.5c1.5 3 4.7 5 8.6 5z"}),E.jsx("path",{fill:"#4285F4",d:"M21.1 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.4c-.3 1.4-1.1 2.5-2.1 3.1l2.9 2.4c1.7-1.6 2.9-4.1 2.9-7.8z"})]}),E.jsx("span",{children:"Continue with Google"})]}),E.jsxs("div",{className:"flex items-center gap-3 text-[12px] text-[#8d8577]",children:[E.jsx("span",{className:"h-px flex-1 bg-[#e4ddcf]"}),E.jsx("span",{children:"or use email"}),E.jsx("span",{className:"h-px flex-1 bg-[#e4ddcf]"})]}),E.jsxs("form",{onSubmit:O,className:"space-y-3",children:[h==="register"&&E.jsxs("label",{className:"block space-y-1",children:[E.jsx("span",{className:"text-[12.5px] font-medium text-[#5c564b]",children:"Name"}),E.jsx("input",{type:"text",value:m,onChange:Z=>g(Z.target.value),placeholder:"Alex Rivera",className:"w-full min-h-[44px] px-3.5 rounded-[14px] bg-[#efeae0] border border-[#e4ddcf] text-[14px] text-[#201d18] focus:bg-[#fffdf8] focus:border-[#c4552b] focus:outline-none"})]}),E.jsxs("label",{className:"block space-y-1",children:[E.jsx("span",{className:"text-[12.5px] font-medium text-[#5c564b]",children:"Email"}),E.jsx("input",{type:"email",required:!0,value:_,onChange:Z=>y(Z.target.value),placeholder:"you@example.com",className:"w-full min-h-[44px] px-3.5 rounded-[14px] bg-[#efeae0] border border-[#e4ddcf] text-[14px] text-[#201d18] focus:bg-[#fffdf8] focus:border-[#c4552b] focus:outline-none"})]}),E.jsxs("label",{className:"block space-y-1",children:[E.jsx("span",{className:"text-[12.5px] font-medium text-[#5c564b]",children:"Password"}),E.jsx("input",{type:"password",required:!0,minLength:6,value:b,onChange:Z=>A(Z.target.value),placeholder:"At least 6 characters",className:"w-full min-h-[44px] px-3.5 rounded-[14px] bg-[#efeae0] border border-[#e4ddcf] text-[14px] text-[#201d18] focus:bg-[#fffdf8] focus:border-[#c4552b] focus:outline-none"})]}),x&&E.jsx("div",{role:"alert",className:"rounded-[12px] bg-[#f6e3d9] border border-[#c4552b]/40 px-3 py-2 text-[12.5px] text-[#c4552b]",children:x}),E.jsx("button",{type:"submit",disabled:C,className:"w-full min-h-[44px] rounded-full bg-[#201d18] text-[#fffdf8] text-[13.5px] font-medium hover:bg-[#353028] transition-colors cursor-pointer disabled:opacity-60",children:C?"Please wait...":h==="register"?"Create account":"Sign in"})]}),E.jsx("button",{type:"button",onClick:s,className:"w-full min-h-[44px] rounded-full text-[13px] font-medium text-[#5c564b] hover:bg-[#efeae0] hover:text-[#201d18] transition-colors cursor-pointer",children:"Not now"})]}):E.jsxs("div",{className:"space-y-4",children:[E.jsx("p",{className:"text-[13.5px] text-[#5c564b]",children:"Firebase Authentication is disabled in this local environment."}),E.jsx("button",{type:"button",onClick:s,className:"w-full min-h-[44px] rounded-full bg-[#201d18] text-[#fffdf8] text-[13.5px] font-medium cursor-pointer",children:"Continue locally"})]})]})})}function EA({number:a,citation:e,onOpenSource:n}){return E.jsx("button",{type:"button",onClick:()=>n==null?void 0:n(e),title:e?`Open ${e.source_file} (p.${e.page??1}) in Library`:`Source ${a}`,"aria-label":`Open source ${a} in Library`,className:"inline-flex items-center justify-center w-[22px] h-[22px] mx-0.5 align-baseline rounded-full bg-[#f6e3d9] text-[#c4552b] text-[11px] font-semibold hover:bg-[#c4552b] hover:text-[#fffdf8] transition-colors cursor-pointer",children:a})}function MA(a,e,n){const s=(a||"").replace(/\r\n/g,`
`).split(`
`);return s.map((l,c)=>{const d=[],h=/(\*\*[^*]+\*\*|`[^`]+`|\[\d+\])/g;let p=0,m;for(;(m=h.exec(l))!==null;){m.index>p&&d.push(l.slice(p,m.index));const g=m[0];if(g.startsWith("**")&&g.endsWith("**"))d.push(E.jsx("strong",{className:"font-semibold text-[#201d18]",children:g.slice(2,-2)},`${c}-${m.index}`));else if(g.startsWith("`")&&g.endsWith("`"))d.push(E.jsx("code",{className:"px-1.5 py-0.5 rounded bg-[#efeae0] text-[#201d18] text-[13.5px] font-mono",children:g.slice(1,-1)},`${c}-${m.index}`));else if(/^\[\d+\]$/.test(g)){const _=Number(g.slice(1,-1)),y=e==null?void 0:e[_-1];y?d.push(E.jsx(EA,{number:_,citation:y,onOpenSource:n},`${c}-${m.index}`)):d.push(g)}p=h.lastIndex}return p<l.length&&d.push(l.slice(p)),E.jsxs(Cg.Fragment,{children:[d,c<s.length-1&&E.jsx("br",{})]},c)})}function TA({answer:a,citations:e=[],isPending:n=!1,isStreaming:s=!1,onOpenSource:l,onShowOnMap:c,onQuizCluster:d,onCopySuccess:h}){const[p,m]=Ce.useState(!1),[g,_]=Ce.useState(!1),y=e[0],b=async()=>{try{await navigator.clipboard.writeText(a||""),m(!0),h==null||h("Answer copied"),setTimeout(()=>m(!1),1500)}catch{}};return E.jsxs("div",{className:"group flex items-start gap-3.5 anim-rise",children:[E.jsx("div",{"aria-hidden":"true",className:"w-7 h-7 mt-1 rounded-full bg-[#201d18] text-[#fffdf8] flex items-center justify-center font-heading italic text-[14px] shrink-0",children:"s"}),E.jsxs("div",{className:"flex-1 min-w-0",children:[n?E.jsxs("div",{"aria-label":"Thinking",className:"flex items-center gap-1.5 py-2.5",children:[E.jsx("span",{className:"anim-dot w-2 h-2 rounded-full bg-[#c4552b]"}),E.jsx("span",{className:"anim-dot w-2 h-2 rounded-full bg-[#c4552b]",style:{animationDelay:"140ms"}}),E.jsx("span",{className:"anim-dot w-2 h-2 rounded-full bg-[#c4552b]",style:{animationDelay:"280ms"}})]}):E.jsxs("div",{className:"text-[15.5px] leading-[1.72] text-[#201d18] break-words",children:[MA(a,e,l),s&&E.jsx("span",{"aria-hidden":"true",className:"anim-caret inline-block w-[2px] h-[18px] bg-[#c4552b] align-middle ml-1"})]}),!n&&e.length>0&&E.jsx("div",{className:"flex flex-wrap items-center gap-1.5 mt-3",children:e.map((A,C)=>E.jsxs("button",{type:"button",onClick:()=>l==null?void 0:l(A),className:"min-h-[34px] pl-1.5 pr-3 py-1 rounded-full bg-[#fffdf8] border border-[#e4ddcf] hover:border-[#c4552b] text-[12px] text-[#5c564b] hover:text-[#201d18] flex items-center gap-1.5 transition-colors cursor-pointer",children:[E.jsx("span",{className:"w-5 h-5 rounded-full bg-[#f6e3d9] text-[#c4552b] text-[11px] font-semibold flex items-center justify-center",children:C+1}),E.jsx("span",{className:"truncate max-w-[180px] font-medium",children:A.source_file})]},A.chunk_id||C))}),!n&&!s&&a&&E.jsxs("div",{className:"mt-2.5 flex flex-wrap items-center justify-between gap-2",children:[E.jsxs("div",{className:"flex items-center gap-1 opacity-100 min-[820px]:opacity-0 min-[820px]:group-hover:opacity-100 min-[820px]:group-focus-within:opacity-100 transition-opacity duration-200",children:[E.jsxs("button",{type:"button",onClick:b,"aria-label":"Copy answer",title:"Copy",className:"min-h-[36px] min-w-[36px] px-2.5 rounded-full text-[12px] text-[#5c564b] hover:bg-[#efeae0] hover:text-[#201d18] flex items-center gap-1 transition-colors cursor-pointer",children:[p?E.jsx(gb,{className:"w-3.5 h-3.5 text-[#4f7a62]"}):E.jsx(KT,{className:"w-3.5 h-3.5"}),E.jsx("span",{children:p?"Copied":"Copy"})]}),E.jsx("button",{type:"button",onClick:()=>_(A=>!A),"aria-label":"Helpful answer","aria-pressed":g,title:"Thumbs up",className:`min-h-[36px] min-w-[36px] px-2.5 rounded-full text-[12px] flex items-center gap-1 transition-colors cursor-pointer ${g?"bg-[#e4efe8] text-[#4f7a62]":"text-[#5c564b] hover:bg-[#efeae0] hover:text-[#201d18]"}`,children:E.jsx(hA,{className:"w-3.5 h-3.5"})}),y&&E.jsxs("button",{type:"button",onClick:()=>c==null?void 0:c(y),"aria-label":"Show source on map",title:"Show on map",className:"min-h-[36px] px-2.5 rounded-full text-[12px] text-[#5c564b] hover:bg-[#efeae0] hover:text-[#201d18] flex items-center gap-1 transition-colors cursor-pointer",children:[E.jsx(eA,{className:"w-3.5 h-3.5"}),E.jsx("span",{children:"Show on map"})]})]}),y&&E.jsxs("div",{className:"flex items-center gap-1.5 flex-wrap",children:[E.jsx("button",{type:"button",onClick:()=>c==null?void 0:c(y),className:"min-h-[34px] px-3 py-1 rounded-full bg-[#efeae0] hover:bg-[#e4ddcf] text-[12px] font-medium text-[#201d18] transition-colors cursor-pointer",children:"Show me on the map"}),E.jsx("button",{type:"button",onClick:()=>d==null?void 0:d(y.topic_cluster),className:"min-h-[34px] px-3 py-1 rounded-full bg-[#f6e3d9] hover:bg-[#efd3c4] text-[12px] font-medium text-[#c4552b] transition-colors cursor-pointer",children:"Quiz me on this"})]})]})]})]})}function AA({value:a,onChange:e,onSend:n,onStop:s,onAttach:l,isStreaming:c,disabled:d}){const h=Ce.useRef(null),p=()=>{const b=h.current;b&&(b.style.height="auto",b.style.height=`${Math.min(160,b.scrollHeight)}px`)},m=b=>{e(b.target.value),p()},g=b=>{b.key==="Enter"&&!b.shiftKey&&(b.preventDefault(),!c&&a.trim()&&!d&&(n(),h.current&&(h.current.style.height="auto")))},_=b=>{if(b.preventDefault(),c){s();return}!a.trim()||d||(n(),h.current&&(h.current.style.height="auto"))},y=a.trim().length>0&&!d;return E.jsxs("form",{onSubmit:_,className:"bg-[#fffdf8] border border-[#e4ddcf] rounded-[28px] shadow-warm-lg p-2 flex items-end gap-2 focus-within:border-[#c4552b] transition-colors",children:[E.jsx("button",{type:"button",onClick:l,"aria-label":"Attach or upload study notes",title:"Upload notes",className:"min-h-[44px] min-w-[44px] rounded-full bg-[#efeae0] text-[#201d18] hover:bg-[#e4ddcf] flex items-center justify-center transition-colors shrink-0 cursor-pointer",children:E.jsx(Ng,{className:"w-4 h-4"})}),E.jsx("textarea",{ref:h,rows:1,value:a,onChange:m,onKeyDown:g,placeholder:"Ask a question about your notes...","aria-label":"Ask a question",className:"flex-1 min-w-0 max-h-[160px] resize-none bg-transparent py-2.5 px-1 text-[14.5px] text-[#201d18] placeholder-[#8d8577] focus:outline-none leading-relaxed"}),E.jsx("button",{type:"submit",disabled:!c&&!y,"aria-label":c?"Stop streaming answer":"Send message",title:c?"Stop":"Send",style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:`min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center transition-all duration-250 shrink-0 ${c?"bg-[#c4552b] text-[#fffdf8] cursor-pointer":y?"bg-[#201d18] text-[#fffdf8] hover:bg-[#353028] cursor-pointer":"bg-[#efeae0] text-[#8d8577] cursor-not-allowed"}`,children:c?E.jsx(fA,{className:"w-3.5 h-3.5 fill-current"}):E.jsx(GT,{className:"w-4 h-4"})})]})}function $o({icon:a,title:e,description:n,ctaLabel:s,onCta:l,secondaryLabel:c,onSecondary:d}){return E.jsxs("div",{className:"anim-rise bg-[#fffdf8] border border-[#e4ddcf] rounded-[22px] p-7 max-w-md w-full text-center shadow-warm",children:[a&&E.jsx("div",{className:"w-11 h-11 mx-auto mb-3.5 rounded-full bg-[#f6e3d9] text-[#c4552b] flex items-center justify-center",children:a}),E.jsx("h2",{className:"font-heading text-[21px] font-semibold text-[#201d18] leading-snug mb-2",children:e}),E.jsx("p",{className:"text-[14px] text-[#5c564b] leading-relaxed mb-5",children:n}),E.jsxs("div",{className:"flex items-center justify-center gap-2.5 flex-wrap",children:[s&&l&&E.jsx("button",{type:"button",onClick:l,className:"min-h-[44px] px-5 py-2.5 rounded-full bg-[#201d18] text-[#fffdf8] text-[13.5px] font-medium hover:bg-[#342f28] transition-colors cursor-pointer",children:s}),c&&d&&E.jsx("button",{type:"button",onClick:d,className:"min-h-[44px] px-4 py-2.5 rounded-full bg-[#efeae0] text-[#201d18] text-[13.5px] font-medium hover:bg-[#e4ddcf] transition-colors cursor-pointer",children:c})]})]})}function wA({text:a}){return E.jsx("div",{className:"flex justify-end anim-rise",children:E.jsx("div",{className:"max-w-[78%] rounded-[22px] bg-[#efeae0] text-[#201d18] px-5 py-3.5 text-[14.5px] leading-relaxed whitespace-pre-wrap break-words",children:a})})}function mi({className:a="",count:e=1}){return e>1?E.jsx("div",{className:"space-y-3","aria-busy":"true","aria-label":"Loading",children:Array.from({length:e}).map((n,s)=>E.jsx("div",{className:`animate-pulse rounded-[16px] bg-[#efeae0] ${a}`},s))}):E.jsx("div",{"aria-busy":"true","aria-label":"Loading",className:`animate-pulse rounded-[16px] bg-[#efeae0] ${a}`})}function CA({value:a,onChange:e}){const n=[3,5,8];return E.jsxs("div",{className:"flex flex-col items-center gap-1.5 mt-2.5",children:[E.jsxs("div",{className:"flex items-center gap-2.5 flex-wrap justify-center",children:[E.jsx("div",{role:"radiogroup","aria-label":"Source retrieval depth",className:"inline-flex items-center p-1 rounded-full bg-[#efeae0] border border-[#e4ddcf]",children:n.map(s=>{const l=a===s;return E.jsxs("button",{type:"button",role:"radio","aria-checked":l,onClick:()=>e(s),className:`min-h-[34px] px-3 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${l?"bg-[#fffdf8] text-[#201d18] shadow-warm":"text-[#5c564b] hover:text-[#201d18]"}`,children:["Top ",s]},s)})}),E.jsx("span",{className:"text-[12px] font-medium text-[#5c564b] px-2.5 py-1 rounded-full bg-[#fffdf8] border border-[#e4ddcf]",children:"Tutor mode"})]}),E.jsx("p",{className:"text-[11.5px] text-[#8d8577]",children:"StudyBuddy answers from your notes and cites each source."})]})}function RA({hasDocuments:a,onSelectPrompt:e}){const n=a?[{label:"Core Summary",question:"Summarize the key concepts from my uploaded notes."},{label:"Deep Dive",question:"Explain the most complex concept in my notes step-by-step."},{label:"Active Recall",question:"Give me 3 short practice questions based on my notes."},{label:"Revision Sheet",question:"Create a quick bulleted revision sheet of definitions and terms."}]:[{label:"Intuition",question:"Explain gradient descent using a simple everyday analogy."},{label:"Compare & Contrast",question:"Compare mitosis and meiosis in key stages and outcomes."},{label:"Concept Breakdown",question:"How do transformers use self-attention to process sequences?"},{label:"Study Plan",question:"Build a 5-day active recall plan for mastering a dense textbook chapter."}];return E.jsxs("div",{className:"my-auto py-8 px-2 max-w-[680px] mx-auto w-full text-center",children:[E.jsxs("h2",{className:"anim-rise font-heading text-[28px] min-[820px]:text-[34px] font-semibold tracking-tight text-[#201d18] mb-6",children:["What are we ",E.jsx("span",{className:"text-[#c4552b] italic",children:"studying"})," today?"]}),E.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 text-left",children:n.map((s,l)=>E.jsxs("button",{type:"button",onClick:()=>e(s.question),style:{"--stagger":`${(l+1)*60}ms`,transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:"anim-rise bg-[#fffdf8] border border-[#e4ddcf] rounded-[16px] p-4 shadow-warm hover:border-[#c4552b] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer min-h-[44px]",children:[E.jsx("div",{className:"text-[13px] font-semibold text-[#201d18] mb-1",children:s.label}),E.jsx("div",{className:"text-[13px] text-[#5c564b] leading-snug",children:s.question})]},s.label))})]})}function NA({messages:a=[],loading:e,error:n,onRetry:s,hasDocuments:l,inputValue:c,onInputChange:d,topK:h,onTopKChange:p,isSending:m,isStreaming:g,onSend:_,onStopStreaming:y,onOpenUpload:b,onOpenSource:A,onShowOnMap:C,onQuizCluster:S,onCopySuccess:x}){const I=Ce.useRef(null);return Ce.useEffect(()=>{var O;(O=I.current)==null||O.scrollIntoView({behavior:"smooth",block:"end"})},[a,m,g]),e?E.jsx("div",{className:"h-full max-w-[780px] mx-auto px-4 py-8",children:E.jsx(mi,{count:3,className:"h-24"})}):n?E.jsx("div",{className:"h-full flex items-center justify-center p-6",children:E.jsx($o,{icon:E.jsx(Rg,{className:"w-5 h-5"}),title:"Could not load chat history",description:n,ctaLabel:"Retry",onCta:s})}):E.jsxs("div",{className:"h-full flex flex-col max-w-[800px] mx-auto px-4 pt-4 pb-3",children:[E.jsxs("div",{className:"flex-1 min-h-0 overflow-y-auto space-y-6 pr-1 pb-4",children:[a.length===0?E.jsx(RA,{hasDocuments:l,onSelectPrompt:O=>_(O)}):a.map(O=>E.jsxs("div",{className:"space-y-4",children:[E.jsx(wA,{text:O.question}),E.jsx(TA,{answer:O.displayedAnswer??O.answer,citations:O.citations,isPending:O.isPending,isStreaming:O.isStreaming,onOpenSource:A,onShowOnMap:C,onQuizCluster:S,onCopySuccess:x})]},O.id)),E.jsx("div",{ref:I})]}),E.jsxs("div",{className:"shrink-0 pt-2",children:[E.jsx(AA,{value:c,onChange:d,onSend:()=>_(c),onStop:y,onAttach:b,isStreaming:g,disabled:m}),E.jsx(CA,{value:h,onChange:p})]})]})}const bx={clusterPalette:["#4f7a62","#c4552b","#c99a2e","#5b6fb0","#a0527a","#7c6548","#3d7480","#b8674b"]};function jo(a=0){const e=Math.abs(Number(a)||0)%bx.clusterPalette.length;return bx.clusterPalette[e]}function DA({clusters:a=[],selectedClusterId:e,onSelectCluster:n}){return E.jsxs("div",{className:"anim-rise bg-[#fffdf8] border border-[#e4ddcf] rounded-[22px] p-5 shadow-warm",style:{"--stagger":"60ms"},children:[E.jsxs("div",{className:"flex items-center justify-between mb-4",children:[E.jsx("h2",{className:"font-heading text-[18px] font-semibold text-[#201d18]",children:"Weakest first"}),E.jsxs("span",{className:"text-[12px] text-[#8d8577]",children:[a.length," ",a.length===1?"topic":"topics"]})]}),E.jsx("div",{className:"space-y-2.5",children:a.map((s,l)=>{const c=s.id===e,d=l===0,h=Math.round(s.masteryPct??0),p=jo(s.id);return E.jsxs("button",{type:"button",onClick:()=>n(s),style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:`w-full text-left rounded-[16px] border p-3.5 transition-all duration-250 cursor-pointer min-h-[44px] ${c?"border-[#c4552b] bg-[#f6e3d9]/45":"border-[#e4ddcf] bg-[#fffdf8] hover:border-[#c4552b]/60 hover:bg-[#efeae0]/45"}`,children:[E.jsxs("div",{className:"flex items-center justify-between gap-2 mb-1.5",children:[E.jsxs("span",{className:"flex items-center gap-2 min-w-0",children:[E.jsx("span",{className:"w-2.5 h-2.5 rounded-full shrink-0",style:{backgroundColor:p},"aria-hidden":"true"}),E.jsx("span",{className:"text-[13.5px] font-semibold text-[#201d18] truncate",children:s.label})]}),E.jsxs("span",{className:"text-[12.5px] font-semibold text-[#5c564b] shrink-0",children:[h,"%"]})]}),E.jsx("div",{className:"h-1.5 w-full rounded-full bg-[#efeae0] overflow-hidden",children:E.jsx("div",{className:"anim-bar-x h-full rounded-full",style:{width:`${Math.max(4,h)}%`,backgroundColor:p,"--stagger":`${l*60}ms`}})}),d&&E.jsx("div",{className:"mt-2 text-[11.5px] font-medium text-[#c4552b]",children:"Start here · lowest mastery"})]},s.id)})})]})}const UA={pdf:"bg-[#f6e3d9] text-[#c4552b]",md:"bg-[#e4efe8] text-[#4f7a62]",txt:"bg-[#f8efd8] text-[#9b741b]"};function LA(a){if(!a)return"Not studied yet";const e=new Date(a);return Number.isNaN(e.getTime())?"Not studied yet":`Studied ${e.toLocaleDateString(void 0,{month:"short",day:"numeric"})}`}function OA({doc:a,scorePct:e,isHighlighted:n,onDelete:s}){const l=(a.file_type||"txt").toLowerCase(),c=UA[l]||"bg-[#efeae0] text-[#5c564b]";let d={text:"Unquizzed",cls:"text-[#8d8577] bg-[#efeae0]"};return typeof e=="number"&&(e>=75?d={text:`${Math.round(e)}%`,cls:"text-[#4f7a62] bg-[#e4efe8]"}:e>=45?d={text:`${Math.round(e)}%`,cls:"text-[#9b741b] bg-[#f8efd8]"}:d={text:`${Math.round(e)}%`,cls:"text-[#c4552b] bg-[#f6e3d9]"}),E.jsxs("div",{className:`rounded-[16px] border px-3.5 py-3 flex items-center justify-between gap-3 transition-colors ${n?"border-[#c4552b] bg-[#f6e3d9]/45":"border-[#e4ddcf] bg-[#fffdf8] hover:border-[#d4cbb9]"}`,children:[E.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[E.jsx("span",{className:`px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wide shrink-0 ${c}`,children:l}),E.jsxs("div",{className:"min-w-0",children:[E.jsx("div",{className:"text-[13.5px] font-medium text-[#201d18] truncate",children:a.filename}),E.jsxs("div",{className:"text-[12px] text-[#8d8577]",children:[a.num_chunks," ",a.num_chunks===1?"chunk":"chunks"," ·"," ",LA(a.last_studied_at)]})]})]}),E.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[E.jsx("span",{className:`px-2.5 py-1 rounded-full text-[11.5px] font-medium ${d.cls}`,children:d.text}),E.jsx("button",{type:"button",onClick:()=>s(a.id),"aria-label":`Remove ${a.filename}`,title:"Remove document",className:"min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#8d8577] hover:bg-[#f6e3d9] hover:text-[#c4552b] transition-colors cursor-pointer",children:E.jsx(mA,{className:"w-4 h-4"})})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Dg="170",Xo={ROTATE:0,DOLLY:1,PAN:2},Vo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},IA=0,Ex=1,PA=2,_b=1,zA=2,Fa=3,js=0,ni=1,Ha=2,Hs=0,qo=1,Mx=2,Tx=3,Ax=4,BA=5,Mr=100,FA=101,HA=102,kA=103,VA=104,GA=200,jA=201,XA=202,qA=203,Nm=204,Dm=205,WA=206,YA=207,ZA=208,KA=209,QA=210,JA=211,$A=212,ew=213,tw=214,Um=0,Lm=1,Om=2,el=3,Im=4,Pm=5,zm=6,Bm=7,vb=0,nw=1,iw=2,ks=0,aw=1,sw=2,rw=3,ow=4,lw=5,cw=6,uw=7,yb=300,tl=301,nl=302,Fm=303,Hm=304,nd=306,km=1e3,Ar=1001,Vm=1002,Qi=1003,fw=1004,nf=1005,Yi=1006,Vp=1007,wr=1008,Za=1009,xb=1010,Sb=1011,xc=1012,Ug=1013,Rr=1014,Va=1015,Ac=1016,Lg=1017,Og=1018,il=1020,bb=35902,Eb=1021,Mb=1022,Zi=1023,Tb=1024,Ab=1025,Wo=1026,al=1027,wb=1028,Ig=1029,Cb=1030,Pg=1031,zg=1033,Lf=33776,Of=33777,If=33778,Pf=33779,Gm=35840,jm=35841,Xm=35842,qm=35843,Wm=36196,Ym=37492,Zm=37496,Km=37808,Qm=37809,Jm=37810,$m=37811,eg=37812,tg=37813,ng=37814,ig=37815,ag=37816,sg=37817,rg=37818,og=37819,lg=37820,cg=37821,zf=36492,ug=36494,fg=36495,Rb=36283,dg=36284,hg=36285,pg=36286,dw=3200,hw=3201,Nb=0,pw=1,Ps="",Ri="srgb",cl="srgb-linear",id="linear",Gt="srgb",Mo=7680,wx=519,mw=512,gw=513,_w=514,Db=515,vw=516,yw=517,xw=518,Sw=519,mg=35044,Cx="300 es",Ga=2e3,Gf=2001;class Or{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(n)===-1&&s[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const c=l.indexOf(n);c!==-1&&l.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,e);e.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rx=1234567;const gc=Math.PI/180,Sc=180/Math.PI;function qa(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Pn[a&255]+Pn[a>>8&255]+Pn[a>>16&255]+Pn[a>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[n&63|128]+Pn[n>>8&255]+"-"+Pn[n>>16&255]+Pn[n>>24&255]+Pn[s&255]+Pn[s>>8&255]+Pn[s>>16&255]+Pn[s>>24&255]).toLowerCase()}function Bn(a,e,n){return Math.max(e,Math.min(n,a))}function Bg(a,e){return(a%e+e)%e}function bw(a,e,n,s,l){return s+(a-e)*(l-s)/(n-e)}function Ew(a,e,n){return a!==e?(n-a)/(e-a):0}function _c(a,e,n){return(1-n)*a+n*e}function Mw(a,e,n,s){return _c(a,e,1-Math.exp(-n*s))}function Tw(a,e=1){return e-Math.abs(Bg(a,e*2)-e)}function Aw(a,e,n){return a<=e?0:a>=n?1:(a=(a-e)/(n-e),a*a*(3-2*a))}function ww(a,e,n){return a<=e?0:a>=n?1:(a=(a-e)/(n-e),a*a*a*(a*(a*6-15)+10))}function Cw(a,e){return a+Math.floor(Math.random()*(e-a+1))}function Rw(a,e){return a+Math.random()*(e-a)}function Nw(a){return a*(.5-Math.random())}function Dw(a){a!==void 0&&(Rx=a);let e=Rx+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Uw(a){return a*gc}function Lw(a){return a*Sc}function Ow(a){return(a&a-1)===0&&a!==0}function Iw(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function Pw(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function zw(a,e,n,s,l){const c=Math.cos,d=Math.sin,h=c(n/2),p=d(n/2),m=c((e+s)/2),g=d((e+s)/2),_=c((e-s)/2),y=d((e-s)/2),b=c((s-e)/2),A=d((s-e)/2);switch(l){case"XYX":a.set(h*g,p*_,p*y,h*m);break;case"YZY":a.set(p*y,h*g,p*_,h*m);break;case"ZXZ":a.set(p*_,p*y,h*g,h*m);break;case"XZX":a.set(h*g,p*A,p*b,h*m);break;case"YXY":a.set(p*b,h*g,p*A,h*m);break;case"ZYZ":a.set(p*A,p*b,h*g,h*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Wi(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function kt(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}const Ub={DEG2RAD:gc,RAD2DEG:Sc,generateUUID:qa,clamp:Bn,euclideanModulo:Bg,mapLinear:bw,inverseLerp:Ew,lerp:_c,damp:Mw,pingpong:Tw,smoothstep:Aw,smootherstep:ww,randInt:Cw,randFloat:Rw,randFloatSpread:Nw,seededRandom:Dw,degToRad:Uw,radToDeg:Lw,isPowerOfTwo:Ow,ceilPowerOfTwo:Iw,floorPowerOfTwo:Pw,setQuaternionFromProperEuler:zw,normalize:kt,denormalize:Wi};class ut{constructor(e=0,n=0){ut.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,s=this.y,l=e.elements;return this.x=l[0]*n+l[3]*s+l[6],this.y=l[1]*n+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const s=this.dot(e)/n;return Math.acos(Bn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,s=this.y-e.y;return n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const s=Math.cos(n),l=Math.sin(n),c=this.x-e.x,d=this.y-e.y;return this.x=c*s-d*l+e.x,this.y=c*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vt{constructor(e,n,s,l,c,d,h,p,m){vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,s,l,c,d,h,p,m)}set(e,n,s,l,c,d,h,p,m){const g=this.elements;return g[0]=e,g[1]=l,g[2]=h,g[3]=n,g[4]=c,g[5]=p,g[6]=s,g[7]=d,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,s=e.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],this}extractBasis(e,n,s){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const s=e.elements,l=n.elements,c=this.elements,d=s[0],h=s[3],p=s[6],m=s[1],g=s[4],_=s[7],y=s[2],b=s[5],A=s[8],C=l[0],S=l[3],x=l[6],I=l[1],O=l[4],U=l[7],Z=l[2],G=l[5],z=l[8];return c[0]=d*C+h*I+p*Z,c[3]=d*S+h*O+p*G,c[6]=d*x+h*U+p*z,c[1]=m*C+g*I+_*Z,c[4]=m*S+g*O+_*G,c[7]=m*x+g*U+_*z,c[2]=y*C+b*I+A*Z,c[5]=y*S+b*O+A*G,c[8]=y*x+b*U+A*z,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],m=e[7],g=e[8];return n*d*g-n*h*m-s*c*g+s*h*p+l*c*m-l*d*p}invert(){const e=this.elements,n=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],m=e[7],g=e[8],_=g*d-h*m,y=h*p-g*c,b=m*c-d*p,A=n*_+s*y+l*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/A;return e[0]=_*C,e[1]=(l*m-g*s)*C,e[2]=(h*s-l*d)*C,e[3]=y*C,e[4]=(g*n-l*p)*C,e[5]=(l*c-h*n)*C,e[6]=b*C,e[7]=(s*p-m*n)*C,e[8]=(d*n-s*c)*C,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,s,l,c,d,h){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*d+m*h)+d+e,-l*m,l*p,-l*(-m*d+p*h)+h+n,0,0,1),this}scale(e,n){return this.premultiply(Gp.makeScale(e,n)),this}rotate(e){return this.premultiply(Gp.makeRotation(-e)),this}translate(e,n){return this.premultiply(Gp.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,-s,0,s,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,s=e.elements;for(let l=0;l<9;l++)if(n[l]!==s[l])return!1;return!0}fromArray(e,n=0){for(let s=0;s<9;s++)this.elements[s]=e[s+n];return this}toArray(e=[],n=0){const s=this.elements;return e[n]=s[0],e[n+1]=s[1],e[n+2]=s[2],e[n+3]=s[3],e[n+4]=s[4],e[n+5]=s[5],e[n+6]=s[6],e[n+7]=s[7],e[n+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gp=new vt;function Lb(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function jf(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Bw(){const a=jf("canvas");return a.style.display="block",a}const Nx={};function fc(a){a in Nx||(Nx[a]=!0,console.warn(a))}function Fw(a,e,n){return new Promise(function(s,l){function c(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:l();break;case a.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:s()}}setTimeout(c,n)})}function Hw(a){const e=a.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function kw(a){const e=a.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Lt={enabled:!0,workingColorSpace:cl,spaces:{},convert:function(a,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===Gt&&(a.r=Wa(a.r),a.g=Wa(a.g),a.b=Wa(a.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(a.applyMatrix3(this.spaces[e].toXYZ),a.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Gt&&(a.r=Yo(a.r),a.g=Yo(a.g),a.b=Yo(a.b))),a},fromWorkingColorSpace:function(a,e){return this.convert(a,this.workingColorSpace,e)},toWorkingColorSpace:function(a,e){return this.convert(a,e,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ps?id:this.spaces[a].transfer},getLuminanceCoefficients:function(a,e=this.workingColorSpace){return a.fromArray(this.spaces[e].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,e,n){return a.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}};function Wa(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Yo(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}const Dx=[.64,.33,.3,.6,.15,.06],Ux=[.2126,.7152,.0722],Lx=[.3127,.329],Ox=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ix=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Lt.define({[cl]:{primaries:Dx,whitePoint:Lx,transfer:id,toXYZ:Ox,fromXYZ:Ix,luminanceCoefficients:Ux,workingColorSpaceConfig:{unpackColorSpace:Ri},outputColorSpaceConfig:{drawingBufferColorSpace:Ri}},[Ri]:{primaries:Dx,whitePoint:Lx,transfer:Gt,toXYZ:Ox,fromXYZ:Ix,luminanceCoefficients:Ux,outputColorSpaceConfig:{drawingBufferColorSpace:Ri}}});let To;class Vw{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{To===void 0&&(To=jf("canvas")),To.width=e.width,To.height=e.height;const s=To.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=To}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=jf("canvas");n.width=e.width,n.height=e.height;const s=n.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=Wa(c[d]/255)*255;return s.putImageData(l,0,0),n}else if(e.data){const n=e.data.slice(0);for(let s=0;s<n.length;s++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[s]=Math.floor(Wa(n[s]/255)*255):n[s]=Wa(n[s]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Gw=0;class Ob{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gw++}),this.uuid=qa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?c.push(jp(l[d].image)):c.push(jp(l[d]))}else c=jp(l);s.url=c}return n||(e.images[this.uuid]=s),s}}function jp(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Vw.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let jw=0;class Wn extends Or{constructor(e=Wn.DEFAULT_IMAGE,n=Wn.DEFAULT_MAPPING,s=Ar,l=Ar,c=Yi,d=wr,h=Zi,p=Za,m=Wn.DEFAULT_ANISOTROPY,g=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jw++}),this.uuid=qa(),this.name="",this.source=new Ob(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),n||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yb)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case km:e.x=e.x-Math.floor(e.x);break;case Ar:e.x=e.x<0?0:1;break;case Vm:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case km:e.y=e.y-Math.floor(e.y);break;case Ar:e.y=e.y<0?0:1;break;case Vm:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=yb;Wn.DEFAULT_ANISOTROPY=1;class rn{constructor(e=0,n=0,s=0,l=1){rn.prototype.isVector4=!0,this.x=e,this.y=n,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,s,l){return this.x=e,this.y=n,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,s=this.y,l=this.z,c=this.w,d=e.elements;return this.x=d[0]*n+d[4]*s+d[8]*l+d[12]*c,this.y=d[1]*n+d[5]*s+d[9]*l+d[13]*c,this.z=d[2]*n+d[6]*s+d[10]*l+d[14]*c,this.w=d[3]*n+d[7]*s+d[11]*l+d[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,s,l,c;const p=e.elements,m=p[0],g=p[4],_=p[8],y=p[1],b=p[5],A=p[9],C=p[2],S=p[6],x=p[10];if(Math.abs(g-y)<.01&&Math.abs(_-C)<.01&&Math.abs(A-S)<.01){if(Math.abs(g+y)<.1&&Math.abs(_+C)<.1&&Math.abs(A+S)<.1&&Math.abs(m+b+x-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const O=(m+1)/2,U=(b+1)/2,Z=(x+1)/2,G=(g+y)/4,z=(_+C)/4,q=(A+S)/4;return O>U&&O>Z?O<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(O),l=G/s,c=z/s):U>Z?U<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(U),s=G/l,c=q/l):Z<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(Z),s=z/c,l=q/c),this.set(s,l,c,n),this}let I=Math.sqrt((S-A)*(S-A)+(_-C)*(_-C)+(y-g)*(y-g));return Math.abs(I)<.001&&(I=1),this.x=(S-A)/I,this.y=(_-C)/I,this.z=(y-g)/I,this.w=Math.acos((m+b+x-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this.z=e.z+(n.z-e.z)*s,this.w=e.w+(n.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xw extends Or{constructor(e=1,n=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new rn(0,0,e,n),this.scissorTest=!1,this.viewport=new rn(0,0,e,n);const l={width:e,height:n,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new Wn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,s=1){if(this.width!==e||this.height!==n||this.depth!==s){this.width=e,this.height=n,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=n,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Ob(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nr extends Xw{constructor(e=1,n=1,s={}){super(e,n,s),this.isWebGLRenderTarget=!0}}class Ib extends Wn{constructor(e=null,n=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:s,depth:l},this.magFilter=Qi,this.minFilter=Qi,this.wrapR=Ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qw extends Wn{constructor(e=null,n=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:s,depth:l},this.magFilter=Qi,this.minFilter=Qi,this.wrapR=Ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dr{constructor(e=0,n=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=s,this._w=l}static slerpFlat(e,n,s,l,c,d,h){let p=s[l+0],m=s[l+1],g=s[l+2],_=s[l+3];const y=c[d+0],b=c[d+1],A=c[d+2],C=c[d+3];if(h===0){e[n+0]=p,e[n+1]=m,e[n+2]=g,e[n+3]=_;return}if(h===1){e[n+0]=y,e[n+1]=b,e[n+2]=A,e[n+3]=C;return}if(_!==C||p!==y||m!==b||g!==A){let S=1-h;const x=p*y+m*b+g*A+_*C,I=x>=0?1:-1,O=1-x*x;if(O>Number.EPSILON){const Z=Math.sqrt(O),G=Math.atan2(Z,x*I);S=Math.sin(S*G)/Z,h=Math.sin(h*G)/Z}const U=h*I;if(p=p*S+y*U,m=m*S+b*U,g=g*S+A*U,_=_*S+C*U,S===1-h){const Z=1/Math.sqrt(p*p+m*m+g*g+_*_);p*=Z,m*=Z,g*=Z,_*=Z}}e[n]=p,e[n+1]=m,e[n+2]=g,e[n+3]=_}static multiplyQuaternionsFlat(e,n,s,l,c,d){const h=s[l],p=s[l+1],m=s[l+2],g=s[l+3],_=c[d],y=c[d+1],b=c[d+2],A=c[d+3];return e[n]=h*A+g*_+p*b-m*y,e[n+1]=p*A+g*y+m*_-h*b,e[n+2]=m*A+g*b+h*y-p*_,e[n+3]=g*A-h*_-p*y-m*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,s,l){return this._x=e,this._y=n,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const s=e._x,l=e._y,c=e._z,d=e._order,h=Math.cos,p=Math.sin,m=h(s/2),g=h(l/2),_=h(c/2),y=p(s/2),b=p(l/2),A=p(c/2);switch(d){case"XYZ":this._x=y*g*_+m*b*A,this._y=m*b*_-y*g*A,this._z=m*g*A+y*b*_,this._w=m*g*_-y*b*A;break;case"YXZ":this._x=y*g*_+m*b*A,this._y=m*b*_-y*g*A,this._z=m*g*A-y*b*_,this._w=m*g*_+y*b*A;break;case"ZXY":this._x=y*g*_-m*b*A,this._y=m*b*_+y*g*A,this._z=m*g*A+y*b*_,this._w=m*g*_-y*b*A;break;case"ZYX":this._x=y*g*_-m*b*A,this._y=m*b*_+y*g*A,this._z=m*g*A-y*b*_,this._w=m*g*_+y*b*A;break;case"YZX":this._x=y*g*_+m*b*A,this._y=m*b*_+y*g*A,this._z=m*g*A-y*b*_,this._w=m*g*_-y*b*A;break;case"XZY":this._x=y*g*_-m*b*A,this._y=m*b*_-y*g*A,this._z=m*g*A+y*b*_,this._w=m*g*_+y*b*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const s=n/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,s=n[0],l=n[4],c=n[8],d=n[1],h=n[5],p=n[9],m=n[2],g=n[6],_=n[10],y=s+h+_;if(y>0){const b=.5/Math.sqrt(y+1);this._w=.25/b,this._x=(g-p)*b,this._y=(c-m)*b,this._z=(d-l)*b}else if(s>h&&s>_){const b=2*Math.sqrt(1+s-h-_);this._w=(g-p)/b,this._x=.25*b,this._y=(l+d)/b,this._z=(c+m)/b}else if(h>_){const b=2*Math.sqrt(1+h-s-_);this._w=(c-m)/b,this._x=(l+d)/b,this._y=.25*b,this._z=(p+g)/b}else{const b=2*Math.sqrt(1+_-s-h);this._w=(d-l)/b,this._x=(c+m)/b,this._y=(p+g)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let s=e.dot(n)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bn(this.dot(e),-1,1)))}rotateTowards(e,n){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,n/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const s=e._x,l=e._y,c=e._z,d=e._w,h=n._x,p=n._y,m=n._z,g=n._w;return this._x=s*g+d*h+l*m-c*p,this._y=l*g+d*p+c*h-s*m,this._z=c*g+d*m+s*p-l*h,this._w=d*g-s*h-l*p-c*m,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,d=this._w;let h=d*e._w+s*e._x+l*e._y+c*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=l,this._z=c,this;const p=1-h*h;if(p<=Number.EPSILON){const b=1-n;return this._w=b*d+n*this._w,this._x=b*s+n*this._x,this._y=b*l+n*this._y,this._z=b*c+n*this._z,this.normalize(),this}const m=Math.sqrt(p),g=Math.atan2(m,h),_=Math.sin((1-n)*g)/m,y=Math.sin(n*g)/m;return this._w=d*_+this._w*y,this._x=s*_+this._x*y,this._y=l*_+this._y*y,this._z=c*_+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,n,s){return this.copy(e).slerp(n,s)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(n),c*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ne{constructor(e=0,n=0,s=0){ne.prototype.isVector3=!0,this.x=e,this.y=n,this.z=s}set(e,n,s){return s===void 0&&(s=this.z),this.x=e,this.y=n,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Px.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Px.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*n+c[3]*s+c[6]*l,this.y=c[1]*n+c[4]*s+c[7]*l,this.z=c[2]*n+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,s=this.y,l=this.z,c=e.elements,d=1/(c[3]*n+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*n+c[4]*s+c[8]*l+c[12])*d,this.y=(c[1]*n+c[5]*s+c[9]*l+c[13])*d,this.z=(c[2]*n+c[6]*s+c[10]*l+c[14])*d,this}applyQuaternion(e){const n=this.x,s=this.y,l=this.z,c=e.x,d=e.y,h=e.z,p=e.w,m=2*(d*l-h*s),g=2*(h*n-c*l),_=2*(c*s-d*n);return this.x=n+p*m+d*_-h*g,this.y=s+p*g+h*m-c*_,this.z=l+p*_+c*g-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*n+c[4]*s+c[8]*l,this.y=c[1]*n+c[5]*s+c[9]*l,this.z=c[2]*n+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this.z=e.z+(n.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const s=e.x,l=e.y,c=e.z,d=n.x,h=n.y,p=n.z;return this.x=l*p-c*h,this.y=c*d-s*p,this.z=s*h-l*d,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const s=e.dot(this)/n;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Xp.copy(this).projectOnVector(e),this.sub(Xp)}reflect(e){return this.sub(Xp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const s=this.dot(e)/n;return Math.acos(Bn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return n*n+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,s){const l=Math.sin(n)*e;return this.x=l*Math.sin(s),this.y=Math.cos(n)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,s){return this.x=e*Math.sin(n),this.y=s,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=s,this.z=l,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,s=Math.sqrt(1-n*n);return this.x=s*Math.cos(e),this.y=n,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xp=new ne,Px=new Dr;class ul{constructor(e=new ne(1/0,1/0,1/0),n=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,s=e.length;n<s;n+=3)this.expandByPoint(ji.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,s=e.count;n<s;n++)this.expandByPoint(ji.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,s=e.length;n<s;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const s=ji.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(n===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=c.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,ji):ji.fromBufferAttribute(c,d),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),af.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),af.copy(s.boundingBox)),af.applyMatrix4(e.matrixWorld),this.union(af)}const l=e.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,s;return e.normal.x>0?(n=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),n<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ic),sf.subVectors(this.max,ic),Ao.subVectors(e.a,ic),wo.subVectors(e.b,ic),Co.subVectors(e.c,ic),Cs.subVectors(wo,Ao),Rs.subVectors(Co,wo),gr.subVectors(Ao,Co);let n=[0,-Cs.z,Cs.y,0,-Rs.z,Rs.y,0,-gr.z,gr.y,Cs.z,0,-Cs.x,Rs.z,0,-Rs.x,gr.z,0,-gr.x,-Cs.y,Cs.x,0,-Rs.y,Rs.x,0,-gr.y,gr.x,0];return!qp(n,Ao,wo,Co,sf)||(n=[1,0,0,0,1,0,0,0,1],!qp(n,Ao,wo,Co,sf))?!1:(rf.crossVectors(Cs,Rs),n=[rf.x,rf.y,rf.z],qp(n,Ao,wo,Co,sf))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Oa=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],ji=new ne,af=new ul,Ao=new ne,wo=new ne,Co=new ne,Cs=new ne,Rs=new ne,gr=new ne,ic=new ne,sf=new ne,rf=new ne,_r=new ne;function qp(a,e,n,s,l){for(let c=0,d=a.length-3;c<=d;c+=3){_r.fromArray(a,c);const h=l.x*Math.abs(_r.x)+l.y*Math.abs(_r.y)+l.z*Math.abs(_r.z),p=e.dot(_r),m=n.dot(_r),g=s.dot(_r);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>h)return!1}return!0}const Ww=new ul,ac=new ne,Wp=new ne;class ad{constructor(e=new ne,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const s=this.center;n!==void 0?s.copy(n):Ww.setFromPoints(e).getCenter(s);let l=0;for(let c=0,d=e.length;c<d;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const s=this.center.distanceToSquared(e);return n.copy(e),s>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ac.subVectors(e,this.center);const n=ac.lengthSq();if(n>this.radius*this.radius){const s=Math.sqrt(n),l=(s-this.radius)*.5;this.center.addScaledVector(ac,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ac.copy(e.center).add(Wp)),this.expandByPoint(ac.copy(e.center).sub(Wp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ia=new ne,Yp=new ne,of=new ne,Ns=new ne,Zp=new ne,lf=new ne,Kp=new ne;class sd{constructor(e=new ne,n=new ne(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ia)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const s=n.dot(this.direction);return s<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ia.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ia.copy(this.origin).addScaledVector(this.direction,n),Ia.distanceToSquared(e))}distanceSqToSegment(e,n,s,l){Yp.copy(e).add(n).multiplyScalar(.5),of.copy(n).sub(e).normalize(),Ns.copy(this.origin).sub(Yp);const c=e.distanceTo(n)*.5,d=-this.direction.dot(of),h=Ns.dot(this.direction),p=-Ns.dot(of),m=Ns.lengthSq(),g=Math.abs(1-d*d);let _,y,b,A;if(g>0)if(_=d*p-h,y=d*h-p,A=c*g,_>=0)if(y>=-A)if(y<=A){const C=1/g;_*=C,y*=C,b=_*(_+d*y+2*h)+y*(d*_+y+2*p)+m}else y=c,_=Math.max(0,-(d*y+h)),b=-_*_+y*(y+2*p)+m;else y=-c,_=Math.max(0,-(d*y+h)),b=-_*_+y*(y+2*p)+m;else y<=-A?(_=Math.max(0,-(-d*c+h)),y=_>0?-c:Math.min(Math.max(-c,-p),c),b=-_*_+y*(y+2*p)+m):y<=A?(_=0,y=Math.min(Math.max(-c,-p),c),b=y*(y+2*p)+m):(_=Math.max(0,-(d*c+h)),y=_>0?c:Math.min(Math.max(-c,-p),c),b=-_*_+y*(y+2*p)+m);else y=d>0?-c:c,_=Math.max(0,-(d*y+h)),b=-_*_+y*(y+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(Yp).addScaledVector(of,y),b}intersectSphere(e,n){Ia.subVectors(e.center,this.origin);const s=Ia.dot(this.direction),l=Ia.dot(Ia)-s*s,c=e.radius*e.radius;if(l>c)return null;const d=Math.sqrt(c-l),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,n):this.at(h,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/n;return s>=0?s:null}intersectPlane(e,n){const s=this.distanceToPlane(e);return s===null?null:this.at(s,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let s,l,c,d,h,p;const m=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,y=this.origin;return m>=0?(s=(e.min.x-y.x)*m,l=(e.max.x-y.x)*m):(s=(e.max.x-y.x)*m,l=(e.min.x-y.x)*m),g>=0?(c=(e.min.y-y.y)*g,d=(e.max.y-y.y)*g):(c=(e.max.y-y.y)*g,d=(e.min.y-y.y)*g),s>d||c>l||((c>s||isNaN(s))&&(s=c),(d<l||isNaN(l))&&(l=d),_>=0?(h=(e.min.z-y.z)*_,p=(e.max.z-y.z)*_):(h=(e.max.z-y.z)*_,p=(e.min.z-y.z)*_),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,n)}intersectsBox(e){return this.intersectBox(e,Ia)!==null}intersectTriangle(e,n,s,l,c){Zp.subVectors(n,e),lf.subVectors(s,e),Kp.crossVectors(Zp,lf);let d=this.direction.dot(Kp),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;Ns.subVectors(this.origin,e);const p=h*this.direction.dot(lf.crossVectors(Ns,lf));if(p<0)return null;const m=h*this.direction.dot(Zp.cross(Ns));if(m<0||p+m>d)return null;const g=-h*Ns.dot(Kp);return g<0?null:this.at(g/d,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t{constructor(e,n,s,l,c,d,h,p,m,g,_,y,b,A,C,S){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,s,l,c,d,h,p,m,g,_,y,b,A,C,S)}set(e,n,s,l,c,d,h,p,m,g,_,y,b,A,C,S){const x=this.elements;return x[0]=e,x[4]=n,x[8]=s,x[12]=l,x[1]=c,x[5]=d,x[9]=h,x[13]=p,x[2]=m,x[6]=g,x[10]=_,x[14]=y,x[3]=b,x[7]=A,x[11]=C,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(e){const n=this.elements,s=e.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],n[9]=s[9],n[10]=s[10],n[11]=s[11],n[12]=s[12],n[13]=s[13],n[14]=s[14],n[15]=s[15],this}copyPosition(e){const n=this.elements,s=e.elements;return n[12]=s[12],n[13]=s[13],n[14]=s[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,s){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,n,s){return this.set(e.x,n.x,s.x,0,e.y,n.y,s.y,0,e.z,n.z,s.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,s=e.elements,l=1/Ro.setFromMatrixColumn(e,0).length(),c=1/Ro.setFromMatrixColumn(e,1).length(),d=1/Ro.setFromMatrixColumn(e,2).length();return n[0]=s[0]*l,n[1]=s[1]*l,n[2]=s[2]*l,n[3]=0,n[4]=s[4]*c,n[5]=s[5]*c,n[6]=s[6]*c,n[7]=0,n[8]=s[8]*d,n[9]=s[9]*d,n[10]=s[10]*d,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,s=e.x,l=e.y,c=e.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(l),m=Math.sin(l),g=Math.cos(c),_=Math.sin(c);if(e.order==="XYZ"){const y=d*g,b=d*_,A=h*g,C=h*_;n[0]=p*g,n[4]=-p*_,n[8]=m,n[1]=b+A*m,n[5]=y-C*m,n[9]=-h*p,n[2]=C-y*m,n[6]=A+b*m,n[10]=d*p}else if(e.order==="YXZ"){const y=p*g,b=p*_,A=m*g,C=m*_;n[0]=y+C*h,n[4]=A*h-b,n[8]=d*m,n[1]=d*_,n[5]=d*g,n[9]=-h,n[2]=b*h-A,n[6]=C+y*h,n[10]=d*p}else if(e.order==="ZXY"){const y=p*g,b=p*_,A=m*g,C=m*_;n[0]=y-C*h,n[4]=-d*_,n[8]=A+b*h,n[1]=b+A*h,n[5]=d*g,n[9]=C-y*h,n[2]=-d*m,n[6]=h,n[10]=d*p}else if(e.order==="ZYX"){const y=d*g,b=d*_,A=h*g,C=h*_;n[0]=p*g,n[4]=A*m-b,n[8]=y*m+C,n[1]=p*_,n[5]=C*m+y,n[9]=b*m-A,n[2]=-m,n[6]=h*p,n[10]=d*p}else if(e.order==="YZX"){const y=d*p,b=d*m,A=h*p,C=h*m;n[0]=p*g,n[4]=C-y*_,n[8]=A*_+b,n[1]=_,n[5]=d*g,n[9]=-h*g,n[2]=-m*g,n[6]=b*_+A,n[10]=y-C*_}else if(e.order==="XZY"){const y=d*p,b=d*m,A=h*p,C=h*m;n[0]=p*g,n[4]=-_,n[8]=m*g,n[1]=y*_+C,n[5]=d*g,n[9]=b*_-A,n[2]=A*_-b,n[6]=h*g,n[10]=C*_+y}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yw,e,Zw)}lookAt(e,n,s){const l=this.elements;return hi.subVectors(e,n),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Ds.crossVectors(s,hi),Ds.lengthSq()===0&&(Math.abs(s.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Ds.crossVectors(s,hi)),Ds.normalize(),cf.crossVectors(hi,Ds),l[0]=Ds.x,l[4]=cf.x,l[8]=hi.x,l[1]=Ds.y,l[5]=cf.y,l[9]=hi.y,l[2]=Ds.z,l[6]=cf.z,l[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const s=e.elements,l=n.elements,c=this.elements,d=s[0],h=s[4],p=s[8],m=s[12],g=s[1],_=s[5],y=s[9],b=s[13],A=s[2],C=s[6],S=s[10],x=s[14],I=s[3],O=s[7],U=s[11],Z=s[15],G=l[0],z=l[4],q=l[8],D=l[12],N=l[1],H=l[5],ce=l[9],re=l[13],ye=l[2],de=l[6],Q=l[10],j=l[14],k=l[3],ue=l[7],he=l[11],He=l[15];return c[0]=d*G+h*N+p*ye+m*k,c[4]=d*z+h*H+p*de+m*ue,c[8]=d*q+h*ce+p*Q+m*he,c[12]=d*D+h*re+p*j+m*He,c[1]=g*G+_*N+y*ye+b*k,c[5]=g*z+_*H+y*de+b*ue,c[9]=g*q+_*ce+y*Q+b*he,c[13]=g*D+_*re+y*j+b*He,c[2]=A*G+C*N+S*ye+x*k,c[6]=A*z+C*H+S*de+x*ue,c[10]=A*q+C*ce+S*Q+x*he,c[14]=A*D+C*re+S*j+x*He,c[3]=I*G+O*N+U*ye+Z*k,c[7]=I*z+O*H+U*de+Z*ue,c[11]=I*q+O*ce+U*Q+Z*he,c[15]=I*D+O*re+U*j+Z*He,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],s=e[4],l=e[8],c=e[12],d=e[1],h=e[5],p=e[9],m=e[13],g=e[2],_=e[6],y=e[10],b=e[14],A=e[3],C=e[7],S=e[11],x=e[15];return A*(+c*p*_-l*m*_-c*h*y+s*m*y+l*h*b-s*p*b)+C*(+n*p*b-n*m*y+c*d*y-l*d*b+l*m*g-c*p*g)+S*(+n*m*_-n*h*b-c*d*_+s*d*b+c*h*g-s*m*g)+x*(-l*h*g-n*p*_+n*h*y+l*d*_-s*d*y+s*p*g)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=n,l[14]=s),this}invert(){const e=this.elements,n=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],m=e[7],g=e[8],_=e[9],y=e[10],b=e[11],A=e[12],C=e[13],S=e[14],x=e[15],I=_*S*m-C*y*m+C*p*b-h*S*b-_*p*x+h*y*x,O=A*y*m-g*S*m-A*p*b+d*S*b+g*p*x-d*y*x,U=g*C*m-A*_*m+A*h*b-d*C*b-g*h*x+d*_*x,Z=A*_*p-g*C*p-A*h*y+d*C*y+g*h*S-d*_*S,G=n*I+s*O+l*U+c*Z;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/G;return e[0]=I*z,e[1]=(C*y*c-_*S*c-C*l*b+s*S*b+_*l*x-s*y*x)*z,e[2]=(h*S*c-C*p*c+C*l*m-s*S*m-h*l*x+s*p*x)*z,e[3]=(_*p*c-h*y*c-_*l*m+s*y*m+h*l*b-s*p*b)*z,e[4]=O*z,e[5]=(g*S*c-A*y*c+A*l*b-n*S*b-g*l*x+n*y*x)*z,e[6]=(A*p*c-d*S*c-A*l*m+n*S*m+d*l*x-n*p*x)*z,e[7]=(d*y*c-g*p*c+g*l*m-n*y*m-d*l*b+n*p*b)*z,e[8]=U*z,e[9]=(A*_*c-g*C*c-A*s*b+n*C*b+g*s*x-n*_*x)*z,e[10]=(d*C*c-A*h*c+A*s*m-n*C*m-d*s*x+n*h*x)*z,e[11]=(g*h*c-d*_*c-g*s*m+n*_*m+d*s*b-n*h*b)*z,e[12]=Z*z,e[13]=(g*C*l-A*_*l+A*s*y-n*C*y-g*s*S+n*_*S)*z,e[14]=(A*h*l-d*C*l-A*s*p+n*C*p+d*s*S-n*h*S)*z,e[15]=(d*_*l-g*h*l+g*s*p-n*_*p-d*s*y+n*h*y)*z,this}scale(e){const n=this.elements,s=e.x,l=e.y,c=e.z;return n[0]*=s,n[4]*=l,n[8]*=c,n[1]*=s,n[5]*=l,n[9]*=c,n[2]*=s,n[6]*=l,n[10]*=c,n[3]*=s,n[7]*=l,n[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,s,l))}makeTranslation(e,n,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,s,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,n,-s,0,0,s,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,0,s,0,0,1,0,0,-s,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,-s,0,0,s,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const s=Math.cos(n),l=Math.sin(n),c=1-s,d=e.x,h=e.y,p=e.z,m=c*d,g=c*h;return this.set(m*d+s,m*h-l*p,m*p+l*h,0,m*h+l*p,g*h+s,g*p-l*d,0,m*p-l*h,g*p+l*d,c*p*p+s,0,0,0,0,1),this}makeScale(e,n,s){return this.set(e,0,0,0,0,n,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,n,s,l,c,d){return this.set(1,s,c,0,e,1,d,0,n,l,1,0,0,0,0,1),this}compose(e,n,s){const l=this.elements,c=n._x,d=n._y,h=n._z,p=n._w,m=c+c,g=d+d,_=h+h,y=c*m,b=c*g,A=c*_,C=d*g,S=d*_,x=h*_,I=p*m,O=p*g,U=p*_,Z=s.x,G=s.y,z=s.z;return l[0]=(1-(C+x))*Z,l[1]=(b+U)*Z,l[2]=(A-O)*Z,l[3]=0,l[4]=(b-U)*G,l[5]=(1-(y+x))*G,l[6]=(S+I)*G,l[7]=0,l[8]=(A+O)*z,l[9]=(S-I)*z,l[10]=(1-(y+C))*z,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,n,s){const l=this.elements;let c=Ro.set(l[0],l[1],l[2]).length();const d=Ro.set(l[4],l[5],l[6]).length(),h=Ro.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Xi.copy(this);const m=1/c,g=1/d,_=1/h;return Xi.elements[0]*=m,Xi.elements[1]*=m,Xi.elements[2]*=m,Xi.elements[4]*=g,Xi.elements[5]*=g,Xi.elements[6]*=g,Xi.elements[8]*=_,Xi.elements[9]*=_,Xi.elements[10]*=_,n.setFromRotationMatrix(Xi),s.x=c,s.y=d,s.z=h,this}makePerspective(e,n,s,l,c,d,h=Ga){const p=this.elements,m=2*c/(n-e),g=2*c/(s-l),_=(n+e)/(n-e),y=(s+l)/(s-l);let b,A;if(h===Ga)b=-(d+c)/(d-c),A=-2*d*c/(d-c);else if(h===Gf)b=-d/(d-c),A=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=m,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=g,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,n,s,l,c,d,h=Ga){const p=this.elements,m=1/(n-e),g=1/(s-l),_=1/(d-c),y=(n+e)*m,b=(s+l)*g;let A,C;if(h===Ga)A=(d+c)*_,C=-2*_;else if(h===Gf)A=c*_,C=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-b,p[2]=0,p[6]=0,p[10]=C,p[14]=-A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const n=this.elements,s=e.elements;for(let l=0;l<16;l++)if(n[l]!==s[l])return!1;return!0}fromArray(e,n=0){for(let s=0;s<16;s++)this.elements[s]=e[s+n];return this}toArray(e=[],n=0){const s=this.elements;return e[n]=s[0],e[n+1]=s[1],e[n+2]=s[2],e[n+3]=s[3],e[n+4]=s[4],e[n+5]=s[5],e[n+6]=s[6],e[n+7]=s[7],e[n+8]=s[8],e[n+9]=s[9],e[n+10]=s[10],e[n+11]=s[11],e[n+12]=s[12],e[n+13]=s[13],e[n+14]=s[14],e[n+15]=s[15],e}}const Ro=new ne,Xi=new $t,Yw=new ne(0,0,0),Zw=new ne(1,1,1),Ds=new ne,cf=new ne,hi=new ne,zx=new $t,Bx=new Dr;class _a{constructor(e=0,n=0,s=0,l=_a.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,s,l=this._order){return this._x=e,this._y=n,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,s=!0){const l=e.elements,c=l[0],d=l[4],h=l[8],p=l[1],m=l[5],g=l[9],_=l[2],y=l[6],b=l[10];switch(n){case"XYZ":this._y=Math.asin(Bn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,b),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Bn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,b),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(Bn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-_,b),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Bn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(y,b),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Bn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(h,b));break;case"XZY":this._z=Math.asin(-Bn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,b),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,s){return zx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zx,n,s)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Bx.setFromEuler(this),this.setFromQuaternion(Bx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_a.DEFAULT_ORDER="XYZ";class Fg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kw=0;const Fx=new ne,No=new Dr,Pa=new $t,uf=new ne,sc=new ne,Qw=new ne,Jw=new Dr,Hx=new ne(1,0,0),kx=new ne(0,1,0),Vx=new ne(0,0,1),Gx={type:"added"},$w={type:"removed"},Do={type:"childadded",child:null},Qp={type:"childremoved",child:null};class An extends Or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kw++}),this.uuid=qa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const e=new ne,n=new _a,s=new Dr,l=new ne(1,1,1);function c(){s.setFromEuler(n,!1)}function d(){n.setFromQuaternion(s,void 0,!1)}n._onChange(c),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new $t},normalMatrix:{value:new vt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return No.setFromAxisAngle(e,n),this.quaternion.multiply(No),this}rotateOnWorldAxis(e,n){return No.setFromAxisAngle(e,n),this.quaternion.premultiply(No),this}rotateX(e){return this.rotateOnAxis(Hx,e)}rotateY(e){return this.rotateOnAxis(kx,e)}rotateZ(e){return this.rotateOnAxis(Vx,e)}translateOnAxis(e,n){return Fx.copy(e).applyQuaternion(this.quaternion),this.position.add(Fx.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Hx,e)}translateY(e){return this.translateOnAxis(kx,e)}translateZ(e){return this.translateOnAxis(Vx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pa.copy(this.matrixWorld).invert())}lookAt(e,n,s){e.isVector3?uf.copy(e):uf.set(e,n,s);const l=this.parent;this.updateWorldMatrix(!0,!1),sc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pa.lookAt(sc,uf,this.up):Pa.lookAt(uf,sc,this.up),this.quaternion.setFromRotationMatrix(Pa),l&&(Pa.extractRotation(l.matrixWorld),No.setFromRotationMatrix(Pa),this.quaternion.premultiply(No.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gx),Do.child=e,this.dispatchEvent(Do),Do.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent($w),Qp.child=e,this.dispatchEvent(Qp),Qp.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gx),Do.child=e,this.dispatchEvent(Do),Do.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,n);if(d!==void 0)return d}}getObjectsByProperty(e,n,s=[]){this[e]===n&&s.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(e,n,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sc,e,Qw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sc,Jw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let s=0,l=n.length;s<l;s++)n[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let s=0,l=n.length;s<l;s++)n[s].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let s=0,l=n.length;s<l;s++)n[s].updateMatrixWorld(e)}updateWorldMatrix(e,n){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",s={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const _=p[m];c(e.shapes,_)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(c(e.materials,this.material[p]));l.material=h}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(c(e.animations,p))}}if(n){const h=d(e.geometries),p=d(e.materials),m=d(e.textures),g=d(e.images),_=d(e.shapes),y=d(e.skeletons),b=d(e.animations),A=d(e.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),g.length>0&&(s.images=g),_.length>0&&(s.shapes=_),y.length>0&&(s.skeletons=y),b.length>0&&(s.animations=b),A.length>0&&(s.nodes=A)}return s.object=l,s;function d(h){const p=[];for(const m in h){const g=h[m];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}An.DEFAULT_UP=new ne(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qi=new ne,za=new ne,Jp=new ne,Ba=new ne,Uo=new ne,Lo=new ne,jx=new ne,$p=new ne,em=new ne,tm=new ne,nm=new rn,im=new rn,am=new rn;class Di{constructor(e=new ne,n=new ne,s=new ne){this.a=e,this.b=n,this.c=s}static getNormal(e,n,s,l){l.subVectors(s,n),qi.subVectors(e,n),l.cross(qi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,n,s,l,c){qi.subVectors(l,n),za.subVectors(s,n),Jp.subVectors(e,n);const d=qi.dot(qi),h=qi.dot(za),p=qi.dot(Jp),m=za.dot(za),g=za.dot(Jp),_=d*m-h*h;if(_===0)return c.set(0,0,0),null;const y=1/_,b=(m*p-h*g)*y,A=(d*g-h*p)*y;return c.set(1-b-A,A,b)}static containsPoint(e,n,s,l){return this.getBarycoord(e,n,s,l,Ba)===null?!1:Ba.x>=0&&Ba.y>=0&&Ba.x+Ba.y<=1}static getInterpolation(e,n,s,l,c,d,h,p){return this.getBarycoord(e,n,s,l,Ba)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Ba.x),p.addScaledVector(d,Ba.y),p.addScaledVector(h,Ba.z),p)}static getInterpolatedAttribute(e,n,s,l,c,d){return nm.setScalar(0),im.setScalar(0),am.setScalar(0),nm.fromBufferAttribute(e,n),im.fromBufferAttribute(e,s),am.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(nm,c.x),d.addScaledVector(im,c.y),d.addScaledVector(am,c.z),d}static isFrontFacing(e,n,s,l){return qi.subVectors(s,n),za.subVectors(e,n),qi.cross(za).dot(l)<0}set(e,n,s){return this.a.copy(e),this.b.copy(n),this.c.copy(s),this}setFromPointsAndIndices(e,n,s,l){return this.a.copy(e[n]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,n,s,l){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qi.subVectors(this.c,this.b),za.subVectors(this.a,this.b),qi.cross(za).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Di.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,s,l,c){return Di.getInterpolation(e,this.a,this.b,this.c,n,s,l,c)}containsPoint(e){return Di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const s=this.a,l=this.b,c=this.c;let d,h;Uo.subVectors(l,s),Lo.subVectors(c,s),$p.subVectors(e,s);const p=Uo.dot($p),m=Lo.dot($p);if(p<=0&&m<=0)return n.copy(s);em.subVectors(e,l);const g=Uo.dot(em),_=Lo.dot(em);if(g>=0&&_<=g)return n.copy(l);const y=p*_-g*m;if(y<=0&&p>=0&&g<=0)return d=p/(p-g),n.copy(s).addScaledVector(Uo,d);tm.subVectors(e,c);const b=Uo.dot(tm),A=Lo.dot(tm);if(A>=0&&b<=A)return n.copy(c);const C=b*m-p*A;if(C<=0&&m>=0&&A<=0)return h=m/(m-A),n.copy(s).addScaledVector(Lo,h);const S=g*A-b*_;if(S<=0&&_-g>=0&&b-A>=0)return jx.subVectors(c,l),h=(_-g)/(_-g+(b-A)),n.copy(l).addScaledVector(jx,h);const x=1/(S+C+y);return d=C*x,h=y*x,n.copy(s).addScaledVector(Uo,d).addScaledVector(Lo,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Pb={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},ff={h:0,s:0,l:0};function sm(a,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?a+(e-a)*6*n:n<1/2?e:n<2/3?a+(e-a)*6*(2/3-n):a}class Nt{constructor(e,n,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,s)}set(e,n,s){if(n===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,n,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.toWorkingColorSpace(this,n),this}setRGB(e,n,s,l=Lt.workingColorSpace){return this.r=e,this.g=n,this.b=s,Lt.toWorkingColorSpace(this,l),this}setHSL(e,n,s,l=Lt.workingColorSpace){if(e=Bg(e,1),n=Bn(n,0,1),s=Bn(s,0,1),n===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+n):s+n-s*n,d=2*s-c;this.r=sm(d,c,e+1/3),this.g=sm(d,c,e),this.b=sm(d,c,e-1/3)}return Lt.toWorkingColorSpace(this,l),this}setStyle(e,n=Ri){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(d===6)return this.setHex(parseInt(c,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Ri){const s=Pb[e.toLowerCase()];return s!==void 0?this.setHex(s,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wa(e.r),this.g=Wa(e.g),this.b=Wa(e.b),this}copyLinearToSRGB(e){return this.r=Yo(e.r),this.g=Yo(e.g),this.b=Yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ri){return Lt.fromWorkingColorSpace(zn.copy(this),e),Math.round(Bn(zn.r*255,0,255))*65536+Math.round(Bn(zn.g*255,0,255))*256+Math.round(Bn(zn.b*255,0,255))}getHexString(e=Ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Lt.workingColorSpace){Lt.fromWorkingColorSpace(zn.copy(this),n);const s=zn.r,l=zn.g,c=zn.b,d=Math.max(s,l,c),h=Math.min(s,l,c);let p,m;const g=(h+d)/2;if(h===d)p=0,m=0;else{const _=d-h;switch(m=g<=.5?_/(d+h):_/(2-d-h),d){case s:p=(l-c)/_+(l<c?6:0);break;case l:p=(c-s)/_+2;break;case c:p=(s-l)/_+4;break}p/=6}return e.h=p,e.s=m,e.l=g,e}getRGB(e,n=Lt.workingColorSpace){return Lt.fromWorkingColorSpace(zn.copy(this),n),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=Ri){Lt.fromWorkingColorSpace(zn.copy(this),e);const n=zn.r,s=zn.g,l=zn.b;return e!==Ri?`color(${e} ${n.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,n,s){return this.getHSL(Us),this.setHSL(Us.h+e,Us.s+n,Us.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,s){return this.r=e.r+(n.r-e.r)*s,this.g=e.g+(n.g-e.g)*s,this.b=e.b+(n.b-e.b)*s,this}lerpHSL(e,n){this.getHSL(Us),e.getHSL(ff);const s=_c(Us.h,ff.h,n),l=_c(Us.s,ff.s,n),c=_c(Us.l,ff.l,n);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*n+c[3]*s+c[6]*l,this.g=c[1]*n+c[4]*s+c[7]*l,this.b=c[2]*n+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zn=new Nt;Nt.NAMES=Pb;let eC=0;class Ir extends Or{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eC++}),this.uuid=qa(),this.name="",this.blending=qo,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nm,this.blendDst=Dm,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=el,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const s=e[n];if(s===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const l=this[n];if(l===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[n]=s}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==qo&&(s.blending=this.blending),this.side!==js&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Nm&&(s.blendSrc=this.blendSrc),this.blendDst!==Dm&&(s.blendDst=this.blendDst),this.blendEquation!==Mr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==el&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wx&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mo&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Mo&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Mo&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}if(n){const c=l(e.textures),d=l(e.images);c.length>0&&(s.textures=c),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let s=null;if(n!==null){const l=n.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=n[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class zb extends Ir{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _a,this.combine=vb,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new ne,df=new ut;class Ji{constructor(e,n,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=s,this.usage=mg,this.updateRanges=[],this.gpuType=Va,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,s){e*=this.itemSize,s*=n.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=n.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,s=this.count;n<s;n++)df.fromBufferAttribute(this,n),df.applyMatrix3(e),this.setXY(n,df.x,df.y);else if(this.itemSize===3)for(let n=0,s=this.count;n<s;n++)hn.fromBufferAttribute(this,n),hn.applyMatrix3(e),this.setXYZ(n,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let n=0,s=this.count;n<s;n++)hn.fromBufferAttribute(this,n),hn.applyMatrix4(e),this.setXYZ(n,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let n=0,s=this.count;n<s;n++)hn.fromBufferAttribute(this,n),hn.applyNormalMatrix(e),this.setXYZ(n,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let n=0,s=this.count;n<s;n++)hn.fromBufferAttribute(this,n),hn.transformDirection(e),this.setXYZ(n,hn.x,hn.y,hn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let s=this.array[e*this.itemSize+n];return this.normalized&&(s=Wi(s,this.array)),s}setComponent(e,n,s){return this.normalized&&(s=kt(s,this.array)),this.array[e*this.itemSize+n]=s,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Wi(n,this.array)),n}setX(e,n){return this.normalized&&(n=kt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Wi(n,this.array)),n}setY(e,n){return this.normalized&&(n=kt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Wi(n,this.array)),n}setZ(e,n){return this.normalized&&(n=kt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Wi(n,this.array)),n}setW(e,n){return this.normalized&&(n=kt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,s){return e*=this.itemSize,this.normalized&&(n=kt(n,this.array),s=kt(s,this.array)),this.array[e+0]=n,this.array[e+1]=s,this}setXYZ(e,n,s,l){return e*=this.itemSize,this.normalized&&(n=kt(n,this.array),s=kt(s,this.array),l=kt(l,this.array)),this.array[e+0]=n,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,n,s,l,c){return e*=this.itemSize,this.normalized&&(n=kt(n,this.array),s=kt(s,this.array),l=kt(l,this.array),c=kt(c,this.array)),this.array[e+0]=n,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mg&&(e.usage=this.usage),e}}class Bb extends Ji{constructor(e,n,s){super(new Uint16Array(e),n,s)}}class Fb extends Ji{constructor(e,n,s){super(new Uint32Array(e),n,s)}}class gi extends Ji{constructor(e,n,s){super(new Float32Array(e),n,s)}}let tC=0;const Ci=new $t,rm=new An,Oo=new ne,pi=new ul,rc=new ul,Tn=new ne;class ea extends Or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tC++}),this.uuid=qa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lb(e)?Fb:Bb)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,s=0){this.groups.push({start:e,count:n,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new vt().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ci.makeRotationFromQuaternion(e),this.applyMatrix4(Ci),this}rotateX(e){return Ci.makeRotationX(e),this.applyMatrix4(Ci),this}rotateY(e){return Ci.makeRotationY(e),this.applyMatrix4(Ci),this}rotateZ(e){return Ci.makeRotationZ(e),this.applyMatrix4(Ci),this}translate(e,n,s){return Ci.makeTranslation(e,n,s),this.applyMatrix4(Ci),this}scale(e,n,s){return Ci.makeScale(e,n,s),this.applyMatrix4(Ci),this}lookAt(e){return rm.lookAt(e),rm.updateMatrix(),this.applyMatrix4(rm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oo).negate(),this.translate(Oo.x,Oo.y,Oo.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new gi(s,3))}else{for(let s=0,l=n.count;s<l;s++){const c=e[s];n.setXYZ(s,c.x,c.y,c.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ul);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let s=0,l=n.length;s<l;s++){const c=n[s];pi.setFromBufferAttribute(c),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ad);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const s=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),n)for(let c=0,d=n.length;c<d;c++){const h=n[c];rc.setFromBufferAttribute(h),this.morphTargetsRelative?(Tn.addVectors(pi.min,rc.min),pi.expandByPoint(Tn),Tn.addVectors(pi.max,rc.max),pi.expandByPoint(Tn)):(pi.expandByPoint(rc.min),pi.expandByPoint(rc.max))}pi.getCenter(s);let l=0;for(let c=0,d=e.count;c<d;c++)Tn.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(Tn));if(n)for(let c=0,d=n.length;c<d;c++){const h=n[c],p=this.morphTargetsRelative;for(let m=0,g=h.count;m<g;m++)Tn.fromBufferAttribute(h,m),p&&(Oo.fromBufferAttribute(e,m),Tn.add(Oo)),l=Math.max(l,s.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=n.position,l=n.normal,c=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ji(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let q=0;q<s.count;q++)h[q]=new ne,p[q]=new ne;const m=new ne,g=new ne,_=new ne,y=new ut,b=new ut,A=new ut,C=new ne,S=new ne;function x(q,D,N){m.fromBufferAttribute(s,q),g.fromBufferAttribute(s,D),_.fromBufferAttribute(s,N),y.fromBufferAttribute(c,q),b.fromBufferAttribute(c,D),A.fromBufferAttribute(c,N),g.sub(m),_.sub(m),b.sub(y),A.sub(y);const H=1/(b.x*A.y-A.x*b.y);isFinite(H)&&(C.copy(g).multiplyScalar(A.y).addScaledVector(_,-b.y).multiplyScalar(H),S.copy(_).multiplyScalar(b.x).addScaledVector(g,-A.x).multiplyScalar(H),h[q].add(C),h[D].add(C),h[N].add(C),p[q].add(S),p[D].add(S),p[N].add(S))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let q=0,D=I.length;q<D;++q){const N=I[q],H=N.start,ce=N.count;for(let re=H,ye=H+ce;re<ye;re+=3)x(e.getX(re+0),e.getX(re+1),e.getX(re+2))}const O=new ne,U=new ne,Z=new ne,G=new ne;function z(q){Z.fromBufferAttribute(l,q),G.copy(Z);const D=h[q];O.copy(D),O.sub(Z.multiplyScalar(Z.dot(D))).normalize(),U.crossVectors(G,D);const H=U.dot(p[q])<0?-1:1;d.setXYZW(q,O.x,O.y,O.z,H)}for(let q=0,D=I.length;q<D;++q){const N=I[q],H=N.start,ce=N.count;for(let re=H,ye=H+ce;re<ye;re+=3)z(e.getX(re+0)),z(e.getX(re+1)),z(e.getX(re+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ji(new Float32Array(n.count*3),3),this.setAttribute("normal",s);else for(let y=0,b=s.count;y<b;y++)s.setXYZ(y,0,0,0);const l=new ne,c=new ne,d=new ne,h=new ne,p=new ne,m=new ne,g=new ne,_=new ne;if(e)for(let y=0,b=e.count;y<b;y+=3){const A=e.getX(y+0),C=e.getX(y+1),S=e.getX(y+2);l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,C),d.fromBufferAttribute(n,S),g.subVectors(d,c),_.subVectors(l,c),g.cross(_),h.fromBufferAttribute(s,A),p.fromBufferAttribute(s,C),m.fromBufferAttribute(s,S),h.add(g),p.add(g),m.add(g),s.setXYZ(A,h.x,h.y,h.z),s.setXYZ(C,p.x,p.y,p.z),s.setXYZ(S,m.x,m.y,m.z)}else for(let y=0,b=n.count;y<b;y+=3)l.fromBufferAttribute(n,y+0),c.fromBufferAttribute(n,y+1),d.fromBufferAttribute(n,y+2),g.subVectors(d,c),_.subVectors(l,c),g.cross(_),s.setXYZ(y+0,g.x,g.y,g.z),s.setXYZ(y+1,g.x,g.y,g.z),s.setXYZ(y+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,s=e.count;n<s;n++)Tn.fromBufferAttribute(e,n),Tn.normalize(),e.setXYZ(n,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(h,p){const m=h.array,g=h.itemSize,_=h.normalized,y=new m.constructor(p.length*g);let b=0,A=0;for(let C=0,S=p.length;C<S;C++){h.isInterleavedBufferAttribute?b=p[C]*h.data.stride+h.offset:b=p[C]*g;for(let x=0;x<g;x++)y[A++]=m[b++]}return new Ji(y,g,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ea,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],m=e(p,s);n.setAttribute(h,m)}const c=this.morphAttributes;for(const h in c){const p=[],m=c[h];for(let g=0,_=m.length;g<_;g++){const y=m[g],b=e(y,s);p.push(b)}n.morphAttributes[h]=p}n.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const m=d[h];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let _=0,y=m.length;_<y;_++){const b=m[_];g.push(b.toJSON(e.data))}g.length>0&&(l[p]=g,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(n));const l=e.attributes;for(const m in l){const g=l[m];this.setAttribute(m,g.clone(n))}const c=e.morphAttributes;for(const m in c){const g=[],_=c[m];for(let y=0,b=_.length;y<b;y++)g.push(_[y].clone(n));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,g=d.length;m<g;m++){const _=d[m];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xx=new $t,vr=new sd,hf=new ad,qx=new ne,pf=new ne,mf=new ne,gf=new ne,om=new ne,_f=new ne,Wx=new ne,vf=new ne;class ma extends An{constructor(e=new ea,n=new zb){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){const l=n[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,n){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,d=s.morphTargetsRelative;n.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(c&&h){_f.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const g=h[p],_=c[p];g!==0&&(om.fromBufferAttribute(_,e),d?_f.addScaledVector(om,g):_f.addScaledVector(om.sub(n),g))}n.add(_f)}return n}raycast(e,n){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),hf.copy(s.boundingSphere),hf.applyMatrix4(c),vr.copy(e.ray).recast(e.near),!(hf.containsPoint(vr.origin)===!1&&(vr.intersectSphere(hf,qx)===null||vr.origin.distanceToSquared(qx)>(e.far-e.near)**2))&&(Xx.copy(c).invert(),vr.copy(e.ray).applyMatrix4(Xx),!(s.boundingBox!==null&&vr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,n,vr)))}_computeIntersections(e,n,s){let l;const c=this.geometry,d=this.material,h=c.index,p=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,_=c.attributes.normal,y=c.groups,b=c.drawRange;if(h!==null)if(Array.isArray(d))for(let A=0,C=y.length;A<C;A++){const S=y[A],x=d[S.materialIndex],I=Math.max(S.start,b.start),O=Math.min(h.count,Math.min(S.start+S.count,b.start+b.count));for(let U=I,Z=O;U<Z;U+=3){const G=h.getX(U),z=h.getX(U+1),q=h.getX(U+2);l=yf(this,x,e,s,m,g,_,G,z,q),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,n.push(l))}}else{const A=Math.max(0,b.start),C=Math.min(h.count,b.start+b.count);for(let S=A,x=C;S<x;S+=3){const I=h.getX(S),O=h.getX(S+1),U=h.getX(S+2);l=yf(this,d,e,s,m,g,_,I,O,U),l&&(l.faceIndex=Math.floor(S/3),n.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let A=0,C=y.length;A<C;A++){const S=y[A],x=d[S.materialIndex],I=Math.max(S.start,b.start),O=Math.min(p.count,Math.min(S.start+S.count,b.start+b.count));for(let U=I,Z=O;U<Z;U+=3){const G=U,z=U+1,q=U+2;l=yf(this,x,e,s,m,g,_,G,z,q),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,n.push(l))}}else{const A=Math.max(0,b.start),C=Math.min(p.count,b.start+b.count);for(let S=A,x=C;S<x;S+=3){const I=S,O=S+1,U=S+2;l=yf(this,d,e,s,m,g,_,I,O,U),l&&(l.faceIndex=Math.floor(S/3),n.push(l))}}}}function nC(a,e,n,s,l,c,d,h){let p;if(e.side===ni?p=s.intersectTriangle(d,c,l,!0,h):p=s.intersectTriangle(l,c,d,e.side===js,h),p===null)return null;vf.copy(h),vf.applyMatrix4(a.matrixWorld);const m=n.ray.origin.distanceTo(vf);return m<n.near||m>n.far?null:{distance:m,point:vf.clone(),object:a}}function yf(a,e,n,s,l,c,d,h,p,m){a.getVertexPosition(h,pf),a.getVertexPosition(p,mf),a.getVertexPosition(m,gf);const g=nC(a,e,n,s,pf,mf,gf,Wx);if(g){const _=new ne;Di.getBarycoord(Wx,pf,mf,gf,_),l&&(g.uv=Di.getInterpolatedAttribute(l,h,p,m,_,new ut)),c&&(g.uv1=Di.getInterpolatedAttribute(c,h,p,m,_,new ut)),d&&(g.normal=Di.getInterpolatedAttribute(d,h,p,m,_,new ne),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const y={a:h,b:p,c:m,normal:new ne,materialIndex:0};Di.getNormal(pf,mf,gf,y.normal),g.face=y,g.barycoord=_}return g}class wc extends ea{constructor(e=1,n=1,s=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:s,widthSegments:l,heightSegments:c,depthSegments:d};const h=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const p=[],m=[],g=[],_=[];let y=0,b=0;A("z","y","x",-1,-1,s,n,e,d,c,0),A("z","y","x",1,-1,s,n,-e,d,c,1),A("x","z","y",1,1,e,s,n,l,d,2),A("x","z","y",1,-1,e,s,-n,l,d,3),A("x","y","z",1,-1,e,n,s,l,c,4),A("x","y","z",-1,-1,e,n,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new gi(m,3)),this.setAttribute("normal",new gi(g,3)),this.setAttribute("uv",new gi(_,2));function A(C,S,x,I,O,U,Z,G,z,q,D){const N=U/z,H=Z/q,ce=U/2,re=Z/2,ye=G/2,de=z+1,Q=q+1;let j=0,k=0;const ue=new ne;for(let he=0;he<Q;he++){const He=he*H-re;for(let $e=0;$e<de;$e++){const at=$e*N-ce;ue[C]=at*I,ue[S]=He*O,ue[x]=ye,m.push(ue.x,ue.y,ue.z),ue[C]=0,ue[S]=0,ue[x]=G>0?1:-1,g.push(ue.x,ue.y,ue.z),_.push($e/z),_.push(1-he/q),j+=1}}for(let he=0;he<q;he++)for(let He=0;He<z;He++){const $e=y+He+de*he,at=y+He+de*(he+1),R=y+(He+1)+de*(he+1),W=y+(He+1)+de*he;p.push($e,at,W),p.push(at,R,W),k+=6}h.addGroup(b,k,D),b+=k,y+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wc(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function sl(a){const e={};for(const n in a){e[n]={};for(const s in a[n]){const l=a[n][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][s]=null):e[n][s]=l.clone():Array.isArray(l)?e[n][s]=l.slice():e[n][s]=l}}return e}function qn(a){const e={};for(let n=0;n<a.length;n++){const s=sl(a[n]);for(const l in s)e[l]=s[l]}return e}function iC(a){const e=[];for(let n=0;n<a.length;n++)e.push(a[n].clone());return e}function Hb(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}const aC={clone:sl,merge:qn};var sC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xs extends Ir{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sC,this.fragmentShader=rC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sl(e.uniforms),this.uniformsGroups=iC(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?n.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?n.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?n.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?n.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?n.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?n.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?n.uniforms[l]={type:"m4",value:d.toArray()}:n.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(n.extensions=s),n}}class kb extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Ga}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ls=new ne,Yx=new ut,Zx=new ut;class Ni extends kb{constructor(e=50,n=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Sc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(gc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sc*2*Math.atan(Math.tan(gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,s){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,n){return this.getViewBounds(e,Yx,Zx),n.subVectors(Zx,Yx)}setViewOffset(e,n,s,l,c,d){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(gc*.5*this.fov)/this.zoom,s=2*n,l=this.aspect*s,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;c+=d.offsetX*l/p,n-=d.offsetY*s/m,l*=d.width/p,s*=d.height/m}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,n,n-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Io=-90,Po=1;class oC extends An{constructor(e,n,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ni(Io,Po,e,n);l.layers=this.layers,this.add(l);const c=new Ni(Io,Po,e,n);c.layers=this.layers,this.add(c);const d=new Ni(Io,Po,e,n);d.layers=this.layers,this.add(d);const h=new Ni(Io,Po,e,n);h.layers=this.layers,this.add(h);const p=new Ni(Io,Po,e,n);p.layers=this.layers,this.add(p);const m=new Ni(Io,Po,e,n);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[s,l,c,d,h,p]=n;for(const m of n)this.remove(m);if(e===Ga)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Gf)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of n)this.add(m),m.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,d,h,p,m,g]=this.children,_=e.getRenderTarget(),y=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;const C=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(n,c),e.setRenderTarget(s,1,l),e.render(n,d),e.setRenderTarget(s,2,l),e.render(n,h),e.setRenderTarget(s,3,l),e.render(n,p),e.setRenderTarget(s,4,l),e.render(n,m),s.texture.generateMipmaps=C,e.setRenderTarget(s,5,l),e.render(n,g),e.setRenderTarget(_,y,b),e.xr.enabled=A,s.texture.needsPMREMUpdate=!0}}class Vb extends Wn{constructor(e,n,s,l,c,d,h,p,m,g){e=e!==void 0?e:[],n=n!==void 0?n:tl,super(e,n,s,l,c,d,h,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class lC extends Nr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new Vb(l,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Yi}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new wc(5,5,5),c=new Xs({name:"CubemapFromEquirect",uniforms:sl(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ni,blending:Hs});c.uniforms.tEquirect.value=n;const d=new ma(l,c),h=n.minFilter;return n.minFilter===wr&&(n.minFilter=Yi),new oC(1,10,this).update(e,d),n.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,n,s,l){const c=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(n,s,l);e.setRenderTarget(c)}}const lm=new ne,cC=new ne,uC=new vt;class Is{constructor(e=new ne(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,s,l){return this.normal.set(e,n,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,s){const l=lm.subVectors(s,n).cross(cC.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const s=e.delta(lm),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:n.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const n=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return n<0&&s>0||s<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const s=n||uC.getNormalMatrix(e),l=this.coplanarPoint(lm).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yr=new ad,xf=new ne;class Hg{constructor(e=new Is,n=new Is,s=new Is,l=new Is,c=new Is,d=new Is){this.planes=[e,n,s,l,c,d]}set(e,n,s,l,c,d){const h=this.planes;return h[0].copy(e),h[1].copy(n),h[2].copy(s),h[3].copy(l),h[4].copy(c),h[5].copy(d),this}copy(e){const n=this.planes;for(let s=0;s<6;s++)n[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,n=Ga){const s=this.planes,l=e.elements,c=l[0],d=l[1],h=l[2],p=l[3],m=l[4],g=l[5],_=l[6],y=l[7],b=l[8],A=l[9],C=l[10],S=l[11],x=l[12],I=l[13],O=l[14],U=l[15];if(s[0].setComponents(p-c,y-m,S-b,U-x).normalize(),s[1].setComponents(p+c,y+m,S+b,U+x).normalize(),s[2].setComponents(p+d,y+g,S+A,U+I).normalize(),s[3].setComponents(p-d,y-g,S-A,U-I).normalize(),s[4].setComponents(p-h,y-_,S-C,U-O).normalize(),n===Ga)s[5].setComponents(p+h,y+_,S+C,U+O).normalize();else if(n===Gf)s[5].setComponents(h,_,C,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(e){return yr.center.set(0,0,0),yr.radius=.7071067811865476,yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(e){const n=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const n=this.planes;for(let s=0;s<6;s++){const l=n[s];if(xf.x=l.normal.x>0?e.max.x:e.min.x,xf.y=l.normal.y>0?e.max.y:e.min.y,xf.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(xf)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let s=0;s<6;s++)if(n[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gb(){let a=null,e=!1,n=null,s=null;function l(c,d){n(c,d),s=a.requestAnimationFrame(l)}return{start:function(){e!==!0&&n!==null&&(s=a.requestAnimationFrame(l),e=!0)},stop:function(){a.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){n=c},setContext:function(c){a=c}}}function fC(a){const e=new WeakMap;function n(h,p){const m=h.array,g=h.usage,_=m.byteLength,y=a.createBuffer();a.bindBuffer(p,y),a.bufferData(p,m,g),h.onUploadCallback();let b;if(m instanceof Float32Array)b=a.FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?b=a.HALF_FLOAT:b=a.UNSIGNED_SHORT;else if(m instanceof Int16Array)b=a.SHORT;else if(m instanceof Uint32Array)b=a.UNSIGNED_INT;else if(m instanceof Int32Array)b=a.INT;else if(m instanceof Int8Array)b=a.BYTE;else if(m instanceof Uint8Array)b=a.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)b=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:b,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:_}}function s(h,p,m){const g=p.array,_=p.updateRanges;if(a.bindBuffer(m,h),_.length===0)a.bufferSubData(m,0,g);else{_.sort((b,A)=>b.start-A.start);let y=0;for(let b=1;b<_.length;b++){const A=_[y],C=_[b];C.start<=A.start+A.count+1?A.count=Math.max(A.count,C.start+C.count-A.start):(++y,_[y]=C)}_.length=y+1;for(let b=0,A=_.length;b<A;b++){const C=_[b];a.bufferSubData(m,C.start*g.BYTES_PER_ELEMENT,g,C.start,C.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(a.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=e.get(h);(!g||g.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,n(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,p),m.version=h.version}}return{get:l,remove:c,update:d}}class rd extends ea{constructor(e=1,n=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:s,heightSegments:l};const c=e/2,d=n/2,h=Math.floor(s),p=Math.floor(l),m=h+1,g=p+1,_=e/h,y=n/p,b=[],A=[],C=[],S=[];for(let x=0;x<g;x++){const I=x*y-d;for(let O=0;O<m;O++){const U=O*_-c;A.push(U,-I,0),C.push(0,0,1),S.push(O/h),S.push(1-x/p)}}for(let x=0;x<p;x++)for(let I=0;I<h;I++){const O=I+m*x,U=I+m*(x+1),Z=I+1+m*(x+1),G=I+1+m*x;b.push(O,U,G),b.push(U,Z,G)}this.setIndex(b),this.setAttribute("position",new gi(A,3)),this.setAttribute("normal",new gi(C,3)),this.setAttribute("uv",new gi(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rd(e.width,e.height,e.widthSegments,e.heightSegments)}}var dC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hC=`#ifdef USE_ALPHAHASH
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
#endif`,pC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_C=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vC=`#ifdef USE_AOMAP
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
#endif`,yC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xC=`#ifdef USE_BATCHING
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
#endif`,SC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,EC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,MC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,TC=`#ifdef USE_IRIDESCENCE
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
#endif`,AC=`#ifdef USE_BUMPMAP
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
#endif`,wC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,CC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,RC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,NC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,DC=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,UC=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,LC=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,OC=`#if defined( USE_COLOR_ALPHA )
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
#endif`,IC=`#define PI 3.141592653589793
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
} // validated`,PC=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zC=`vec3 transformedNormal = objectNormal;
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
#endif`,BC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,FC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,HC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,VC="gl_FragColor = linearToOutputTexel( gl_FragColor );",GC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jC=`#ifdef USE_ENVMAP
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
#endif`,XC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qC=`#ifdef USE_ENVMAP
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
#endif`,WC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,YC=`#ifdef USE_ENVMAP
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
#endif`,ZC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,KC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,QC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,JC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$C=`#ifdef USE_GRADIENTMAP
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
}`,eR=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tR=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iR=`uniform bool receiveShadow;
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
#endif`,aR=`#ifdef USE_ENVMAP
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
#endif`,sR=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,oR=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cR=`PhysicalMaterial material;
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
#endif`,uR=`struct PhysicalMaterial {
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
}`,fR=`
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
#endif`,dR=`#if defined( RE_IndirectDiffuse )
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
#endif`,hR=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pR=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mR=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gR=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_R=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vR=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yR=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,SR=`#if defined( USE_POINTS_UV )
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
#endif`,bR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ER=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,MR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,TR=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,AR=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wR=`#ifdef USE_MORPHTARGETS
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
#endif`,CR=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RR=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,NR=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,DR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LR=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,OR=`#ifdef USE_NORMALMAP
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
#endif`,IR=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,PR=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,BR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,FR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,HR=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,VR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,GR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,XR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qR=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,WR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,YR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ZR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,KR=`float getShadowMask() {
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
}`,QR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,JR=`#ifdef USE_SKINNING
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
#endif`,$R=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e2=`#ifdef USE_SKINNING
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
#endif`,t2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s2=`#ifdef USE_TRANSMISSION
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
#endif`,r2=`#ifdef USE_TRANSMISSION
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
#endif`,o2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const f2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d2=`uniform sampler2D t2D;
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
}`,h2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,m2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_2=`#include <common>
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
}`,v2=`#if DEPTH_PACKING == 3200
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
}`,y2=`#define DISTANCE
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
}`,x2=`#define DISTANCE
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
}`,S2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E2=`uniform float scale;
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
}`,M2=`uniform vec3 diffuse;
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
}`,T2=`#include <common>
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
}`,A2=`uniform vec3 diffuse;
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
}`,w2=`#define LAMBERT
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
}`,C2=`#define LAMBERT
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
}`,R2=`#define MATCAP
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
}`,N2=`#define MATCAP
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
}`,D2=`#define NORMAL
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
}`,U2=`#define NORMAL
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
}`,L2=`#define PHONG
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
}`,O2=`#define PHONG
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
}`,I2=`#define STANDARD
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
}`,P2=`#define STANDARD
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
}`,z2=`#define TOON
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
}`,B2=`#define TOON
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
}`,F2=`uniform float size;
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
}`,H2=`uniform vec3 diffuse;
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
}`,k2=`#include <common>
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
}`,V2=`uniform vec3 color;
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
}`,G2=`uniform float rotation;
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
}`,j2=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:dC,alphahash_pars_fragment:hC,alphamap_fragment:pC,alphamap_pars_fragment:mC,alphatest_fragment:gC,alphatest_pars_fragment:_C,aomap_fragment:vC,aomap_pars_fragment:yC,batching_pars_vertex:xC,batching_vertex:SC,begin_vertex:bC,beginnormal_vertex:EC,bsdfs:MC,iridescence_fragment:TC,bumpmap_pars_fragment:AC,clipping_planes_fragment:wC,clipping_planes_pars_fragment:CC,clipping_planes_pars_vertex:RC,clipping_planes_vertex:NC,color_fragment:DC,color_pars_fragment:UC,color_pars_vertex:LC,color_vertex:OC,common:IC,cube_uv_reflection_fragment:PC,defaultnormal_vertex:zC,displacementmap_pars_vertex:BC,displacementmap_vertex:FC,emissivemap_fragment:HC,emissivemap_pars_fragment:kC,colorspace_fragment:VC,colorspace_pars_fragment:GC,envmap_fragment:jC,envmap_common_pars_fragment:XC,envmap_pars_fragment:qC,envmap_pars_vertex:WC,envmap_physical_pars_fragment:aR,envmap_vertex:YC,fog_vertex:ZC,fog_pars_vertex:KC,fog_fragment:QC,fog_pars_fragment:JC,gradientmap_pars_fragment:$C,lightmap_pars_fragment:eR,lights_lambert_fragment:tR,lights_lambert_pars_fragment:nR,lights_pars_begin:iR,lights_toon_fragment:sR,lights_toon_pars_fragment:rR,lights_phong_fragment:oR,lights_phong_pars_fragment:lR,lights_physical_fragment:cR,lights_physical_pars_fragment:uR,lights_fragment_begin:fR,lights_fragment_maps:dR,lights_fragment_end:hR,logdepthbuf_fragment:pR,logdepthbuf_pars_fragment:mR,logdepthbuf_pars_vertex:gR,logdepthbuf_vertex:_R,map_fragment:vR,map_pars_fragment:yR,map_particle_fragment:xR,map_particle_pars_fragment:SR,metalnessmap_fragment:bR,metalnessmap_pars_fragment:ER,morphinstance_vertex:MR,morphcolor_vertex:TR,morphnormal_vertex:AR,morphtarget_pars_vertex:wR,morphtarget_vertex:CR,normal_fragment_begin:RR,normal_fragment_maps:NR,normal_pars_fragment:DR,normal_pars_vertex:UR,normal_vertex:LR,normalmap_pars_fragment:OR,clearcoat_normal_fragment_begin:IR,clearcoat_normal_fragment_maps:PR,clearcoat_pars_fragment:zR,iridescence_pars_fragment:BR,opaque_fragment:FR,packing:HR,premultiplied_alpha_fragment:kR,project_vertex:VR,dithering_fragment:GR,dithering_pars_fragment:jR,roughnessmap_fragment:XR,roughnessmap_pars_fragment:qR,shadowmap_pars_fragment:WR,shadowmap_pars_vertex:YR,shadowmap_vertex:ZR,shadowmask_pars_fragment:KR,skinbase_vertex:QR,skinning_pars_vertex:JR,skinning_vertex:$R,skinnormal_vertex:e2,specularmap_fragment:t2,specularmap_pars_fragment:n2,tonemapping_fragment:i2,tonemapping_pars_fragment:a2,transmission_fragment:s2,transmission_pars_fragment:r2,uv_pars_fragment:o2,uv_pars_vertex:l2,uv_vertex:c2,worldpos_vertex:u2,background_vert:f2,background_frag:d2,backgroundCube_vert:h2,backgroundCube_frag:p2,cube_vert:m2,cube_frag:g2,depth_vert:_2,depth_frag:v2,distanceRGBA_vert:y2,distanceRGBA_frag:x2,equirect_vert:S2,equirect_frag:b2,linedashed_vert:E2,linedashed_frag:M2,meshbasic_vert:T2,meshbasic_frag:A2,meshlambert_vert:w2,meshlambert_frag:C2,meshmatcap_vert:R2,meshmatcap_frag:N2,meshnormal_vert:D2,meshnormal_frag:U2,meshphong_vert:L2,meshphong_frag:O2,meshphysical_vert:I2,meshphysical_frag:P2,meshtoon_vert:z2,meshtoon_frag:B2,points_vert:F2,points_frag:H2,shadow_vert:k2,shadow_frag:V2,sprite_vert:G2,sprite_frag:j2},Ge={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},pa={basic:{uniforms:qn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:qn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Nt(0)}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:qn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:qn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:qn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Nt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:qn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:qn([Ge.points,Ge.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:qn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:qn([Ge.common,Ge.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:qn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:qn([Ge.sprite,Ge.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distanceRGBA:{uniforms:qn([Ge.common,Ge.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distanceRGBA_vert,fragmentShader:yt.distanceRGBA_frag},shadow:{uniforms:qn([Ge.lights,Ge.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};pa.physical={uniforms:qn([pa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};const Sf={r:0,b:0,g:0},xr=new _a,X2=new $t;function q2(a,e,n,s,l,c,d){const h=new Nt(0);let p=c===!0?0:1,m,g,_=null,y=0,b=null;function A(I){let O=I.isScene===!0?I.background:null;return O&&O.isTexture&&(O=(I.backgroundBlurriness>0?n:e).get(O)),O}function C(I){let O=!1;const U=A(I);U===null?x(h,p):U&&U.isColor&&(x(U,1),O=!0);const Z=a.xr.getEnvironmentBlendMode();Z==="additive"?s.buffers.color.setClear(0,0,0,1,d):Z==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(a.autoClear||O)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function S(I,O){const U=A(O);U&&(U.isCubeTexture||U.mapping===nd)?(g===void 0&&(g=new ma(new wc(1,1,1),new Xs({name:"BackgroundCubeMaterial",uniforms:sl(pa.backgroundCube.uniforms),vertexShader:pa.backgroundCube.vertexShader,fragmentShader:pa.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(Z,G,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),xr.copy(O.backgroundRotation),xr.x*=-1,xr.y*=-1,xr.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),g.material.uniforms.envMap.value=U,g.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(X2.makeRotationFromEuler(xr)),g.material.toneMapped=Lt.getTransfer(U.colorSpace)!==Gt,(_!==U||y!==U.version||b!==a.toneMapping)&&(g.material.needsUpdate=!0,_=U,y=U.version,b=a.toneMapping),g.layers.enableAll(),I.unshift(g,g.geometry,g.material,0,0,null)):U&&U.isTexture&&(m===void 0&&(m=new ma(new rd(2,2),new Xs({name:"BackgroundMaterial",uniforms:sl(pa.background.uniforms),vertexShader:pa.background.vertexShader,fragmentShader:pa.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=U,m.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,m.material.toneMapped=Lt.getTransfer(U.colorSpace)!==Gt,U.matrixAutoUpdate===!0&&U.updateMatrix(),m.material.uniforms.uvTransform.value.copy(U.matrix),(_!==U||y!==U.version||b!==a.toneMapping)&&(m.material.needsUpdate=!0,_=U,y=U.version,b=a.toneMapping),m.layers.enableAll(),I.unshift(m,m.geometry,m.material,0,0,null))}function x(I,O){I.getRGB(Sf,Hb(a)),s.buffers.color.setClear(Sf.r,Sf.g,Sf.b,O,d)}return{getClearColor:function(){return h},setClearColor:function(I,O=1){h.set(I),p=O,x(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(I){p=I,x(h,p)},render:C,addToRenderList:S}}function W2(a,e){const n=a.getParameter(a.MAX_VERTEX_ATTRIBS),s={},l=y(null);let c=l,d=!1;function h(N,H,ce,re,ye){let de=!1;const Q=_(re,ce,H);c!==Q&&(c=Q,m(c.object)),de=b(N,re,ce,ye),de&&A(N,re,ce,ye),ye!==null&&e.update(ye,a.ELEMENT_ARRAY_BUFFER),(de||d)&&(d=!1,U(N,H,ce,re),ye!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(ye).buffer))}function p(){return a.createVertexArray()}function m(N){return a.bindVertexArray(N)}function g(N){return a.deleteVertexArray(N)}function _(N,H,ce){const re=ce.wireframe===!0;let ye=s[N.id];ye===void 0&&(ye={},s[N.id]=ye);let de=ye[H.id];de===void 0&&(de={},ye[H.id]=de);let Q=de[re];return Q===void 0&&(Q=y(p()),de[re]=Q),Q}function y(N){const H=[],ce=[],re=[];for(let ye=0;ye<n;ye++)H[ye]=0,ce[ye]=0,re[ye]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:ce,attributeDivisors:re,object:N,attributes:{},index:null}}function b(N,H,ce,re){const ye=c.attributes,de=H.attributes;let Q=0;const j=ce.getAttributes();for(const k in j)if(j[k].location>=0){const he=ye[k];let He=de[k];if(He===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(He=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(He=N.instanceColor)),he===void 0||he.attribute!==He||He&&he.data!==He.data)return!0;Q++}return c.attributesNum!==Q||c.index!==re}function A(N,H,ce,re){const ye={},de=H.attributes;let Q=0;const j=ce.getAttributes();for(const k in j)if(j[k].location>=0){let he=de[k];he===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(he=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(he=N.instanceColor));const He={};He.attribute=he,he&&he.data&&(He.data=he.data),ye[k]=He,Q++}c.attributes=ye,c.attributesNum=Q,c.index=re}function C(){const N=c.newAttributes;for(let H=0,ce=N.length;H<ce;H++)N[H]=0}function S(N){x(N,0)}function x(N,H){const ce=c.newAttributes,re=c.enabledAttributes,ye=c.attributeDivisors;ce[N]=1,re[N]===0&&(a.enableVertexAttribArray(N),re[N]=1),ye[N]!==H&&(a.vertexAttribDivisor(N,H),ye[N]=H)}function I(){const N=c.newAttributes,H=c.enabledAttributes;for(let ce=0,re=H.length;ce<re;ce++)H[ce]!==N[ce]&&(a.disableVertexAttribArray(ce),H[ce]=0)}function O(N,H,ce,re,ye,de,Q){Q===!0?a.vertexAttribIPointer(N,H,ce,ye,de):a.vertexAttribPointer(N,H,ce,re,ye,de)}function U(N,H,ce,re){C();const ye=re.attributes,de=ce.getAttributes(),Q=H.defaultAttributeValues;for(const j in de){const k=de[j];if(k.location>=0){let ue=ye[j];if(ue===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(ue=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(ue=N.instanceColor)),ue!==void 0){const he=ue.normalized,He=ue.itemSize,$e=e.get(ue);if($e===void 0)continue;const at=$e.buffer,R=$e.type,W=$e.bytesPerElement,me=R===a.INT||R===a.UNSIGNED_INT||ue.gpuType===Ug;if(ue.isInterleavedBufferAttribute){const fe=ue.data,De=fe.stride,Le=ue.offset;if(fe.isInstancedInterleavedBuffer){for(let Ve=0;Ve<k.locationSize;Ve++)x(k.location+Ve,fe.meshPerAttribute);N.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ve=0;Ve<k.locationSize;Ve++)S(k.location+Ve);a.bindBuffer(a.ARRAY_BUFFER,at);for(let Ve=0;Ve<k.locationSize;Ve++)O(k.location+Ve,He/k.locationSize,R,he,De*W,(Le+He/k.locationSize*Ve)*W,me)}else{if(ue.isInstancedBufferAttribute){for(let fe=0;fe<k.locationSize;fe++)x(k.location+fe,ue.meshPerAttribute);N.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let fe=0;fe<k.locationSize;fe++)S(k.location+fe);a.bindBuffer(a.ARRAY_BUFFER,at);for(let fe=0;fe<k.locationSize;fe++)O(k.location+fe,He/k.locationSize,R,he,He*W,He/k.locationSize*fe*W,me)}}else if(Q!==void 0){const he=Q[j];if(he!==void 0)switch(he.length){case 2:a.vertexAttrib2fv(k.location,he);break;case 3:a.vertexAttrib3fv(k.location,he);break;case 4:a.vertexAttrib4fv(k.location,he);break;default:a.vertexAttrib1fv(k.location,he)}}}}I()}function Z(){q();for(const N in s){const H=s[N];for(const ce in H){const re=H[ce];for(const ye in re)g(re[ye].object),delete re[ye];delete H[ce]}delete s[N]}}function G(N){if(s[N.id]===void 0)return;const H=s[N.id];for(const ce in H){const re=H[ce];for(const ye in re)g(re[ye].object),delete re[ye];delete H[ce]}delete s[N.id]}function z(N){for(const H in s){const ce=s[H];if(ce[N.id]===void 0)continue;const re=ce[N.id];for(const ye in re)g(re[ye].object),delete re[ye];delete ce[N.id]}}function q(){D(),d=!0,c!==l&&(c=l,m(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:q,resetDefaultState:D,dispose:Z,releaseStatesOfGeometry:G,releaseStatesOfProgram:z,initAttributes:C,enableAttribute:S,disableUnusedAttributes:I}}function Y2(a,e,n){let s;function l(m){s=m}function c(m,g){a.drawArrays(s,m,g),n.update(g,s,1)}function d(m,g,_){_!==0&&(a.drawArraysInstanced(s,m,g,_),n.update(g,s,_))}function h(m,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,g,0,_);let b=0;for(let A=0;A<_;A++)b+=g[A];n.update(b,s,1)}function p(m,g,_,y){if(_===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let A=0;A<m.length;A++)d(m[A],g[A],y[A]);else{b.multiDrawArraysInstancedWEBGL(s,m,0,g,0,y,0,_);let A=0;for(let C=0;C<_;C++)A+=g[C]*y[C];n.update(A,s,1)}}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function Z2(a,e,n,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");l=a.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(z){return!(z!==Zi&&s.convert(z)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(z){const q=z===Ac&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==Za&&s.convert(z)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Va&&!q)}function p(z){if(z==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=n.precision!==void 0?n.precision:"highp";const g=p(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const _=n.logarithmicDepthBuffer===!0,y=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),b=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),A=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=a.getParameter(a.MAX_TEXTURE_SIZE),S=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),x=a.getParameter(a.MAX_VERTEX_ATTRIBS),I=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),O=a.getParameter(a.MAX_VARYING_VECTORS),U=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),Z=A>0,G=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:_,reverseDepthBuffer:y,maxTextures:b,maxVertexTextures:A,maxTextureSize:C,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:I,maxVaryings:O,maxFragmentUniforms:U,vertexTextures:Z,maxSamples:G}}function K2(a){const e=this;let n=null,s=0,l=!1,c=!1;const d=new Is,h=new vt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,y){const b=_.length!==0||y||s!==0||l;return l=y,s=_.length,b},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,y){n=g(_,y,0)},this.setState=function(_,y,b){const A=_.clippingPlanes,C=_.clipIntersection,S=_.clipShadows,x=a.get(_);if(!l||A===null||A.length===0||c&&!S)c?g(null):m();else{const I=c?0:s,O=I*4;let U=x.clippingState||null;p.value=U,U=g(A,y,O,b);for(let Z=0;Z!==O;++Z)U[Z]=n[Z];x.clippingState=U,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=I}};function m(){p.value!==n&&(p.value=n,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(_,y,b,A){const C=_!==null?_.length:0;let S=null;if(C!==0){if(S=p.value,A!==!0||S===null){const x=b+C*4,I=y.matrixWorldInverse;h.getNormalMatrix(I),(S===null||S.length<x)&&(S=new Float32Array(x));for(let O=0,U=b;O!==C;++O,U+=4)d.copy(_[O]).applyMatrix4(I,h),d.normal.toArray(S,U),S[U+3]=d.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,S}}function Q2(a){let e=new WeakMap;function n(d,h){return h===Fm?d.mapping=tl:h===Hm&&(d.mapping=nl),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===Fm||h===Hm)if(e.has(d)){const p=e.get(d).texture;return n(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const m=new lC(p.height);return m.fromEquirectangularTexture(a,d),e.set(d,m),d.addEventListener("dispose",l),n(m.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}class jb extends kb{constructor(e=-1,n=1,s=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=s,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,s,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,d=s+e,h=l+n,p=l-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,d=c+m*this.view.width,h-=g*this.view.offsetY,p=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Go=4,Kx=[.125,.215,.35,.446,.526,.582],Tr=20,cm=new jb,Qx=new Nt;let um=null,fm=0,dm=0,hm=!1;const br=(1+Math.sqrt(5))/2,zo=1/br,Jx=[new ne(-br,zo,0),new ne(br,zo,0),new ne(-zo,0,br),new ne(zo,0,br),new ne(0,br,-zo),new ne(0,br,zo),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)];class $x{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,s=.1,l=100){um=this._renderer.getRenderTarget(),fm=this._renderer.getActiveCubeFace(),dm=this._renderer.getActiveMipmapLevel(),hm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,s,l,c),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(um,fm,dm),this._renderer.xr.enabled=hm,e.scissorTest=!1,bf(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===tl||e.mapping===nl?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),um=this._renderer.getRenderTarget(),fm=this._renderer.getActiveCubeFace(),dm=this._renderer.getActiveMipmapLevel(),hm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=n||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,s={magFilter:Yi,minFilter:Yi,generateMipmaps:!1,type:Ac,format:Zi,colorSpace:cl,depthBuffer:!1},l=eS(e,n,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eS(e,n,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J2(c)),this._blurMaterial=$2(c,e,n)}return l}_compileMaterial(e){const n=new ma(this._lodPlanes[0],e);this._renderer.compile(n,cm)}_sceneToCubeUV(e,n,s,l){const h=new Ni(90,1,n,s),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,_=g.autoClear,y=g.toneMapping;g.getClearColor(Qx),g.toneMapping=ks,g.autoClear=!1;const b=new zb({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1}),A=new ma(new wc,b);let C=!1;const S=e.background;S?S.isColor&&(b.color.copy(S),e.background=null,C=!0):(b.color.copy(Qx),C=!0);for(let x=0;x<6;x++){const I=x%3;I===0?(h.up.set(0,p[x],0),h.lookAt(m[x],0,0)):I===1?(h.up.set(0,0,p[x]),h.lookAt(0,m[x],0)):(h.up.set(0,p[x],0),h.lookAt(0,0,m[x]));const O=this._cubeSize;bf(l,I*O,x>2?O:0,O,O),g.setRenderTarget(l),C&&g.render(A,h),g.render(e,h)}A.geometry.dispose(),A.material.dispose(),g.toneMapping=y,g.autoClear=_,e.background=S}_textureToCubeUV(e,n){const s=this._renderer,l=e.mapping===tl||e.mapping===nl;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=nS()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tS());const c=l?this._cubemapMaterial:this._equirectMaterial,d=new ma(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=e;const p=this._cubeSize;bf(n,0,0,3*p,2*p),s.setRenderTarget(n),s.render(d,cm)}_applyPMREM(e){const n=this._renderer,s=n.autoClear;n.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const d=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=Jx[(l-c-1)%Jx.length];this._blur(e,c-1,c,d,h)}n.autoClear=s}_blur(e,n,s,l,c){const d=this._pingPongRenderTarget;this._halfBlur(e,d,n,s,l,"latitudinal",c),this._halfBlur(d,e,s,s,l,"longitudinal",c)}_halfBlur(e,n,s,l,c,d,h){const p=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,_=new ma(this._lodPlanes[l],m),y=m.uniforms,b=this._sizeLods[s]-1,A=isFinite(c)?Math.PI/(2*b):2*Math.PI/(2*Tr-1),C=c/A,S=isFinite(c)?1+Math.floor(g*C):Tr;S>Tr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Tr}`);const x=[];let I=0;for(let z=0;z<Tr;++z){const q=z/C,D=Math.exp(-q*q/2);x.push(D),z===0?I+=D:z<S&&(I+=2*D)}for(let z=0;z<x.length;z++)x[z]=x[z]/I;y.envMap.value=e.texture,y.samples.value=S,y.weights.value=x,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:O}=this;y.dTheta.value=A,y.mipInt.value=O-s;const U=this._sizeLods[l],Z=3*U*(l>O-Go?l-O+Go:0),G=4*(this._cubeSize-U);bf(n,Z,G,3*U,2*U),p.setRenderTarget(n),p.render(_,cm)}}function J2(a){const e=[],n=[],s=[];let l=a;const c=a-Go+1+Kx.length;for(let d=0;d<c;d++){const h=Math.pow(2,l);n.push(h);let p=1/h;d>a-Go?p=Kx[d-a+Go-1]:d===0&&(p=0),s.push(p);const m=1/(h-2),g=-m,_=1+m,y=[g,g,_,g,_,_,g,g,_,_,g,_],b=6,A=6,C=3,S=2,x=1,I=new Float32Array(C*A*b),O=new Float32Array(S*A*b),U=new Float32Array(x*A*b);for(let G=0;G<b;G++){const z=G%3*2/3-1,q=G>2?0:-1,D=[z,q,0,z+2/3,q,0,z+2/3,q+1,0,z,q,0,z+2/3,q+1,0,z,q+1,0];I.set(D,C*A*G),O.set(y,S*A*G);const N=[G,G,G,G,G,G];U.set(N,x*A*G)}const Z=new ea;Z.setAttribute("position",new Ji(I,C)),Z.setAttribute("uv",new Ji(O,S)),Z.setAttribute("faceIndex",new Ji(U,x)),e.push(Z),l>Go&&l--}return{lodPlanes:e,sizeLods:n,sigmas:s}}function eS(a,e,n){const s=new Nr(a,e,n);return s.texture.mapping=nd,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function bf(a,e,n,s,l){a.viewport.set(e,n,s,l),a.scissor.set(e,n,s,l)}function $2(a,e,n){const s=new Float32Array(Tr),l=new ne(0,1,0);return new Xs({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:kg(),fragmentShader:`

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
		`,blending:Hs,depthTest:!1,depthWrite:!1})}function tS(){return new Xs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kg(),fragmentShader:`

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
		`,blending:Hs,depthTest:!1,depthWrite:!1})}function nS(){return new Xs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hs,depthTest:!1,depthWrite:!1})}function kg(){return`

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
	`}function eN(a){let e=new WeakMap,n=null;function s(h){if(h&&h.isTexture){const p=h.mapping,m=p===Fm||p===Hm,g=p===tl||p===nl;if(m||g){let _=e.get(h);const y=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return n===null&&(n=new $x(a)),_=m?n.fromEquirectangular(h,_):n.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),_.texture;if(_!==void 0)return _.texture;{const b=h.image;return m&&b&&b.height>0||g&&b&&l(b)?(n===null&&(n=new $x(a)),_=m?n.fromEquirectangular(h):n.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),h.addEventListener("dispose",c),_.texture):null}}}return h}function l(h){let p=0;const m=6;for(let g=0;g<m;g++)h[g]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function tN(a){const e={};function n(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=a.getExtension(s)}return e[s]=l,l}return{has:function(s){return n(s)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(s){const l=n(s);return l===null&&fc("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function nN(a,e,n,s){const l={},c=new WeakMap;function d(_){const y=_.target;y.index!==null&&e.remove(y.index);for(const A in y.attributes)e.remove(y.attributes[A]);for(const A in y.morphAttributes){const C=y.morphAttributes[A];for(let S=0,x=C.length;S<x;S++)e.remove(C[S])}y.removeEventListener("dispose",d),delete l[y.id];const b=c.get(y);b&&(e.remove(b),c.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,n.memory.geometries--}function h(_,y){return l[y.id]===!0||(y.addEventListener("dispose",d),l[y.id]=!0,n.memory.geometries++),y}function p(_){const y=_.attributes;for(const A in y)e.update(y[A],a.ARRAY_BUFFER);const b=_.morphAttributes;for(const A in b){const C=b[A];for(let S=0,x=C.length;S<x;S++)e.update(C[S],a.ARRAY_BUFFER)}}function m(_){const y=[],b=_.index,A=_.attributes.position;let C=0;if(b!==null){const I=b.array;C=b.version;for(let O=0,U=I.length;O<U;O+=3){const Z=I[O+0],G=I[O+1],z=I[O+2];y.push(Z,G,G,z,z,Z)}}else if(A!==void 0){const I=A.array;C=A.version;for(let O=0,U=I.length/3-1;O<U;O+=3){const Z=O+0,G=O+1,z=O+2;y.push(Z,G,G,z,z,Z)}}else return;const S=new(Lb(y)?Fb:Bb)(y,1);S.version=C;const x=c.get(_);x&&e.remove(x),c.set(_,S)}function g(_){const y=c.get(_);if(y){const b=_.index;b!==null&&y.version<b.version&&m(_)}else m(_);return c.get(_)}return{get:h,update:p,getWireframeAttribute:g}}function iN(a,e,n){let s;function l(y){s=y}let c,d;function h(y){c=y.type,d=y.bytesPerElement}function p(y,b){a.drawElements(s,b,c,y*d),n.update(b,s,1)}function m(y,b,A){A!==0&&(a.drawElementsInstanced(s,b,c,y*d,A),n.update(b,s,A))}function g(y,b,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,b,0,c,y,0,A);let S=0;for(let x=0;x<A;x++)S+=b[x];n.update(S,s,1)}function _(y,b,A,C){if(A===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<y.length;x++)m(y[x]/d,b[x],C[x]);else{S.multiDrawElementsInstancedWEBGL(s,b,0,c,y,0,C,0,A);let x=0;for(let I=0;I<A;I++)x+=b[I]*C[I];n.update(x,s,1)}}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=_}function aN(a){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,d,h){switch(n.calls++,d){case a.TRIANGLES:n.triangles+=h*(c/3);break;case a.LINES:n.lines+=h*(c/2);break;case a.LINE_STRIP:n.lines+=h*(c-1);break;case a.LINE_LOOP:n.lines+=h*c;break;case a.POINTS:n.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:l,update:s}}function sN(a,e,n){const s=new WeakMap,l=new rn;function c(d,h,p){const m=d.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=g!==void 0?g.length:0;let y=s.get(h);if(y===void 0||y.count!==_){let N=function(){q.dispose(),s.delete(h),h.removeEventListener("dispose",N)};var b=N;y!==void 0&&y.texture.dispose();const A=h.morphAttributes.position!==void 0,C=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],I=h.morphAttributes.normal||[],O=h.morphAttributes.color||[];let U=0;A===!0&&(U=1),C===!0&&(U=2),S===!0&&(U=3);let Z=h.attributes.position.count*U,G=1;Z>e.maxTextureSize&&(G=Math.ceil(Z/e.maxTextureSize),Z=e.maxTextureSize);const z=new Float32Array(Z*G*4*_),q=new Ib(z,Z,G,_);q.type=Va,q.needsUpdate=!0;const D=U*4;for(let H=0;H<_;H++){const ce=x[H],re=I[H],ye=O[H],de=Z*G*4*H;for(let Q=0;Q<ce.count;Q++){const j=Q*D;A===!0&&(l.fromBufferAttribute(ce,Q),z[de+j+0]=l.x,z[de+j+1]=l.y,z[de+j+2]=l.z,z[de+j+3]=0),C===!0&&(l.fromBufferAttribute(re,Q),z[de+j+4]=l.x,z[de+j+5]=l.y,z[de+j+6]=l.z,z[de+j+7]=0),S===!0&&(l.fromBufferAttribute(ye,Q),z[de+j+8]=l.x,z[de+j+9]=l.y,z[de+j+10]=l.z,z[de+j+11]=ye.itemSize===4?l.w:1)}}y={count:_,texture:q,size:new ut(Z,G)},s.set(h,y),h.addEventListener("dispose",N)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(a,"morphTexture",d.morphTexture,n);else{let A=0;for(let S=0;S<m.length;S++)A+=m[S];const C=h.morphTargetsRelative?1:1-A;p.getUniforms().setValue(a,"morphTargetBaseInfluence",C),p.getUniforms().setValue(a,"morphTargetInfluences",m)}p.getUniforms().setValue(a,"morphTargetsTexture",y.texture,n),p.getUniforms().setValue(a,"morphTargetsTextureSize",y.size)}return{update:c}}function rN(a,e,n,s){let l=new WeakMap;function c(p){const m=s.render.frame,g=p.geometry,_=e.get(p,g);if(l.get(_)!==m&&(e.update(_),l.set(_,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==m&&(n.update(p.instanceMatrix,a.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,a.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return _}function d(){l=new WeakMap}function h(p){const m=p.target;m.removeEventListener("dispose",h),n.remove(m.instanceMatrix),m.instanceColor!==null&&n.remove(m.instanceColor)}return{update:c,dispose:d}}class Xb extends Wn{constructor(e,n,s,l,c,d,h,p,m,g=Wo){if(g!==Wo&&g!==al)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&g===Wo&&(s=Rr),s===void 0&&g===al&&(s=il),super(null,l,c,d,h,p,g,s,m),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=h!==void 0?h:Qi,this.minFilter=p!==void 0?p:Qi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const qb=new Wn,iS=new Xb(1,1),Wb=new Ib,Yb=new qw,Zb=new Vb,aS=[],sS=[],rS=new Float32Array(16),oS=new Float32Array(9),lS=new Float32Array(4);function fl(a,e,n){const s=a[0];if(s<=0||s>0)return a;const l=e*n;let c=aS[l];if(c===void 0&&(c=new Float32Array(l),aS[l]=c),e!==0){s.toArray(c,0);for(let d=1,h=0;d!==e;++d)h+=n,a[d].toArray(c,h)}return c}function yn(a,e){if(a.length!==e.length)return!1;for(let n=0,s=a.length;n<s;n++)if(a[n]!==e[n])return!1;return!0}function xn(a,e){for(let n=0,s=e.length;n<s;n++)a[n]=e[n]}function od(a,e){let n=sS[e];n===void 0&&(n=new Int32Array(e),sS[e]=n);for(let s=0;s!==e;++s)n[s]=a.allocateTextureUnit();return n}function oN(a,e){const n=this.cache;n[0]!==e&&(a.uniform1f(this.addr,e),n[0]=e)}function lN(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(yn(n,e))return;a.uniform2fv(this.addr,e),xn(n,e)}}function cN(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(yn(n,e))return;a.uniform3fv(this.addr,e),xn(n,e)}}function uN(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(yn(n,e))return;a.uniform4fv(this.addr,e),xn(n,e)}}function fN(a,e){const n=this.cache,s=e.elements;if(s===void 0){if(yn(n,e))return;a.uniformMatrix2fv(this.addr,!1,e),xn(n,e)}else{if(yn(n,s))return;lS.set(s),a.uniformMatrix2fv(this.addr,!1,lS),xn(n,s)}}function dN(a,e){const n=this.cache,s=e.elements;if(s===void 0){if(yn(n,e))return;a.uniformMatrix3fv(this.addr,!1,e),xn(n,e)}else{if(yn(n,s))return;oS.set(s),a.uniformMatrix3fv(this.addr,!1,oS),xn(n,s)}}function hN(a,e){const n=this.cache,s=e.elements;if(s===void 0){if(yn(n,e))return;a.uniformMatrix4fv(this.addr,!1,e),xn(n,e)}else{if(yn(n,s))return;rS.set(s),a.uniformMatrix4fv(this.addr,!1,rS),xn(n,s)}}function pN(a,e){const n=this.cache;n[0]!==e&&(a.uniform1i(this.addr,e),n[0]=e)}function mN(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(yn(n,e))return;a.uniform2iv(this.addr,e),xn(n,e)}}function gN(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(yn(n,e))return;a.uniform3iv(this.addr,e),xn(n,e)}}function _N(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(yn(n,e))return;a.uniform4iv(this.addr,e),xn(n,e)}}function vN(a,e){const n=this.cache;n[0]!==e&&(a.uniform1ui(this.addr,e),n[0]=e)}function yN(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(yn(n,e))return;a.uniform2uiv(this.addr,e),xn(n,e)}}function xN(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(yn(n,e))return;a.uniform3uiv(this.addr,e),xn(n,e)}}function SN(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(yn(n,e))return;a.uniform4uiv(this.addr,e),xn(n,e)}}function bN(a,e,n){const s=this.cache,l=n.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l);let c;this.type===a.SAMPLER_2D_SHADOW?(iS.compareFunction=Db,c=iS):c=qb,n.setTexture2D(e||c,l)}function EN(a,e,n){const s=this.cache,l=n.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),n.setTexture3D(e||Yb,l)}function MN(a,e,n){const s=this.cache,l=n.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),n.setTextureCube(e||Zb,l)}function TN(a,e,n){const s=this.cache,l=n.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),n.setTexture2DArray(e||Wb,l)}function AN(a){switch(a){case 5126:return oN;case 35664:return lN;case 35665:return cN;case 35666:return uN;case 35674:return fN;case 35675:return dN;case 35676:return hN;case 5124:case 35670:return pN;case 35667:case 35671:return mN;case 35668:case 35672:return gN;case 35669:case 35673:return _N;case 5125:return vN;case 36294:return yN;case 36295:return xN;case 36296:return SN;case 35678:case 36198:case 36298:case 36306:case 35682:return bN;case 35679:case 36299:case 36307:return EN;case 35680:case 36300:case 36308:case 36293:return MN;case 36289:case 36303:case 36311:case 36292:return TN}}function wN(a,e){a.uniform1fv(this.addr,e)}function CN(a,e){const n=fl(e,this.size,2);a.uniform2fv(this.addr,n)}function RN(a,e){const n=fl(e,this.size,3);a.uniform3fv(this.addr,n)}function NN(a,e){const n=fl(e,this.size,4);a.uniform4fv(this.addr,n)}function DN(a,e){const n=fl(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,n)}function UN(a,e){const n=fl(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,n)}function LN(a,e){const n=fl(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,n)}function ON(a,e){a.uniform1iv(this.addr,e)}function IN(a,e){a.uniform2iv(this.addr,e)}function PN(a,e){a.uniform3iv(this.addr,e)}function zN(a,e){a.uniform4iv(this.addr,e)}function BN(a,e){a.uniform1uiv(this.addr,e)}function FN(a,e){a.uniform2uiv(this.addr,e)}function HN(a,e){a.uniform3uiv(this.addr,e)}function kN(a,e){a.uniform4uiv(this.addr,e)}function VN(a,e,n){const s=this.cache,l=e.length,c=od(n,l);yn(s,c)||(a.uniform1iv(this.addr,c),xn(s,c));for(let d=0;d!==l;++d)n.setTexture2D(e[d]||qb,c[d])}function GN(a,e,n){const s=this.cache,l=e.length,c=od(n,l);yn(s,c)||(a.uniform1iv(this.addr,c),xn(s,c));for(let d=0;d!==l;++d)n.setTexture3D(e[d]||Yb,c[d])}function jN(a,e,n){const s=this.cache,l=e.length,c=od(n,l);yn(s,c)||(a.uniform1iv(this.addr,c),xn(s,c));for(let d=0;d!==l;++d)n.setTextureCube(e[d]||Zb,c[d])}function XN(a,e,n){const s=this.cache,l=e.length,c=od(n,l);yn(s,c)||(a.uniform1iv(this.addr,c),xn(s,c));for(let d=0;d!==l;++d)n.setTexture2DArray(e[d]||Wb,c[d])}function qN(a){switch(a){case 5126:return wN;case 35664:return CN;case 35665:return RN;case 35666:return NN;case 35674:return DN;case 35675:return UN;case 35676:return LN;case 5124:case 35670:return ON;case 35667:case 35671:return IN;case 35668:case 35672:return PN;case 35669:case 35673:return zN;case 5125:return BN;case 36294:return FN;case 36295:return HN;case 36296:return kN;case 35678:case 36198:case 36298:case 36306:case 35682:return VN;case 35679:case 36299:case 36307:return GN;case 35680:case 36300:case 36308:case 36293:return jN;case 36289:case 36303:case 36311:case 36292:return XN}}class WN{constructor(e,n,s){this.id=e,this.addr=s,this.cache=[],this.type=n.type,this.setValue=AN(n.type)}}class YN{constructor(e,n,s){this.id=e,this.addr=s,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=qN(n.type)}}class ZN{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,s){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const h=l[c];h.setValue(e,n[h.id],s)}}}const pm=/(\w+)(\])?(\[|\.)?/g;function cS(a,e){a.seq.push(e),a.map[e.id]=e}function KN(a,e,n){const s=a.name,l=s.length;for(pm.lastIndex=0;;){const c=pm.exec(s),d=pm.lastIndex;let h=c[1];const p=c[2]==="]",m=c[3];if(p&&(h=h|0),m===void 0||m==="["&&d+2===l){cS(n,m===void 0?new WN(h,a,e):new YN(h,a,e));break}else{let _=n.map[h];_===void 0&&(_=new ZN(h),cS(n,_)),n=_}}}class Bf{constructor(e,n){this.seq=[],this.map={};const s=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(n,l),d=e.getUniformLocation(n,c.name);KN(c,d,this)}}setValue(e,n,s,l){const c=this.map[n];c!==void 0&&c.setValue(e,s,l)}setOptional(e,n,s){const l=n[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,n,s,l){for(let c=0,d=n.length;c!==d;++c){const h=n[c],p=s[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,n){const s=[];for(let l=0,c=e.length;l!==c;++l){const d=e[l];d.id in n&&s.push(d)}return s}}function uS(a,e,n){const s=a.createShader(e);return a.shaderSource(s,n),a.compileShader(s),s}const QN=37297;let JN=0;function $N(a,e){const n=a.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,n.length);for(let d=l;d<c;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${n[d]}`)}return s.join(`
`)}const fS=new vt;function eD(a){Lt._getMatrix(fS,Lt.workingColorSpace,a);const e=`mat3( ${fS.elements.map(n=>n.toFixed(4))} )`;switch(Lt.getTransfer(a)){case id:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function dS(a,e,n){const s=a.getShaderParameter(e,a.COMPILE_STATUS),l=a.getShaderInfoLog(e).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return n.toUpperCase()+`

`+l+`

`+$N(a.getShaderSource(e),d)}else return l}function tD(a,e){const n=eD(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function nD(a,e){let n;switch(e){case aw:n="Linear";break;case sw:n="Reinhard";break;case rw:n="Cineon";break;case ow:n="ACESFilmic";break;case cw:n="AgX";break;case uw:n="Neutral";break;case lw:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+a+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Ef=new ne;function iD(){Lt.getLuminanceCoefficients(Ef);const a=Ef.x.toFixed(4),e=Ef.y.toFixed(4),n=Ef.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aD(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dc).join(`
`)}function sD(a){const e=[];for(const n in a){const s=a[n];s!==!1&&e.push("#define "+n+" "+s)}return e.join(`
`)}function rD(a,e){const n={},s=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=a.getActiveAttrib(e,l),d=c.name;let h=1;c.type===a.FLOAT_MAT2&&(h=2),c.type===a.FLOAT_MAT3&&(h=3),c.type===a.FLOAT_MAT4&&(h=4),n[d]={type:c.type,location:a.getAttribLocation(e,d),locationSize:h}}return n}function dc(a){return a!==""}function hS(a,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pS(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const oD=/^[ \t]*#include +<([\w\d./]+)>/gm;function gg(a){return a.replace(oD,cD)}const lD=new Map;function cD(a,e){let n=yt[e];if(n===void 0){const s=lD.get(e);if(s!==void 0)n=yt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return gg(n)}const uD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mS(a){return a.replace(uD,fD)}function fD(a,e,n,s){let l="";for(let c=parseInt(e);c<parseInt(n);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function gS(a){let e=`precision ${a.precision} float;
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
#define LOW_PRECISION`),e}function dD(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===_b?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===zA?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Fa&&(e="SHADOWMAP_TYPE_VSM"),e}function hD(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case tl:case nl:e="ENVMAP_TYPE_CUBE";break;case nd:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pD(a){let e="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case nl:e="ENVMAP_MODE_REFRACTION";break}return e}function mD(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case vb:e="ENVMAP_BLENDING_MULTIPLY";break;case nw:e="ENVMAP_BLENDING_MIX";break;case iw:e="ENVMAP_BLENDING_ADD";break}return e}function gD(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:s,maxMip:n}}function _D(a,e,n,s){const l=a.getContext(),c=n.defines;let d=n.vertexShader,h=n.fragmentShader;const p=dD(n),m=hD(n),g=pD(n),_=mD(n),y=gD(n),b=aD(n),A=sD(c),C=l.createProgram();let S,x,I=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,A].filter(dc).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,A].filter(dc).join(`
`),x.length>0&&(x+=`
`)):(S=[gS(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,A,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dc).join(`
`),x=[gS(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,A,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+g:"",n.envMap?"#define "+_:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ks?"#define TONE_MAPPING":"",n.toneMapping!==ks?yt.tonemapping_pars_fragment:"",n.toneMapping!==ks?nD("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,tD("linearToOutputTexel",n.outputColorSpace),iD(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(dc).join(`
`)),d=gg(d),d=hS(d,n),d=pS(d,n),h=gg(h),h=hS(h,n),h=pS(h,n),d=mS(d),h=mS(h),n.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,S=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",n.glslVersion===Cx?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Cx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const O=I+S+d,U=I+x+h,Z=uS(l,l.VERTEX_SHADER,O),G=uS(l,l.FRAGMENT_SHADER,U);l.attachShader(C,Z),l.attachShader(C,G),n.index0AttributeName!==void 0?l.bindAttribLocation(C,0,n.index0AttributeName):n.morphTargets===!0&&l.bindAttribLocation(C,0,"position"),l.linkProgram(C);function z(H){if(a.debug.checkShaderErrors){const ce=l.getProgramInfoLog(C).trim(),re=l.getShaderInfoLog(Z).trim(),ye=l.getShaderInfoLog(G).trim();let de=!0,Q=!0;if(l.getProgramParameter(C,l.LINK_STATUS)===!1)if(de=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(l,C,Z,G);else{const j=dS(l,Z,"vertex"),k=dS(l,G,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(C,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+ce+`
`+j+`
`+k)}else ce!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ce):(re===""||ye==="")&&(Q=!1);Q&&(H.diagnostics={runnable:de,programLog:ce,vertexShader:{log:re,prefix:S},fragmentShader:{log:ye,prefix:x}})}l.deleteShader(Z),l.deleteShader(G),q=new Bf(l,C),D=rD(l,C)}let q;this.getUniforms=function(){return q===void 0&&z(this),q};let D;this.getAttributes=function(){return D===void 0&&z(this),D};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=l.getProgramParameter(C,QN)),N},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(C),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=JN++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=Z,this.fragmentShader=G,this}let vD=0;class yD{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(n),c=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const s of n)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let s=n.get(e);return s===void 0&&(s=new Set,n.set(e,s)),s}_getShaderStage(e){const n=this.shaderCache;let s=n.get(e);return s===void 0&&(s=new xD(e),n.set(e,s)),s}}class xD{constructor(e){this.id=vD++,this.code=e,this.usedTimes=0}}function SD(a,e,n,s,l,c,d){const h=new Fg,p=new yD,m=new Set,g=[],_=l.logarithmicDepthBuffer,y=l.vertexTextures;let b=l.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(D){return m.add(D),D===0?"uv":`uv${D}`}function S(D,N,H,ce,re){const ye=ce.fog,de=re.geometry,Q=D.isMeshStandardMaterial?ce.environment:null,j=(D.isMeshStandardMaterial?n:e).get(D.envMap||Q),k=j&&j.mapping===nd?j.image.height:null,ue=A[D.type];D.precision!==null&&(b=l.getMaxPrecision(D.precision),b!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",b,"instead."));const he=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,He=he!==void 0?he.length:0;let $e=0;de.morphAttributes.position!==void 0&&($e=1),de.morphAttributes.normal!==void 0&&($e=2),de.morphAttributes.color!==void 0&&($e=3);let at,R,W,me;if(ue){const Et=pa[ue];at=Et.vertexShader,R=Et.fragmentShader}else at=D.vertexShader,R=D.fragmentShader,p.update(D),W=p.getVertexShaderID(D),me=p.getFragmentShaderID(D);const fe=a.getRenderTarget(),De=a.state.buffers.depth.getReversed(),Le=re.isInstancedMesh===!0,Ve=re.isBatchedMesh===!0,we=!!D.map,Ue=!!D.matcap,xt=!!j,K=!!D.aoMap,Kt=!!D.lightMap,rt=!!D.bumpMap,tt=!!D.normalMap,Pe=!!D.displacementMap,pt=!!D.emissiveMap,Ke=!!D.metalnessMap,L=!!D.roughnessMap,w=D.anisotropy>0,ae=D.clearcoat>0,ve=D.dispersion>0,be=D.iridescence>0,ge=D.sheen>0,Ze=D.transmission>0,ze=w&&!!D.anisotropyMap,Re=ae&&!!D.clearcoatMap,mt=ae&&!!D.clearcoatNormalMap,Te=ae&&!!D.clearcoatRoughnessMap,Se=be&&!!D.iridescenceMap,ke=be&&!!D.iridescenceThicknessMap,Xe=ge&&!!D.sheenColorMap,Me=ge&&!!D.sheenRoughnessMap,ct=!!D.specularMap,st=!!D.specularColorMap,Ct=!!D.specularIntensityMap,F=Ze&&!!D.transmissionMap,Ne=Ze&&!!D.thicknessMap,le=!!D.gradientMap,xe=!!D.alphaMap,Oe=D.alphaTest>0,Fe=!!D.alphaHash,ot=!!D.extensions;let Xt=ks;D.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Xt=a.toneMapping);const nn={shaderID:ue,shaderType:D.type,shaderName:D.name,vertexShader:at,fragmentShader:R,defines:D.defines,customVertexShaderID:W,customFragmentShaderID:me,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:b,batching:Ve,batchingColor:Ve&&re._colorsTexture!==null,instancing:Le,instancingColor:Le&&re.instanceColor!==null,instancingMorph:Le&&re.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:fe===null?a.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:cl,alphaToCoverage:!!D.alphaToCoverage,map:we,matcap:Ue,envMap:xt,envMapMode:xt&&j.mapping,envMapCubeUVHeight:k,aoMap:K,lightMap:Kt,bumpMap:rt,normalMap:tt,displacementMap:y&&Pe,emissiveMap:pt,normalMapObjectSpace:tt&&D.normalMapType===pw,normalMapTangentSpace:tt&&D.normalMapType===Nb,metalnessMap:Ke,roughnessMap:L,anisotropy:w,anisotropyMap:ze,clearcoat:ae,clearcoatMap:Re,clearcoatNormalMap:mt,clearcoatRoughnessMap:Te,dispersion:ve,iridescence:be,iridescenceMap:Se,iridescenceThicknessMap:ke,sheen:ge,sheenColorMap:Xe,sheenRoughnessMap:Me,specularMap:ct,specularColorMap:st,specularIntensityMap:Ct,transmission:Ze,transmissionMap:F,thicknessMap:Ne,gradientMap:le,opaque:D.transparent===!1&&D.blending===qo&&D.alphaToCoverage===!1,alphaMap:xe,alphaTest:Oe,alphaHash:Fe,combine:D.combine,mapUv:we&&C(D.map.channel),aoMapUv:K&&C(D.aoMap.channel),lightMapUv:Kt&&C(D.lightMap.channel),bumpMapUv:rt&&C(D.bumpMap.channel),normalMapUv:tt&&C(D.normalMap.channel),displacementMapUv:Pe&&C(D.displacementMap.channel),emissiveMapUv:pt&&C(D.emissiveMap.channel),metalnessMapUv:Ke&&C(D.metalnessMap.channel),roughnessMapUv:L&&C(D.roughnessMap.channel),anisotropyMapUv:ze&&C(D.anisotropyMap.channel),clearcoatMapUv:Re&&C(D.clearcoatMap.channel),clearcoatNormalMapUv:mt&&C(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&C(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&C(D.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&C(D.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&C(D.sheenColorMap.channel),sheenRoughnessMapUv:Me&&C(D.sheenRoughnessMap.channel),specularMapUv:ct&&C(D.specularMap.channel),specularColorMapUv:st&&C(D.specularColorMap.channel),specularIntensityMapUv:Ct&&C(D.specularIntensityMap.channel),transmissionMapUv:F&&C(D.transmissionMap.channel),thicknessMapUv:Ne&&C(D.thicknessMap.channel),alphaMapUv:xe&&C(D.alphaMap.channel),vertexTangents:!!de.attributes.tangent&&(tt||w),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,pointsUvs:re.isPoints===!0&&!!de.attributes.uv&&(we||xe),fog:!!ye,useFog:D.fog===!0,fogExp2:!!ye&&ye.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:De,skinning:re.isSkinnedMesh===!0,morphTargets:de.morphAttributes.position!==void 0,morphNormals:de.morphAttributes.normal!==void 0,morphColors:de.morphAttributes.color!==void 0,morphTargetsCount:He,morphTextureStride:$e,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:D.dithering,shadowMapEnabled:a.shadowMap.enabled&&H.length>0,shadowMapType:a.shadowMap.type,toneMapping:Xt,decodeVideoTexture:we&&D.map.isVideoTexture===!0&&Lt.getTransfer(D.map.colorSpace)===Gt,decodeVideoTextureEmissive:pt&&D.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(D.emissiveMap.colorSpace)===Gt,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Ha,flipSided:D.side===ni,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:ot&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&D.extensions.multiDraw===!0||Ve)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return nn.vertexUv1s=m.has(1),nn.vertexUv2s=m.has(2),nn.vertexUv3s=m.has(3),m.clear(),nn}function x(D){const N=[];if(D.shaderID?N.push(D.shaderID):(N.push(D.customVertexShaderID),N.push(D.customFragmentShaderID)),D.defines!==void 0)for(const H in D.defines)N.push(H),N.push(D.defines[H]);return D.isRawShaderMaterial===!1&&(I(N,D),O(N,D),N.push(a.outputColorSpace)),N.push(D.customProgramCacheKey),N.join()}function I(D,N){D.push(N.precision),D.push(N.outputColorSpace),D.push(N.envMapMode),D.push(N.envMapCubeUVHeight),D.push(N.mapUv),D.push(N.alphaMapUv),D.push(N.lightMapUv),D.push(N.aoMapUv),D.push(N.bumpMapUv),D.push(N.normalMapUv),D.push(N.displacementMapUv),D.push(N.emissiveMapUv),D.push(N.metalnessMapUv),D.push(N.roughnessMapUv),D.push(N.anisotropyMapUv),D.push(N.clearcoatMapUv),D.push(N.clearcoatNormalMapUv),D.push(N.clearcoatRoughnessMapUv),D.push(N.iridescenceMapUv),D.push(N.iridescenceThicknessMapUv),D.push(N.sheenColorMapUv),D.push(N.sheenRoughnessMapUv),D.push(N.specularMapUv),D.push(N.specularColorMapUv),D.push(N.specularIntensityMapUv),D.push(N.transmissionMapUv),D.push(N.thicknessMapUv),D.push(N.combine),D.push(N.fogExp2),D.push(N.sizeAttenuation),D.push(N.morphTargetsCount),D.push(N.morphAttributeCount),D.push(N.numDirLights),D.push(N.numPointLights),D.push(N.numSpotLights),D.push(N.numSpotLightMaps),D.push(N.numHemiLights),D.push(N.numRectAreaLights),D.push(N.numDirLightShadows),D.push(N.numPointLightShadows),D.push(N.numSpotLightShadows),D.push(N.numSpotLightShadowsWithMaps),D.push(N.numLightProbes),D.push(N.shadowMapType),D.push(N.toneMapping),D.push(N.numClippingPlanes),D.push(N.numClipIntersection),D.push(N.depthPacking)}function O(D,N){h.disableAll(),N.supportsVertexTextures&&h.enable(0),N.instancing&&h.enable(1),N.instancingColor&&h.enable(2),N.instancingMorph&&h.enable(3),N.matcap&&h.enable(4),N.envMap&&h.enable(5),N.normalMapObjectSpace&&h.enable(6),N.normalMapTangentSpace&&h.enable(7),N.clearcoat&&h.enable(8),N.iridescence&&h.enable(9),N.alphaTest&&h.enable(10),N.vertexColors&&h.enable(11),N.vertexAlphas&&h.enable(12),N.vertexUv1s&&h.enable(13),N.vertexUv2s&&h.enable(14),N.vertexUv3s&&h.enable(15),N.vertexTangents&&h.enable(16),N.anisotropy&&h.enable(17),N.alphaHash&&h.enable(18),N.batching&&h.enable(19),N.dispersion&&h.enable(20),N.batchingColor&&h.enable(21),D.push(h.mask),h.disableAll(),N.fog&&h.enable(0),N.useFog&&h.enable(1),N.flatShading&&h.enable(2),N.logarithmicDepthBuffer&&h.enable(3),N.reverseDepthBuffer&&h.enable(4),N.skinning&&h.enable(5),N.morphTargets&&h.enable(6),N.morphNormals&&h.enable(7),N.morphColors&&h.enable(8),N.premultipliedAlpha&&h.enable(9),N.shadowMapEnabled&&h.enable(10),N.doubleSided&&h.enable(11),N.flipSided&&h.enable(12),N.useDepthPacking&&h.enable(13),N.dithering&&h.enable(14),N.transmission&&h.enable(15),N.sheen&&h.enable(16),N.opaque&&h.enable(17),N.pointsUvs&&h.enable(18),N.decodeVideoTexture&&h.enable(19),N.decodeVideoTextureEmissive&&h.enable(20),N.alphaToCoverage&&h.enable(21),D.push(h.mask)}function U(D){const N=A[D.type];let H;if(N){const ce=pa[N];H=aC.clone(ce.uniforms)}else H=D.uniforms;return H}function Z(D,N){let H;for(let ce=0,re=g.length;ce<re;ce++){const ye=g[ce];if(ye.cacheKey===N){H=ye,++H.usedTimes;break}}return H===void 0&&(H=new _D(a,N,D,c),g.push(H)),H}function G(D){if(--D.usedTimes===0){const N=g.indexOf(D);g[N]=g[g.length-1],g.pop(),D.destroy()}}function z(D){p.remove(D)}function q(){p.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:U,acquireProgram:Z,releaseProgram:G,releaseShaderCache:z,programs:g,dispose:q}}function bD(){let a=new WeakMap;function e(d){return a.has(d)}function n(d){let h=a.get(d);return h===void 0&&(h={},a.set(d,h)),h}function s(d){a.delete(d)}function l(d,h,p){a.get(d)[h]=p}function c(){a=new WeakMap}return{has:e,get:n,remove:s,update:l,dispose:c}}function ED(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function _S(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function vS(){const a=[];let e=0;const n=[],s=[],l=[];function c(){e=0,n.length=0,s.length=0,l.length=0}function d(_,y,b,A,C,S){let x=a[e];return x===void 0?(x={id:_.id,object:_,geometry:y,material:b,groupOrder:A,renderOrder:_.renderOrder,z:C,group:S},a[e]=x):(x.id=_.id,x.object=_,x.geometry=y,x.material=b,x.groupOrder=A,x.renderOrder=_.renderOrder,x.z=C,x.group=S),e++,x}function h(_,y,b,A,C,S){const x=d(_,y,b,A,C,S);b.transmission>0?s.push(x):b.transparent===!0?l.push(x):n.push(x)}function p(_,y,b,A,C,S){const x=d(_,y,b,A,C,S);b.transmission>0?s.unshift(x):b.transparent===!0?l.unshift(x):n.unshift(x)}function m(_,y){n.length>1&&n.sort(_||ED),s.length>1&&s.sort(y||_S),l.length>1&&l.sort(y||_S)}function g(){for(let _=e,y=a.length;_<y;_++){const b=a[_];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:n,transmissive:s,transparent:l,init:c,push:h,unshift:p,finish:g,sort:m}}function MD(){let a=new WeakMap;function e(s,l){const c=a.get(s);let d;return c===void 0?(d=new vS,a.set(s,[d])):l>=c.length?(d=new vS,c.push(d)):d=c[l],d}function n(){a=new WeakMap}return{get:e,dispose:n}}function TD(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new ne,color:new Nt};break;case"SpotLight":n={position:new ne,direction:new ne,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ne,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ne,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":n={color:new Nt,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return a[e.id]=n,n}}}function AD(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=n,n}}}let wD=0;function CD(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function RD(a){const e=new TD,n=AD(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new ne);const l=new ne,c=new $t,d=new $t;function h(m){let g=0,_=0,y=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let b=0,A=0,C=0,S=0,x=0,I=0,O=0,U=0,Z=0,G=0,z=0;m.sort(CD);for(let D=0,N=m.length;D<N;D++){const H=m[D],ce=H.color,re=H.intensity,ye=H.distance,de=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)g+=ce.r*re,_+=ce.g*re,y+=ce.b*re;else if(H.isLightProbe){for(let Q=0;Q<9;Q++)s.probe[Q].addScaledVector(H.sh.coefficients[Q],re);z++}else if(H.isDirectionalLight){const Q=e.get(H);if(Q.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const j=H.shadow,k=n.get(H);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,s.directionalShadow[b]=k,s.directionalShadowMap[b]=de,s.directionalShadowMatrix[b]=H.shadow.matrix,I++}s.directional[b]=Q,b++}else if(H.isSpotLight){const Q=e.get(H);Q.position.setFromMatrixPosition(H.matrixWorld),Q.color.copy(ce).multiplyScalar(re),Q.distance=ye,Q.coneCos=Math.cos(H.angle),Q.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),Q.decay=H.decay,s.spot[C]=Q;const j=H.shadow;if(H.map&&(s.spotLightMap[Z]=H.map,Z++,j.updateMatrices(H),H.castShadow&&G++),s.spotLightMatrix[C]=j.matrix,H.castShadow){const k=n.get(H);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,s.spotShadow[C]=k,s.spotShadowMap[C]=de,U++}C++}else if(H.isRectAreaLight){const Q=e.get(H);Q.color.copy(ce).multiplyScalar(re),Q.halfWidth.set(H.width*.5,0,0),Q.halfHeight.set(0,H.height*.5,0),s.rectArea[S]=Q,S++}else if(H.isPointLight){const Q=e.get(H);if(Q.color.copy(H.color).multiplyScalar(H.intensity),Q.distance=H.distance,Q.decay=H.decay,H.castShadow){const j=H.shadow,k=n.get(H);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,k.shadowCameraNear=j.camera.near,k.shadowCameraFar=j.camera.far,s.pointShadow[A]=k,s.pointShadowMap[A]=de,s.pointShadowMatrix[A]=H.shadow.matrix,O++}s.point[A]=Q,A++}else if(H.isHemisphereLight){const Q=e.get(H);Q.skyColor.copy(H.color).multiplyScalar(re),Q.groundColor.copy(H.groundColor).multiplyScalar(re),s.hemi[x]=Q,x++}}S>0&&(a.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ge.LTC_FLOAT_1,s.rectAreaLTC2=Ge.LTC_FLOAT_2):(s.rectAreaLTC1=Ge.LTC_HALF_1,s.rectAreaLTC2=Ge.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=_,s.ambient[2]=y;const q=s.hash;(q.directionalLength!==b||q.pointLength!==A||q.spotLength!==C||q.rectAreaLength!==S||q.hemiLength!==x||q.numDirectionalShadows!==I||q.numPointShadows!==O||q.numSpotShadows!==U||q.numSpotMaps!==Z||q.numLightProbes!==z)&&(s.directional.length=b,s.spot.length=C,s.rectArea.length=S,s.point.length=A,s.hemi.length=x,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=I,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=U+Z-G,s.spotLightMap.length=Z,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=z,q.directionalLength=b,q.pointLength=A,q.spotLength=C,q.rectAreaLength=S,q.hemiLength=x,q.numDirectionalShadows=I,q.numPointShadows=O,q.numSpotShadows=U,q.numSpotMaps=Z,q.numLightProbes=z,s.version=wD++)}function p(m,g){let _=0,y=0,b=0,A=0,C=0;const S=g.matrixWorldInverse;for(let x=0,I=m.length;x<I;x++){const O=m[x];if(O.isDirectionalLight){const U=s.directional[_];U.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),_++}else if(O.isSpotLight){const U=s.spot[b];U.position.setFromMatrixPosition(O.matrixWorld),U.position.applyMatrix4(S),U.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),b++}else if(O.isRectAreaLight){const U=s.rectArea[A];U.position.setFromMatrixPosition(O.matrixWorld),U.position.applyMatrix4(S),d.identity(),c.copy(O.matrixWorld),c.premultiply(S),d.extractRotation(c),U.halfWidth.set(O.width*.5,0,0),U.halfHeight.set(0,O.height*.5,0),U.halfWidth.applyMatrix4(d),U.halfHeight.applyMatrix4(d),A++}else if(O.isPointLight){const U=s.point[y];U.position.setFromMatrixPosition(O.matrixWorld),U.position.applyMatrix4(S),y++}else if(O.isHemisphereLight){const U=s.hemi[C];U.direction.setFromMatrixPosition(O.matrixWorld),U.direction.transformDirection(S),C++}}}return{setup:h,setupView:p,state:s}}function yS(a){const e=new RD(a),n=[],s=[];function l(g){m.camera=g,n.length=0,s.length=0}function c(g){n.push(g)}function d(g){s.push(g)}function h(){e.setup(n)}function p(g){e.setupView(n,g)}const m={lightsArray:n,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:d}}function ND(a){let e=new WeakMap;function n(l,c=0){const d=e.get(l);let h;return d===void 0?(h=new yS(a),e.set(l,[h])):c>=d.length?(h=new yS(a),d.push(h)):h=d[c],h}function s(){e=new WeakMap}return{get:n,dispose:s}}class DD extends Ir{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class UD extends Ir{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const LD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OD=`uniform sampler2D shadow_pass;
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
}`;function ID(a,e,n){let s=new Hg;const l=new ut,c=new ut,d=new rn,h=new DD({depthPacking:hw}),p=new UD,m={},g=n.maxTextureSize,_={[js]:ni,[ni]:js,[Ha]:Ha},y=new Xs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:LD,fragmentShader:OD}),b=y.clone();b.defines.HORIZONTAL_PASS=1;const A=new ea;A.setAttribute("position",new Ji(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new ma(A,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_b;let x=this.type;this.render=function(G,z,q){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||G.length===0)return;const D=a.getRenderTarget(),N=a.getActiveCubeFace(),H=a.getActiveMipmapLevel(),ce=a.state;ce.setBlending(Hs),ce.buffers.color.setClear(1,1,1,1),ce.buffers.depth.setTest(!0),ce.setScissorTest(!1);const re=x!==Fa&&this.type===Fa,ye=x===Fa&&this.type!==Fa;for(let de=0,Q=G.length;de<Q;de++){const j=G[de],k=j.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;l.copy(k.mapSize);const ue=k.getFrameExtents();if(l.multiply(ue),c.copy(k.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/ue.x),l.x=c.x*ue.x,k.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/ue.y),l.y=c.y*ue.y,k.mapSize.y=c.y)),k.map===null||re===!0||ye===!0){const He=this.type!==Fa?{minFilter:Qi,magFilter:Qi}:{};k.map!==null&&k.map.dispose(),k.map=new Nr(l.x,l.y,He),k.map.texture.name=j.name+".shadowMap",k.camera.updateProjectionMatrix()}a.setRenderTarget(k.map),a.clear();const he=k.getViewportCount();for(let He=0;He<he;He++){const $e=k.getViewport(He);d.set(c.x*$e.x,c.y*$e.y,c.x*$e.z,c.y*$e.w),ce.viewport(d),k.updateMatrices(j,He),s=k.getFrustum(),U(z,q,k.camera,j,this.type)}k.isPointLightShadow!==!0&&this.type===Fa&&I(k,q),k.needsUpdate=!1}x=this.type,S.needsUpdate=!1,a.setRenderTarget(D,N,H)};function I(G,z){const q=e.update(C);y.defines.VSM_SAMPLES!==G.blurSamples&&(y.defines.VSM_SAMPLES=G.blurSamples,b.defines.VSM_SAMPLES=G.blurSamples,y.needsUpdate=!0,b.needsUpdate=!0),G.mapPass===null&&(G.mapPass=new Nr(l.x,l.y)),y.uniforms.shadow_pass.value=G.map.texture,y.uniforms.resolution.value=G.mapSize,y.uniforms.radius.value=G.radius,a.setRenderTarget(G.mapPass),a.clear(),a.renderBufferDirect(z,null,q,y,C,null),b.uniforms.shadow_pass.value=G.mapPass.texture,b.uniforms.resolution.value=G.mapSize,b.uniforms.radius.value=G.radius,a.setRenderTarget(G.map),a.clear(),a.renderBufferDirect(z,null,q,b,C,null)}function O(G,z,q,D){let N=null;const H=q.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(H!==void 0)N=H;else if(N=q.isPointLight===!0?p:h,a.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const ce=N.uuid,re=z.uuid;let ye=m[ce];ye===void 0&&(ye={},m[ce]=ye);let de=ye[re];de===void 0&&(de=N.clone(),ye[re]=de,z.addEventListener("dispose",Z)),N=de}if(N.visible=z.visible,N.wireframe=z.wireframe,D===Fa?N.side=z.shadowSide!==null?z.shadowSide:z.side:N.side=z.shadowSide!==null?z.shadowSide:_[z.side],N.alphaMap=z.alphaMap,N.alphaTest=z.alphaTest,N.map=z.map,N.clipShadows=z.clipShadows,N.clippingPlanes=z.clippingPlanes,N.clipIntersection=z.clipIntersection,N.displacementMap=z.displacementMap,N.displacementScale=z.displacementScale,N.displacementBias=z.displacementBias,N.wireframeLinewidth=z.wireframeLinewidth,N.linewidth=z.linewidth,q.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const ce=a.properties.get(N);ce.light=q}return N}function U(G,z,q,D,N){if(G.visible===!1)return;if(G.layers.test(z.layers)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&N===Fa)&&(!G.frustumCulled||s.intersectsObject(G))){G.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,G.matrixWorld);const re=e.update(G),ye=G.material;if(Array.isArray(ye)){const de=re.groups;for(let Q=0,j=de.length;Q<j;Q++){const k=de[Q],ue=ye[k.materialIndex];if(ue&&ue.visible){const he=O(G,ue,D,N);G.onBeforeShadow(a,G,z,q,re,he,k),a.renderBufferDirect(q,null,re,he,G,k),G.onAfterShadow(a,G,z,q,re,he,k)}}}else if(ye.visible){const de=O(G,ye,D,N);G.onBeforeShadow(a,G,z,q,re,de,null),a.renderBufferDirect(q,null,re,de,G,null),G.onAfterShadow(a,G,z,q,re,de,null)}}const ce=G.children;for(let re=0,ye=ce.length;re<ye;re++)U(ce[re],z,q,D,N)}function Z(G){G.target.removeEventListener("dispose",Z);for(const q in m){const D=m[q],N=G.target.uuid;N in D&&(D[N].dispose(),delete D[N])}}}const PD={[Um]:Lm,[Om]:zm,[Im]:Bm,[el]:Pm,[Lm]:Um,[zm]:Om,[Bm]:Im,[Pm]:el};function zD(a,e){function n(){let F=!1;const Ne=new rn;let le=null;const xe=new rn(0,0,0,0);return{setMask:function(Oe){le!==Oe&&!F&&(a.colorMask(Oe,Oe,Oe,Oe),le=Oe)},setLocked:function(Oe){F=Oe},setClear:function(Oe,Fe,ot,Xt,nn){nn===!0&&(Oe*=Xt,Fe*=Xt,ot*=Xt),Ne.set(Oe,Fe,ot,Xt),xe.equals(Ne)===!1&&(a.clearColor(Oe,Fe,ot,Xt),xe.copy(Ne))},reset:function(){F=!1,le=null,xe.set(-1,0,0,0)}}}function s(){let F=!1,Ne=!1,le=null,xe=null,Oe=null;return{setReversed:function(Fe){if(Ne!==Fe){const ot=e.get("EXT_clip_control");Ne?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT);const Xt=Oe;Oe=null,this.setClear(Xt)}Ne=Fe},getReversed:function(){return Ne},setTest:function(Fe){Fe?fe(a.DEPTH_TEST):De(a.DEPTH_TEST)},setMask:function(Fe){le!==Fe&&!F&&(a.depthMask(Fe),le=Fe)},setFunc:function(Fe){if(Ne&&(Fe=PD[Fe]),xe!==Fe){switch(Fe){case Um:a.depthFunc(a.NEVER);break;case Lm:a.depthFunc(a.ALWAYS);break;case Om:a.depthFunc(a.LESS);break;case el:a.depthFunc(a.LEQUAL);break;case Im:a.depthFunc(a.EQUAL);break;case Pm:a.depthFunc(a.GEQUAL);break;case zm:a.depthFunc(a.GREATER);break;case Bm:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}xe=Fe}},setLocked:function(Fe){F=Fe},setClear:function(Fe){Oe!==Fe&&(Ne&&(Fe=1-Fe),a.clearDepth(Fe),Oe=Fe)},reset:function(){F=!1,le=null,xe=null,Oe=null,Ne=!1}}}function l(){let F=!1,Ne=null,le=null,xe=null,Oe=null,Fe=null,ot=null,Xt=null,nn=null;return{setTest:function(Et){F||(Et?fe(a.STENCIL_TEST):De(a.STENCIL_TEST))},setMask:function(Et){Ne!==Et&&!F&&(a.stencilMask(Et),Ne=Et)},setFunc:function(Et,qt,ln){(le!==Et||xe!==qt||Oe!==ln)&&(a.stencilFunc(Et,qt,ln),le=Et,xe=qt,Oe=ln)},setOp:function(Et,qt,ln){(Fe!==Et||ot!==qt||Xt!==ln)&&(a.stencilOp(Et,qt,ln),Fe=Et,ot=qt,Xt=ln)},setLocked:function(Et){F=Et},setClear:function(Et){nn!==Et&&(a.clearStencil(Et),nn=Et)},reset:function(){F=!1,Ne=null,le=null,xe=null,Oe=null,Fe=null,ot=null,Xt=null,nn=null}}}const c=new n,d=new s,h=new l,p=new WeakMap,m=new WeakMap;let g={},_={},y=new WeakMap,b=[],A=null,C=!1,S=null,x=null,I=null,O=null,U=null,Z=null,G=null,z=new Nt(0,0,0),q=0,D=!1,N=null,H=null,ce=null,re=null,ye=null;const de=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,j=0;const k=a.getParameter(a.VERSION);k.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(k)[1]),Q=j>=1):k.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),Q=j>=2);let ue=null,he={};const He=a.getParameter(a.SCISSOR_BOX),$e=a.getParameter(a.VIEWPORT),at=new rn().fromArray(He),R=new rn().fromArray($e);function W(F,Ne,le,xe){const Oe=new Uint8Array(4),Fe=a.createTexture();a.bindTexture(F,Fe),a.texParameteri(F,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(F,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let ot=0;ot<le;ot++)F===a.TEXTURE_3D||F===a.TEXTURE_2D_ARRAY?a.texImage3D(Ne,0,a.RGBA,1,1,xe,0,a.RGBA,a.UNSIGNED_BYTE,Oe):a.texImage2D(Ne+ot,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,Oe);return Fe}const me={};me[a.TEXTURE_2D]=W(a.TEXTURE_2D,a.TEXTURE_2D,1),me[a.TEXTURE_CUBE_MAP]=W(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[a.TEXTURE_2D_ARRAY]=W(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),me[a.TEXTURE_3D]=W(a.TEXTURE_3D,a.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),fe(a.DEPTH_TEST),d.setFunc(el),rt(!1),tt(Ex),fe(a.CULL_FACE),K(Hs);function fe(F){g[F]!==!0&&(a.enable(F),g[F]=!0)}function De(F){g[F]!==!1&&(a.disable(F),g[F]=!1)}function Le(F,Ne){return _[F]!==Ne?(a.bindFramebuffer(F,Ne),_[F]=Ne,F===a.DRAW_FRAMEBUFFER&&(_[a.FRAMEBUFFER]=Ne),F===a.FRAMEBUFFER&&(_[a.DRAW_FRAMEBUFFER]=Ne),!0):!1}function Ve(F,Ne){let le=b,xe=!1;if(F){le=y.get(Ne),le===void 0&&(le=[],y.set(Ne,le));const Oe=F.textures;if(le.length!==Oe.length||le[0]!==a.COLOR_ATTACHMENT0){for(let Fe=0,ot=Oe.length;Fe<ot;Fe++)le[Fe]=a.COLOR_ATTACHMENT0+Fe;le.length=Oe.length,xe=!0}}else le[0]!==a.BACK&&(le[0]=a.BACK,xe=!0);xe&&a.drawBuffers(le)}function we(F){return A!==F?(a.useProgram(F),A=F,!0):!1}const Ue={[Mr]:a.FUNC_ADD,[FA]:a.FUNC_SUBTRACT,[HA]:a.FUNC_REVERSE_SUBTRACT};Ue[kA]=a.MIN,Ue[VA]=a.MAX;const xt={[GA]:a.ZERO,[jA]:a.ONE,[XA]:a.SRC_COLOR,[Nm]:a.SRC_ALPHA,[QA]:a.SRC_ALPHA_SATURATE,[ZA]:a.DST_COLOR,[WA]:a.DST_ALPHA,[qA]:a.ONE_MINUS_SRC_COLOR,[Dm]:a.ONE_MINUS_SRC_ALPHA,[KA]:a.ONE_MINUS_DST_COLOR,[YA]:a.ONE_MINUS_DST_ALPHA,[JA]:a.CONSTANT_COLOR,[$A]:a.ONE_MINUS_CONSTANT_COLOR,[ew]:a.CONSTANT_ALPHA,[tw]:a.ONE_MINUS_CONSTANT_ALPHA};function K(F,Ne,le,xe,Oe,Fe,ot,Xt,nn,Et){if(F===Hs){C===!0&&(De(a.BLEND),C=!1);return}if(C===!1&&(fe(a.BLEND),C=!0),F!==BA){if(F!==S||Et!==D){if((x!==Mr||U!==Mr)&&(a.blendEquation(a.FUNC_ADD),x=Mr,U=Mr),Et)switch(F){case qo:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Mx:a.blendFunc(a.ONE,a.ONE);break;case Tx:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Ax:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case qo:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Mx:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case Tx:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Ax:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}I=null,O=null,Z=null,G=null,z.set(0,0,0),q=0,S=F,D=Et}return}Oe=Oe||Ne,Fe=Fe||le,ot=ot||xe,(Ne!==x||Oe!==U)&&(a.blendEquationSeparate(Ue[Ne],Ue[Oe]),x=Ne,U=Oe),(le!==I||xe!==O||Fe!==Z||ot!==G)&&(a.blendFuncSeparate(xt[le],xt[xe],xt[Fe],xt[ot]),I=le,O=xe,Z=Fe,G=ot),(Xt.equals(z)===!1||nn!==q)&&(a.blendColor(Xt.r,Xt.g,Xt.b,nn),z.copy(Xt),q=nn),S=F,D=!1}function Kt(F,Ne){F.side===Ha?De(a.CULL_FACE):fe(a.CULL_FACE);let le=F.side===ni;Ne&&(le=!le),rt(le),F.blending===qo&&F.transparent===!1?K(Hs):K(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),d.setFunc(F.depthFunc),d.setTest(F.depthTest),d.setMask(F.depthWrite),c.setMask(F.colorWrite);const xe=F.stencilWrite;h.setTest(xe),xe&&(h.setMask(F.stencilWriteMask),h.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),h.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),pt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?fe(a.SAMPLE_ALPHA_TO_COVERAGE):De(a.SAMPLE_ALPHA_TO_COVERAGE)}function rt(F){N!==F&&(F?a.frontFace(a.CW):a.frontFace(a.CCW),N=F)}function tt(F){F!==IA?(fe(a.CULL_FACE),F!==H&&(F===Ex?a.cullFace(a.BACK):F===PA?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):De(a.CULL_FACE),H=F}function Pe(F){F!==ce&&(Q&&a.lineWidth(F),ce=F)}function pt(F,Ne,le){F?(fe(a.POLYGON_OFFSET_FILL),(re!==Ne||ye!==le)&&(a.polygonOffset(Ne,le),re=Ne,ye=le)):De(a.POLYGON_OFFSET_FILL)}function Ke(F){F?fe(a.SCISSOR_TEST):De(a.SCISSOR_TEST)}function L(F){F===void 0&&(F=a.TEXTURE0+de-1),ue!==F&&(a.activeTexture(F),ue=F)}function w(F,Ne,le){le===void 0&&(ue===null?le=a.TEXTURE0+de-1:le=ue);let xe=he[le];xe===void 0&&(xe={type:void 0,texture:void 0},he[le]=xe),(xe.type!==F||xe.texture!==Ne)&&(ue!==le&&(a.activeTexture(le),ue=le),a.bindTexture(F,Ne||me[F]),xe.type=F,xe.texture=Ne)}function ae(){const F=he[ue];F!==void 0&&F.type!==void 0&&(a.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ve(){try{a.compressedTexImage2D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{a.compressedTexImage3D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{a.texSubImage2D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ze(){try{a.texSubImage3D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ze(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{a.texStorage2D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{a.texStorage3D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(){try{a.texImage2D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ke(){try{a.texImage3D.apply(a,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Xe(F){at.equals(F)===!1&&(a.scissor(F.x,F.y,F.z,F.w),at.copy(F))}function Me(F){R.equals(F)===!1&&(a.viewport(F.x,F.y,F.z,F.w),R.copy(F))}function ct(F,Ne){let le=m.get(Ne);le===void 0&&(le=new WeakMap,m.set(Ne,le));let xe=le.get(F);xe===void 0&&(xe=a.getUniformBlockIndex(Ne,F.name),le.set(F,xe))}function st(F,Ne){const xe=m.get(Ne).get(F);p.get(Ne)!==xe&&(a.uniformBlockBinding(Ne,xe,F.__bindingPointIndex),p.set(Ne,xe))}function Ct(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),d.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),g={},ue=null,he={},_={},y=new WeakMap,b=[],A=null,C=!1,S=null,x=null,I=null,O=null,U=null,Z=null,G=null,z=new Nt(0,0,0),q=0,D=!1,N=null,H=null,ce=null,re=null,ye=null,at.set(0,0,a.canvas.width,a.canvas.height),R.set(0,0,a.canvas.width,a.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:fe,disable:De,bindFramebuffer:Le,drawBuffers:Ve,useProgram:we,setBlending:K,setMaterial:Kt,setFlipSided:rt,setCullFace:tt,setLineWidth:Pe,setPolygonOffset:pt,setScissorTest:Ke,activeTexture:L,bindTexture:w,unbindTexture:ae,compressedTexImage2D:ve,compressedTexImage3D:be,texImage2D:Se,texImage3D:ke,updateUBOMapping:ct,uniformBlockBinding:st,texStorage2D:mt,texStorage3D:Te,texSubImage2D:ge,texSubImage3D:Ze,compressedTexSubImage2D:ze,compressedTexSubImage3D:Re,scissor:Xe,viewport:Me,reset:Ct}}function xS(a,e,n,s){const l=BD(s);switch(n){case Eb:return a*e;case Tb:return a*e;case Ab:return a*e*2;case wb:return a*e/l.components*l.byteLength;case Ig:return a*e/l.components*l.byteLength;case Cb:return a*e*2/l.components*l.byteLength;case Pg:return a*e*2/l.components*l.byteLength;case Mb:return a*e*3/l.components*l.byteLength;case Zi:return a*e*4/l.components*l.byteLength;case zg:return a*e*4/l.components*l.byteLength;case Lf:case Of:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case If:case Pf:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case jm:case qm:return Math.max(a,16)*Math.max(e,8)/4;case Gm:case Xm:return Math.max(a,8)*Math.max(e,8)/2;case Wm:case Ym:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Zm:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Km:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Qm:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Jm:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case $m:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case eg:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case tg:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case ng:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case ig:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case ag:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case sg:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case rg:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case og:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case lg:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case cg:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case zf:case ug:case fg:return Math.ceil(a/4)*Math.ceil(e/4)*16;case Rb:case dg:return Math.ceil(a/4)*Math.ceil(e/4)*8;case hg:case pg:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function BD(a){switch(a){case Za:case xb:return{byteLength:1,components:1};case xc:case Sb:case Ac:return{byteLength:2,components:1};case Lg:case Og:return{byteLength:2,components:4};case Rr:case Ug:case Va:return{byteLength:4,components:1};case bb:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}function FD(a,e,n,s,l,c,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ut,g=new WeakMap;let _;const y=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(L,w){return b?new OffscreenCanvas(L,w):jf("canvas")}function C(L,w,ae){let ve=1;const be=Ke(L);if((be.width>ae||be.height>ae)&&(ve=ae/Math.max(be.width,be.height)),ve<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ge=Math.floor(ve*be.width),Ze=Math.floor(ve*be.height);_===void 0&&(_=A(ge,Ze));const ze=w?A(ge,Ze):_;return ze.width=ge,ze.height=Ze,ze.getContext("2d").drawImage(L,0,0,ge,Ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+ge+"x"+Ze+")."),ze}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),L;return L}function S(L){return L.generateMipmaps}function x(L){a.generateMipmap(L)}function I(L){return L.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?a.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function O(L,w,ae,ve,be=!1){if(L!==null){if(a[L]!==void 0)return a[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ge=w;if(w===a.RED&&(ae===a.FLOAT&&(ge=a.R32F),ae===a.HALF_FLOAT&&(ge=a.R16F),ae===a.UNSIGNED_BYTE&&(ge=a.R8)),w===a.RED_INTEGER&&(ae===a.UNSIGNED_BYTE&&(ge=a.R8UI),ae===a.UNSIGNED_SHORT&&(ge=a.R16UI),ae===a.UNSIGNED_INT&&(ge=a.R32UI),ae===a.BYTE&&(ge=a.R8I),ae===a.SHORT&&(ge=a.R16I),ae===a.INT&&(ge=a.R32I)),w===a.RG&&(ae===a.FLOAT&&(ge=a.RG32F),ae===a.HALF_FLOAT&&(ge=a.RG16F),ae===a.UNSIGNED_BYTE&&(ge=a.RG8)),w===a.RG_INTEGER&&(ae===a.UNSIGNED_BYTE&&(ge=a.RG8UI),ae===a.UNSIGNED_SHORT&&(ge=a.RG16UI),ae===a.UNSIGNED_INT&&(ge=a.RG32UI),ae===a.BYTE&&(ge=a.RG8I),ae===a.SHORT&&(ge=a.RG16I),ae===a.INT&&(ge=a.RG32I)),w===a.RGB_INTEGER&&(ae===a.UNSIGNED_BYTE&&(ge=a.RGB8UI),ae===a.UNSIGNED_SHORT&&(ge=a.RGB16UI),ae===a.UNSIGNED_INT&&(ge=a.RGB32UI),ae===a.BYTE&&(ge=a.RGB8I),ae===a.SHORT&&(ge=a.RGB16I),ae===a.INT&&(ge=a.RGB32I)),w===a.RGBA_INTEGER&&(ae===a.UNSIGNED_BYTE&&(ge=a.RGBA8UI),ae===a.UNSIGNED_SHORT&&(ge=a.RGBA16UI),ae===a.UNSIGNED_INT&&(ge=a.RGBA32UI),ae===a.BYTE&&(ge=a.RGBA8I),ae===a.SHORT&&(ge=a.RGBA16I),ae===a.INT&&(ge=a.RGBA32I)),w===a.RGB&&ae===a.UNSIGNED_INT_5_9_9_9_REV&&(ge=a.RGB9_E5),w===a.RGBA){const Ze=be?id:Lt.getTransfer(ve);ae===a.FLOAT&&(ge=a.RGBA32F),ae===a.HALF_FLOAT&&(ge=a.RGBA16F),ae===a.UNSIGNED_BYTE&&(ge=Ze===Gt?a.SRGB8_ALPHA8:a.RGBA8),ae===a.UNSIGNED_SHORT_4_4_4_4&&(ge=a.RGBA4),ae===a.UNSIGNED_SHORT_5_5_5_1&&(ge=a.RGB5_A1)}return(ge===a.R16F||ge===a.R32F||ge===a.RG16F||ge===a.RG32F||ge===a.RGBA16F||ge===a.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function U(L,w){let ae;return L?w===null||w===Rr||w===il?ae=a.DEPTH24_STENCIL8:w===Va?ae=a.DEPTH32F_STENCIL8:w===xc&&(ae=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Rr||w===il?ae=a.DEPTH_COMPONENT24:w===Va?ae=a.DEPTH_COMPONENT32F:w===xc&&(ae=a.DEPTH_COMPONENT16),ae}function Z(L,w){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qi&&L.minFilter!==Yi?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function G(L){const w=L.target;w.removeEventListener("dispose",G),q(w),w.isVideoTexture&&g.delete(w)}function z(L){const w=L.target;w.removeEventListener("dispose",z),N(w)}function q(L){const w=s.get(L);if(w.__webglInit===void 0)return;const ae=L.source,ve=y.get(ae);if(ve){const be=ve[w.__cacheKey];be.usedTimes--,be.usedTimes===0&&D(L),Object.keys(ve).length===0&&y.delete(ae)}s.remove(L)}function D(L){const w=s.get(L);a.deleteTexture(w.__webglTexture);const ae=L.source,ve=y.get(ae);delete ve[w.__cacheKey],d.memory.textures--}function N(L){const w=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(w.__webglFramebuffer[ve]))for(let be=0;be<w.__webglFramebuffer[ve].length;be++)a.deleteFramebuffer(w.__webglFramebuffer[ve][be]);else a.deleteFramebuffer(w.__webglFramebuffer[ve]);w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer[ve])}else{if(Array.isArray(w.__webglFramebuffer))for(let ve=0;ve<w.__webglFramebuffer.length;ve++)a.deleteFramebuffer(w.__webglFramebuffer[ve]);else a.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&a.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ve=0;ve<w.__webglColorRenderbuffer.length;ve++)w.__webglColorRenderbuffer[ve]&&a.deleteRenderbuffer(w.__webglColorRenderbuffer[ve]);w.__webglDepthRenderbuffer&&a.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ae=L.textures;for(let ve=0,be=ae.length;ve<be;ve++){const ge=s.get(ae[ve]);ge.__webglTexture&&(a.deleteTexture(ge.__webglTexture),d.memory.textures--),s.remove(ae[ve])}s.remove(L)}let H=0;function ce(){H=0}function re(){const L=H;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),H+=1,L}function ye(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function de(L,w){const ae=s.get(L);if(L.isVideoTexture&&Pe(L),L.isRenderTargetTexture===!1&&L.version>0&&ae.__version!==L.version){const ve=L.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{R(ae,L,w);return}}n.bindTexture(a.TEXTURE_2D,ae.__webglTexture,a.TEXTURE0+w)}function Q(L,w){const ae=s.get(L);if(L.version>0&&ae.__version!==L.version){R(ae,L,w);return}n.bindTexture(a.TEXTURE_2D_ARRAY,ae.__webglTexture,a.TEXTURE0+w)}function j(L,w){const ae=s.get(L);if(L.version>0&&ae.__version!==L.version){R(ae,L,w);return}n.bindTexture(a.TEXTURE_3D,ae.__webglTexture,a.TEXTURE0+w)}function k(L,w){const ae=s.get(L);if(L.version>0&&ae.__version!==L.version){W(ae,L,w);return}n.bindTexture(a.TEXTURE_CUBE_MAP,ae.__webglTexture,a.TEXTURE0+w)}const ue={[km]:a.REPEAT,[Ar]:a.CLAMP_TO_EDGE,[Vm]:a.MIRRORED_REPEAT},he={[Qi]:a.NEAREST,[fw]:a.NEAREST_MIPMAP_NEAREST,[nf]:a.NEAREST_MIPMAP_LINEAR,[Yi]:a.LINEAR,[Vp]:a.LINEAR_MIPMAP_NEAREST,[wr]:a.LINEAR_MIPMAP_LINEAR},He={[mw]:a.NEVER,[Sw]:a.ALWAYS,[gw]:a.LESS,[Db]:a.LEQUAL,[_w]:a.EQUAL,[xw]:a.GEQUAL,[vw]:a.GREATER,[yw]:a.NOTEQUAL};function $e(L,w){if(w.type===Va&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Yi||w.magFilter===Vp||w.magFilter===nf||w.magFilter===wr||w.minFilter===Yi||w.minFilter===Vp||w.minFilter===nf||w.minFilter===wr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(L,a.TEXTURE_WRAP_S,ue[w.wrapS]),a.texParameteri(L,a.TEXTURE_WRAP_T,ue[w.wrapT]),(L===a.TEXTURE_3D||L===a.TEXTURE_2D_ARRAY)&&a.texParameteri(L,a.TEXTURE_WRAP_R,ue[w.wrapR]),a.texParameteri(L,a.TEXTURE_MAG_FILTER,he[w.magFilter]),a.texParameteri(L,a.TEXTURE_MIN_FILTER,he[w.minFilter]),w.compareFunction&&(a.texParameteri(L,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(L,a.TEXTURE_COMPARE_FUNC,He[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Qi||w.minFilter!==nf&&w.minFilter!==wr||w.type===Va&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||s.get(w).__currentAnisotropy){const ae=e.get("EXT_texture_filter_anisotropic");a.texParameterf(L,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,l.getMaxAnisotropy())),s.get(w).__currentAnisotropy=w.anisotropy}}}function at(L,w){let ae=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",G));const ve=w.source;let be=y.get(ve);be===void 0&&(be={},y.set(ve,be));const ge=ye(w);if(ge!==L.__cacheKey){be[ge]===void 0&&(be[ge]={texture:a.createTexture(),usedTimes:0},d.memory.textures++,ae=!0),be[ge].usedTimes++;const Ze=be[L.__cacheKey];Ze!==void 0&&(be[L.__cacheKey].usedTimes--,Ze.usedTimes===0&&D(w)),L.__cacheKey=ge,L.__webglTexture=be[ge].texture}return ae}function R(L,w,ae){let ve=a.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ve=a.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ve=a.TEXTURE_3D);const be=at(L,w),ge=w.source;n.bindTexture(ve,L.__webglTexture,a.TEXTURE0+ae);const Ze=s.get(ge);if(ge.version!==Ze.__version||be===!0){n.activeTexture(a.TEXTURE0+ae);const ze=Lt.getPrimaries(Lt.workingColorSpace),Re=w.colorSpace===Ps?null:Lt.getPrimaries(w.colorSpace),mt=w.colorSpace===Ps||ze===Re?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Te=C(w.image,!1,l.maxTextureSize);Te=pt(w,Te);const Se=c.convert(w.format,w.colorSpace),ke=c.convert(w.type);let Xe=O(w.internalFormat,Se,ke,w.colorSpace,w.isVideoTexture);$e(ve,w);let Me;const ct=w.mipmaps,st=w.isVideoTexture!==!0,Ct=Ze.__version===void 0||be===!0,F=ge.dataReady,Ne=Z(w,Te);if(w.isDepthTexture)Xe=U(w.format===al,w.type),Ct&&(st?n.texStorage2D(a.TEXTURE_2D,1,Xe,Te.width,Te.height):n.texImage2D(a.TEXTURE_2D,0,Xe,Te.width,Te.height,0,Se,ke,null));else if(w.isDataTexture)if(ct.length>0){st&&Ct&&n.texStorage2D(a.TEXTURE_2D,Ne,Xe,ct[0].width,ct[0].height);for(let le=0,xe=ct.length;le<xe;le++)Me=ct[le],st?F&&n.texSubImage2D(a.TEXTURE_2D,le,0,0,Me.width,Me.height,Se,ke,Me.data):n.texImage2D(a.TEXTURE_2D,le,Xe,Me.width,Me.height,0,Se,ke,Me.data);w.generateMipmaps=!1}else st?(Ct&&n.texStorage2D(a.TEXTURE_2D,Ne,Xe,Te.width,Te.height),F&&n.texSubImage2D(a.TEXTURE_2D,0,0,0,Te.width,Te.height,Se,ke,Te.data)):n.texImage2D(a.TEXTURE_2D,0,Xe,Te.width,Te.height,0,Se,ke,Te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){st&&Ct&&n.texStorage3D(a.TEXTURE_2D_ARRAY,Ne,Xe,ct[0].width,ct[0].height,Te.depth);for(let le=0,xe=ct.length;le<xe;le++)if(Me=ct[le],w.format!==Zi)if(Se!==null)if(st){if(F)if(w.layerUpdates.size>0){const Oe=xS(Me.width,Me.height,w.format,w.type);for(const Fe of w.layerUpdates){const ot=Me.data.subarray(Fe*Oe/Me.data.BYTES_PER_ELEMENT,(Fe+1)*Oe/Me.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,le,0,0,Fe,Me.width,Me.height,1,Se,ot)}w.clearLayerUpdates()}else n.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,Te.depth,Se,Me.data)}else n.compressedTexImage3D(a.TEXTURE_2D_ARRAY,le,Xe,Me.width,Me.height,Te.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?F&&n.texSubImage3D(a.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,Te.depth,Se,ke,Me.data):n.texImage3D(a.TEXTURE_2D_ARRAY,le,Xe,Me.width,Me.height,Te.depth,0,Se,ke,Me.data)}else{st&&Ct&&n.texStorage2D(a.TEXTURE_2D,Ne,Xe,ct[0].width,ct[0].height);for(let le=0,xe=ct.length;le<xe;le++)Me=ct[le],w.format!==Zi?Se!==null?st?F&&n.compressedTexSubImage2D(a.TEXTURE_2D,le,0,0,Me.width,Me.height,Se,Me.data):n.compressedTexImage2D(a.TEXTURE_2D,le,Xe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?F&&n.texSubImage2D(a.TEXTURE_2D,le,0,0,Me.width,Me.height,Se,ke,Me.data):n.texImage2D(a.TEXTURE_2D,le,Xe,Me.width,Me.height,0,Se,ke,Me.data)}else if(w.isDataArrayTexture)if(st){if(Ct&&n.texStorage3D(a.TEXTURE_2D_ARRAY,Ne,Xe,Te.width,Te.height,Te.depth),F)if(w.layerUpdates.size>0){const le=xS(Te.width,Te.height,w.format,w.type);for(const xe of w.layerUpdates){const Oe=Te.data.subarray(xe*le/Te.data.BYTES_PER_ELEMENT,(xe+1)*le/Te.data.BYTES_PER_ELEMENT);n.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,xe,Te.width,Te.height,1,Se,ke,Oe)}w.clearLayerUpdates()}else n.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,Se,ke,Te.data)}else n.texImage3D(a.TEXTURE_2D_ARRAY,0,Xe,Te.width,Te.height,Te.depth,0,Se,ke,Te.data);else if(w.isData3DTexture)st?(Ct&&n.texStorage3D(a.TEXTURE_3D,Ne,Xe,Te.width,Te.height,Te.depth),F&&n.texSubImage3D(a.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,Se,ke,Te.data)):n.texImage3D(a.TEXTURE_3D,0,Xe,Te.width,Te.height,Te.depth,0,Se,ke,Te.data);else if(w.isFramebufferTexture){if(Ct)if(st)n.texStorage2D(a.TEXTURE_2D,Ne,Xe,Te.width,Te.height);else{let le=Te.width,xe=Te.height;for(let Oe=0;Oe<Ne;Oe++)n.texImage2D(a.TEXTURE_2D,Oe,Xe,le,xe,0,Se,ke,null),le>>=1,xe>>=1}}else if(ct.length>0){if(st&&Ct){const le=Ke(ct[0]);n.texStorage2D(a.TEXTURE_2D,Ne,Xe,le.width,le.height)}for(let le=0,xe=ct.length;le<xe;le++)Me=ct[le],st?F&&n.texSubImage2D(a.TEXTURE_2D,le,0,0,Se,ke,Me):n.texImage2D(a.TEXTURE_2D,le,Xe,Se,ke,Me);w.generateMipmaps=!1}else if(st){if(Ct){const le=Ke(Te);n.texStorage2D(a.TEXTURE_2D,Ne,Xe,le.width,le.height)}F&&n.texSubImage2D(a.TEXTURE_2D,0,0,0,Se,ke,Te)}else n.texImage2D(a.TEXTURE_2D,0,Xe,Se,ke,Te);S(w)&&x(ve),Ze.__version=ge.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function W(L,w,ae){if(w.image.length!==6)return;const ve=at(L,w),be=w.source;n.bindTexture(a.TEXTURE_CUBE_MAP,L.__webglTexture,a.TEXTURE0+ae);const ge=s.get(be);if(be.version!==ge.__version||ve===!0){n.activeTexture(a.TEXTURE0+ae);const Ze=Lt.getPrimaries(Lt.workingColorSpace),ze=w.colorSpace===Ps?null:Lt.getPrimaries(w.colorSpace),Re=w.colorSpace===Ps||Ze===ze?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const mt=w.isCompressedTexture||w.image[0].isCompressedTexture,Te=w.image[0]&&w.image[0].isDataTexture,Se=[];for(let xe=0;xe<6;xe++)!mt&&!Te?Se[xe]=C(w.image[xe],!0,l.maxCubemapSize):Se[xe]=Te?w.image[xe].image:w.image[xe],Se[xe]=pt(w,Se[xe]);const ke=Se[0],Xe=c.convert(w.format,w.colorSpace),Me=c.convert(w.type),ct=O(w.internalFormat,Xe,Me,w.colorSpace),st=w.isVideoTexture!==!0,Ct=ge.__version===void 0||ve===!0,F=be.dataReady;let Ne=Z(w,ke);$e(a.TEXTURE_CUBE_MAP,w);let le;if(mt){st&&Ct&&n.texStorage2D(a.TEXTURE_CUBE_MAP,Ne,ct,ke.width,ke.height);for(let xe=0;xe<6;xe++){le=Se[xe].mipmaps;for(let Oe=0;Oe<le.length;Oe++){const Fe=le[Oe];w.format!==Zi?Xe!==null?st?F&&n.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,0,0,Fe.width,Fe.height,Xe,Fe.data):n.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,ct,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?F&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,0,0,Fe.width,Fe.height,Xe,Me,Fe.data):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,ct,Fe.width,Fe.height,0,Xe,Me,Fe.data)}}}else{if(le=w.mipmaps,st&&Ct){le.length>0&&Ne++;const xe=Ke(Se[0]);n.texStorage2D(a.TEXTURE_CUBE_MAP,Ne,ct,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Te){st?F&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Se[xe].width,Se[xe].height,Xe,Me,Se[xe].data):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ct,Se[xe].width,Se[xe].height,0,Xe,Me,Se[xe].data);for(let Oe=0;Oe<le.length;Oe++){const ot=le[Oe].image[xe].image;st?F&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,0,0,ot.width,ot.height,Xe,Me,ot.data):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,ct,ot.width,ot.height,0,Xe,Me,ot.data)}}else{st?F&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Xe,Me,Se[xe]):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ct,Xe,Me,Se[xe]);for(let Oe=0;Oe<le.length;Oe++){const Fe=le[Oe];st?F&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,0,0,Xe,Me,Fe.image[xe]):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,ct,Xe,Me,Fe.image[xe])}}}S(w)&&x(a.TEXTURE_CUBE_MAP),ge.__version=be.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function me(L,w,ae,ve,be,ge){const Ze=c.convert(ae.format,ae.colorSpace),ze=c.convert(ae.type),Re=O(ae.internalFormat,Ze,ze,ae.colorSpace),mt=s.get(w),Te=s.get(ae);if(Te.__renderTarget=w,!mt.__hasExternalTextures){const Se=Math.max(1,w.width>>ge),ke=Math.max(1,w.height>>ge);be===a.TEXTURE_3D||be===a.TEXTURE_2D_ARRAY?n.texImage3D(be,ge,Re,Se,ke,w.depth,0,Ze,ze,null):n.texImage2D(be,ge,Re,Se,ke,0,Ze,ze,null)}n.bindFramebuffer(a.FRAMEBUFFER,L),tt(w)?h.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,ve,be,Te.__webglTexture,0,rt(w)):(be===a.TEXTURE_2D||be>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,ve,be,Te.__webglTexture,ge),n.bindFramebuffer(a.FRAMEBUFFER,null)}function fe(L,w,ae){if(a.bindRenderbuffer(a.RENDERBUFFER,L),w.depthBuffer){const ve=w.depthTexture,be=ve&&ve.isDepthTexture?ve.type:null,ge=U(w.stencilBuffer,be),Ze=w.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ze=rt(w);tt(w)?h.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ze,ge,w.width,w.height):ae?a.renderbufferStorageMultisample(a.RENDERBUFFER,ze,ge,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,ge,w.width,w.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Ze,a.RENDERBUFFER,L)}else{const ve=w.textures;for(let be=0;be<ve.length;be++){const ge=ve[be],Ze=c.convert(ge.format,ge.colorSpace),ze=c.convert(ge.type),Re=O(ge.internalFormat,Ze,ze,ge.colorSpace),mt=rt(w);ae&&tt(w)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,mt,Re,w.width,w.height):tt(w)?h.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,mt,Re,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,Re,w.width,w.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function De(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(a.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ve=s.get(w.depthTexture);ve.__renderTarget=w,(!ve.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),de(w.depthTexture,0);const be=ve.__webglTexture,ge=rt(w);if(w.depthTexture.format===Wo)tt(w)?h.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,be,0,ge):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,be,0);else if(w.depthTexture.format===al)tt(w)?h.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,be,0,ge):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,be,0);else throw new Error("Unknown depthTexture format")}function Le(L){const w=s.get(L),ae=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const ve=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ve){const be=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ve.removeEventListener("dispose",be)};ve.addEventListener("dispose",be),w.__depthDisposeCallback=be}w.__boundDepthTexture=ve}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(ae)throw new Error("target.depthTexture not supported in Cube render targets");De(w.__webglFramebuffer,L)}else if(ae){w.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(n.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer[ve]),w.__webglDepthbuffer[ve]===void 0)w.__webglDepthbuffer[ve]=a.createRenderbuffer(),fe(w.__webglDepthbuffer[ve],L,!1);else{const be=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer[ve];a.bindRenderbuffer(a.RENDERBUFFER,ge),a.framebufferRenderbuffer(a.FRAMEBUFFER,be,a.RENDERBUFFER,ge)}}else if(n.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=a.createRenderbuffer(),fe(w.__webglDepthbuffer,L,!1);else{const ve=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,be=w.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,be),a.framebufferRenderbuffer(a.FRAMEBUFFER,ve,a.RENDERBUFFER,be)}n.bindFramebuffer(a.FRAMEBUFFER,null)}function Ve(L,w,ae){const ve=s.get(L);w!==void 0&&me(ve.__webglFramebuffer,L,L.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),ae!==void 0&&Le(L)}function we(L){const w=L.texture,ae=s.get(L),ve=s.get(w);L.addEventListener("dispose",z);const be=L.textures,ge=L.isWebGLCubeRenderTarget===!0,Ze=be.length>1;if(Ze||(ve.__webglTexture===void 0&&(ve.__webglTexture=a.createTexture()),ve.__version=w.version,d.memory.textures++),ge){ae.__webglFramebuffer=[];for(let ze=0;ze<6;ze++)if(w.mipmaps&&w.mipmaps.length>0){ae.__webglFramebuffer[ze]=[];for(let Re=0;Re<w.mipmaps.length;Re++)ae.__webglFramebuffer[ze][Re]=a.createFramebuffer()}else ae.__webglFramebuffer[ze]=a.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){ae.__webglFramebuffer=[];for(let ze=0;ze<w.mipmaps.length;ze++)ae.__webglFramebuffer[ze]=a.createFramebuffer()}else ae.__webglFramebuffer=a.createFramebuffer();if(Ze)for(let ze=0,Re=be.length;ze<Re;ze++){const mt=s.get(be[ze]);mt.__webglTexture===void 0&&(mt.__webglTexture=a.createTexture(),d.memory.textures++)}if(L.samples>0&&tt(L)===!1){ae.__webglMultisampledFramebuffer=a.createFramebuffer(),ae.__webglColorRenderbuffer=[],n.bindFramebuffer(a.FRAMEBUFFER,ae.__webglMultisampledFramebuffer);for(let ze=0;ze<be.length;ze++){const Re=be[ze];ae.__webglColorRenderbuffer[ze]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,ae.__webglColorRenderbuffer[ze]);const mt=c.convert(Re.format,Re.colorSpace),Te=c.convert(Re.type),Se=O(Re.internalFormat,mt,Te,Re.colorSpace,L.isXRRenderTarget===!0),ke=rt(L);a.renderbufferStorageMultisample(a.RENDERBUFFER,ke,Se,L.width,L.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ze,a.RENDERBUFFER,ae.__webglColorRenderbuffer[ze])}a.bindRenderbuffer(a.RENDERBUFFER,null),L.depthBuffer&&(ae.__webglDepthRenderbuffer=a.createRenderbuffer(),fe(ae.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(a.FRAMEBUFFER,null)}}if(ge){n.bindTexture(a.TEXTURE_CUBE_MAP,ve.__webglTexture),$e(a.TEXTURE_CUBE_MAP,w);for(let ze=0;ze<6;ze++)if(w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)me(ae.__webglFramebuffer[ze][Re],L,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Re);else me(ae.__webglFramebuffer[ze],L,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0);S(w)&&x(a.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ze){for(let ze=0,Re=be.length;ze<Re;ze++){const mt=be[ze],Te=s.get(mt);n.bindTexture(a.TEXTURE_2D,Te.__webglTexture),$e(a.TEXTURE_2D,mt),me(ae.__webglFramebuffer,L,mt,a.COLOR_ATTACHMENT0+ze,a.TEXTURE_2D,0),S(mt)&&x(a.TEXTURE_2D)}n.unbindTexture()}else{let ze=a.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ze=L.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),n.bindTexture(ze,ve.__webglTexture),$e(ze,w),w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)me(ae.__webglFramebuffer[Re],L,w,a.COLOR_ATTACHMENT0,ze,Re);else me(ae.__webglFramebuffer,L,w,a.COLOR_ATTACHMENT0,ze,0);S(w)&&x(ze),n.unbindTexture()}L.depthBuffer&&Le(L)}function Ue(L){const w=L.textures;for(let ae=0,ve=w.length;ae<ve;ae++){const be=w[ae];if(S(be)){const ge=I(L),Ze=s.get(be).__webglTexture;n.bindTexture(ge,Ze),x(ge),n.unbindTexture()}}}const xt=[],K=[];function Kt(L){if(L.samples>0){if(tt(L)===!1){const w=L.textures,ae=L.width,ve=L.height;let be=a.COLOR_BUFFER_BIT;const ge=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Ze=s.get(L),ze=w.length>1;if(ze)for(let Re=0;Re<w.length;Re++)n.bindFramebuffer(a.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Re,a.RENDERBUFFER,null),n.bindFramebuffer(a.FRAMEBUFFER,Ze.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Re,a.TEXTURE_2D,null,0);n.bindFramebuffer(a.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),n.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let Re=0;Re<w.length;Re++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(be|=a.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(be|=a.STENCIL_BUFFER_BIT)),ze){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Ze.__webglColorRenderbuffer[Re]);const mt=s.get(w[Re]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,mt,0)}a.blitFramebuffer(0,0,ae,ve,0,0,ae,ve,be,a.NEAREST),p===!0&&(xt.length=0,K.length=0,xt.push(a.COLOR_ATTACHMENT0+Re),L.depthBuffer&&L.resolveDepthBuffer===!1&&(xt.push(ge),K.push(ge),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,K)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,xt))}if(n.bindFramebuffer(a.READ_FRAMEBUFFER,null),n.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),ze)for(let Re=0;Re<w.length;Re++){n.bindFramebuffer(a.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Re,a.RENDERBUFFER,Ze.__webglColorRenderbuffer[Re]);const mt=s.get(w[Re]).__webglTexture;n.bindFramebuffer(a.FRAMEBUFFER,Ze.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Re,a.TEXTURE_2D,mt,0)}n.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const w=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[w])}}}function rt(L){return Math.min(l.maxSamples,L.samples)}function tt(L){const w=s.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Pe(L){const w=d.render.frame;g.get(L)!==w&&(g.set(L,w),L.update())}function pt(L,w){const ae=L.colorSpace,ve=L.format,be=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||ae!==cl&&ae!==Ps&&(Lt.getTransfer(ae)===Gt?(ve!==Zi||be!==Za)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ae)),w}function Ke(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=re,this.resetTextureUnits=ce,this.setTexture2D=de,this.setTexture2DArray=Q,this.setTexture3D=j,this.setTextureCube=k,this.rebindTextures=Ve,this.setupRenderTarget=we,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=me,this.useMultisampledRTT=tt}function HD(a,e){function n(s,l=Ps){let c;const d=Lt.getTransfer(l);if(s===Za)return a.UNSIGNED_BYTE;if(s===Lg)return a.UNSIGNED_SHORT_4_4_4_4;if(s===Og)return a.UNSIGNED_SHORT_5_5_5_1;if(s===bb)return a.UNSIGNED_INT_5_9_9_9_REV;if(s===xb)return a.BYTE;if(s===Sb)return a.SHORT;if(s===xc)return a.UNSIGNED_SHORT;if(s===Ug)return a.INT;if(s===Rr)return a.UNSIGNED_INT;if(s===Va)return a.FLOAT;if(s===Ac)return a.HALF_FLOAT;if(s===Eb)return a.ALPHA;if(s===Mb)return a.RGB;if(s===Zi)return a.RGBA;if(s===Tb)return a.LUMINANCE;if(s===Ab)return a.LUMINANCE_ALPHA;if(s===Wo)return a.DEPTH_COMPONENT;if(s===al)return a.DEPTH_STENCIL;if(s===wb)return a.RED;if(s===Ig)return a.RED_INTEGER;if(s===Cb)return a.RG;if(s===Pg)return a.RG_INTEGER;if(s===zg)return a.RGBA_INTEGER;if(s===Lf||s===Of||s===If||s===Pf)if(d===Gt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Lf)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Of)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===If)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Pf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Lf)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Of)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===If)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Pf)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Gm||s===jm||s===Xm||s===qm)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Gm)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===jm)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Xm)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===qm)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Wm||s===Ym||s===Zm)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Wm||s===Ym)return d===Gt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Zm)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Km||s===Qm||s===Jm||s===$m||s===eg||s===tg||s===ng||s===ig||s===ag||s===sg||s===rg||s===og||s===lg||s===cg)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Km)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Qm)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Jm)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===$m)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===eg)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===tg)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===ng)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===ig)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===ag)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===sg)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===rg)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===og)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===lg)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===cg)return d===Gt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===zf||s===ug||s===fg)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===zf)return d===Gt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===ug)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===fg)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Rb||s===dg||s===hg||s===pg)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===zf)return c.COMPRESSED_RED_RGTC1_EXT;if(s===dg)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===hg)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===pg)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===il?a.UNSIGNED_INT_24_8:a[s]!==void 0?a[s]:null}return{convert:n}}class kD extends Ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class hc extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const VD={type:"move"};class mm{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const s of e.hand.values())this._getHandJoint(n,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,s){let l=null,c=null,d=null;const h=this._targetRay,p=this._grip,m=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const C of e.hand.values()){const S=n.getJointPose(C,s),x=this._getHandJoint(m,C);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const g=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],y=g.position.distanceTo(_.position),b=.02,A=.005;m.inputState.pinching&&y>b+A?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=b-A&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=n.getPose(e.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(l=n.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(VD)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const s=new hc;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[n.jointName]=s,e.add(s)}return e.joints[n.jointName]}}const GD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jD=`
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

}`;class XD{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,s){if(this.texture===null){const l=new Wn,c=e.properties.get(l);c.__webglTexture=n.texture,(n.depthNear!=s.depthNear||n.depthFar!=s.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,s=new Xs({vertexShader:GD,fragmentShader:jD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ma(new rd(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qD extends Or{constructor(e,n){super();const s=this;let l=null,c=1,d=null,h="local-floor",p=1,m=null,g=null,_=null,y=null,b=null,A=null;const C=new XD,S=n.getContextAttributes();let x=null,I=null;const O=[],U=[],Z=new ut;let G=null;const z=new Ni;z.viewport=new rn;const q=new Ni;q.viewport=new rn;const D=[z,q],N=new kD;let H=null,ce=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let W=O[R];return W===void 0&&(W=new mm,O[R]=W),W.getTargetRaySpace()},this.getControllerGrip=function(R){let W=O[R];return W===void 0&&(W=new mm,O[R]=W),W.getGripSpace()},this.getHand=function(R){let W=O[R];return W===void 0&&(W=new mm,O[R]=W),W.getHandSpace()};function re(R){const W=U.indexOf(R.inputSource);if(W===-1)return;const me=O[W];me!==void 0&&(me.update(R.inputSource,R.frame,m||d),me.dispatchEvent({type:R.type,data:R.inputSource}))}function ye(){l.removeEventListener("select",re),l.removeEventListener("selectstart",re),l.removeEventListener("selectend",re),l.removeEventListener("squeeze",re),l.removeEventListener("squeezestart",re),l.removeEventListener("squeezeend",re),l.removeEventListener("end",ye),l.removeEventListener("inputsourceschange",de);for(let R=0;R<O.length;R++){const W=U[R];W!==null&&(U[R]=null,O[R].disconnect(W))}H=null,ce=null,C.reset(),e.setRenderTarget(x),b=null,y=null,_=null,l=null,I=null,at.stop(),s.isPresenting=!1,e.setPixelRatio(G),e.setSize(Z.width,Z.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){c=R,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){h=R,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(R){m=R},this.getBaseLayer=function(){return y!==null?y:b},this.getBinding=function(){return _},this.getFrame=function(){return A},this.getSession=function(){return l},this.setSession=async function(R){if(l=R,l!==null){if(x=e.getRenderTarget(),l.addEventListener("select",re),l.addEventListener("selectstart",re),l.addEventListener("selectend",re),l.addEventListener("squeeze",re),l.addEventListener("squeezestart",re),l.addEventListener("squeezeend",re),l.addEventListener("end",ye),l.addEventListener("inputsourceschange",de),S.xrCompatible!==!0&&await n.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(Z),l.renderState.layers===void 0){const W={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:c};b=new XRWebGLLayer(l,n,W),l.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),I=new Nr(b.framebufferWidth,b.framebufferHeight,{format:Zi,type:Za,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let W=null,me=null,fe=null;S.depth&&(fe=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,W=S.stencil?al:Wo,me=S.stencil?il:Rr);const De={colorFormat:n.RGBA8,depthFormat:fe,scaleFactor:c};_=new XRWebGLBinding(l,n),y=_.createProjectionLayer(De),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),I=new Nr(y.textureWidth,y.textureHeight,{format:Zi,type:Za,depthTexture:new Xb(y.textureWidth,y.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await l.requestReferenceSpace(h),at.setContext(l),at.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function de(R){for(let W=0;W<R.removed.length;W++){const me=R.removed[W],fe=U.indexOf(me);fe>=0&&(U[fe]=null,O[fe].disconnect(me))}for(let W=0;W<R.added.length;W++){const me=R.added[W];let fe=U.indexOf(me);if(fe===-1){for(let Le=0;Le<O.length;Le++)if(Le>=U.length){U.push(me),fe=Le;break}else if(U[Le]===null){U[Le]=me,fe=Le;break}if(fe===-1)break}const De=O[fe];De&&De.connect(me)}}const Q=new ne,j=new ne;function k(R,W,me){Q.setFromMatrixPosition(W.matrixWorld),j.setFromMatrixPosition(me.matrixWorld);const fe=Q.distanceTo(j),De=W.projectionMatrix.elements,Le=me.projectionMatrix.elements,Ve=De[14]/(De[10]-1),we=De[14]/(De[10]+1),Ue=(De[9]+1)/De[5],xt=(De[9]-1)/De[5],K=(De[8]-1)/De[0],Kt=(Le[8]+1)/Le[0],rt=Ve*K,tt=Ve*Kt,Pe=fe/(-K+Kt),pt=Pe*-K;if(W.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(pt),R.translateZ(Pe),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),De[10]===-1)R.projectionMatrix.copy(W.projectionMatrix),R.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const Ke=Ve+Pe,L=we+Pe,w=rt-pt,ae=tt+(fe-pt),ve=Ue*we/L*Ke,be=xt*we/L*Ke;R.projectionMatrix.makePerspective(w,ae,ve,be,Ke,L),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}}function ue(R,W){W===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(W.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(l===null)return;let W=R.near,me=R.far;C.texture!==null&&(C.depthNear>0&&(W=C.depthNear),C.depthFar>0&&(me=C.depthFar)),N.near=q.near=z.near=W,N.far=q.far=z.far=me,(H!==N.near||ce!==N.far)&&(l.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,ce=N.far),z.layers.mask=R.layers.mask|2,q.layers.mask=R.layers.mask|4,N.layers.mask=z.layers.mask|q.layers.mask;const fe=R.parent,De=N.cameras;ue(N,fe);for(let Le=0;Le<De.length;Le++)ue(De[Le],fe);De.length===2?k(N,z,q):N.projectionMatrix.copy(z.projectionMatrix),he(R,N,fe)};function he(R,W,me){me===null?R.matrix.copy(W.matrixWorld):(R.matrix.copy(me.matrixWorld),R.matrix.invert(),R.matrix.multiply(W.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(W.projectionMatrix),R.projectionMatrixInverse.copy(W.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=Sc*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(y===null&&b===null))return p},this.setFoveation=function(R){p=R,y!==null&&(y.fixedFoveation=R),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=R)},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(N)};let He=null;function $e(R,W){if(g=W.getViewerPose(m||d),A=W,g!==null){const me=g.views;b!==null&&(e.setRenderTargetFramebuffer(I,b.framebuffer),e.setRenderTarget(I));let fe=!1;me.length!==N.cameras.length&&(N.cameras.length=0,fe=!0);for(let Le=0;Le<me.length;Le++){const Ve=me[Le];let we=null;if(b!==null)we=b.getViewport(Ve);else{const xt=_.getViewSubImage(y,Ve);we=xt.viewport,Le===0&&(e.setRenderTargetTextures(I,xt.colorTexture,y.ignoreDepthValues?void 0:xt.depthStencilTexture),e.setRenderTarget(I))}let Ue=D[Le];Ue===void 0&&(Ue=new Ni,Ue.layers.enable(Le),Ue.viewport=new rn,D[Le]=Ue),Ue.matrix.fromArray(Ve.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Ve.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(we.x,we.y,we.width,we.height),Le===0&&(N.matrix.copy(Ue.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),fe===!0&&N.cameras.push(Ue)}const De=l.enabledFeatures;if(De&&De.includes("depth-sensing")){const Le=_.getDepthInformation(me[0]);Le&&Le.isValid&&Le.texture&&C.init(e,Le,l.renderState)}}for(let me=0;me<O.length;me++){const fe=U[me],De=O[me];fe!==null&&De!==void 0&&De.update(fe,W,m||d)}He&&He(R,W),W.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:W}),A=null}const at=new Gb;at.setAnimationLoop($e),this.setAnimationLoop=function(R){He=R},this.dispose=function(){}}}const Sr=new _a,WD=new $t;function YD(a,e){function n(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function s(S,x){x.color.getRGB(S.fogColor.value,Hb(a)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function l(S,x,I,O,U){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(S,x):x.isMeshToonMaterial?(c(S,x),_(S,x)):x.isMeshPhongMaterial?(c(S,x),g(S,x)):x.isMeshStandardMaterial?(c(S,x),y(S,x),x.isMeshPhysicalMaterial&&b(S,x,U)):x.isMeshMatcapMaterial?(c(S,x),A(S,x)):x.isMeshDepthMaterial?c(S,x):x.isMeshDistanceMaterial?(c(S,x),C(S,x)):x.isMeshNormalMaterial?c(S,x):x.isLineBasicMaterial?(d(S,x),x.isLineDashedMaterial&&h(S,x)):x.isPointsMaterial?p(S,x,I,O):x.isSpriteMaterial?m(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,n(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,n(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,n(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===ni&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,n(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===ni&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,n(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,n(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,n(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const I=e.get(x),O=I.envMap,U=I.envMapRotation;O&&(S.envMap.value=O,Sr.copy(U),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),S.envMapRotation.value.setFromMatrix4(WD.makeRotationFromEuler(Sr)),S.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,n(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,n(x.aoMap,S.aoMapTransform))}function d(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,n(x.map,S.mapTransform))}function h(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function p(S,x,I,O){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*I,S.scale.value=O*.5,x.map&&(S.map.value=x.map,n(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,n(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function m(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,n(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,n(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function g(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function _(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function y(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,n(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,n(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function b(S,x,I){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,n(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,n(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,n(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,n(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,n(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ni&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,n(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,n(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=I.texture,S.transmissionSamplerSize.value.set(I.width,I.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,n(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,n(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,n(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,n(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,n(x.specularIntensityMap,S.specularIntensityMapTransform))}function A(S,x){x.matcap&&(S.matcap.value=x.matcap)}function C(S,x){const I=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(I.matrixWorld),S.nearDistance.value=I.shadow.camera.near,S.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function ZD(a,e,n,s){let l={},c={},d=[];const h=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function p(I,O){const U=O.program;s.uniformBlockBinding(I,U)}function m(I,O){let U=l[I.id];U===void 0&&(A(I),U=g(I),l[I.id]=U,I.addEventListener("dispose",S));const Z=O.program;s.updateUBOMapping(I,Z);const G=e.render.frame;c[I.id]!==G&&(y(I),c[I.id]=G)}function g(I){const O=_();I.__bindingPointIndex=O;const U=a.createBuffer(),Z=I.__size,G=I.usage;return a.bindBuffer(a.UNIFORM_BUFFER,U),a.bufferData(a.UNIFORM_BUFFER,Z,G),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,O,U),U}function _(){for(let I=0;I<h;I++)if(d.indexOf(I)===-1)return d.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(I){const O=l[I.id],U=I.uniforms,Z=I.__cache;a.bindBuffer(a.UNIFORM_BUFFER,O);for(let G=0,z=U.length;G<z;G++){const q=Array.isArray(U[G])?U[G]:[U[G]];for(let D=0,N=q.length;D<N;D++){const H=q[D];if(b(H,G,D,Z)===!0){const ce=H.__offset,re=Array.isArray(H.value)?H.value:[H.value];let ye=0;for(let de=0;de<re.length;de++){const Q=re[de],j=C(Q);typeof Q=="number"||typeof Q=="boolean"?(H.__data[0]=Q,a.bufferSubData(a.UNIFORM_BUFFER,ce+ye,H.__data)):Q.isMatrix3?(H.__data[0]=Q.elements[0],H.__data[1]=Q.elements[1],H.__data[2]=Q.elements[2],H.__data[3]=0,H.__data[4]=Q.elements[3],H.__data[5]=Q.elements[4],H.__data[6]=Q.elements[5],H.__data[7]=0,H.__data[8]=Q.elements[6],H.__data[9]=Q.elements[7],H.__data[10]=Q.elements[8],H.__data[11]=0):(Q.toArray(H.__data,ye),ye+=j.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,ce,H.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function b(I,O,U,Z){const G=I.value,z=O+"_"+U;if(Z[z]===void 0)return typeof G=="number"||typeof G=="boolean"?Z[z]=G:Z[z]=G.clone(),!0;{const q=Z[z];if(typeof G=="number"||typeof G=="boolean"){if(q!==G)return Z[z]=G,!0}else if(q.equals(G)===!1)return q.copy(G),!0}return!1}function A(I){const O=I.uniforms;let U=0;const Z=16;for(let z=0,q=O.length;z<q;z++){const D=Array.isArray(O[z])?O[z]:[O[z]];for(let N=0,H=D.length;N<H;N++){const ce=D[N],re=Array.isArray(ce.value)?ce.value:[ce.value];for(let ye=0,de=re.length;ye<de;ye++){const Q=re[ye],j=C(Q),k=U%Z,ue=k%j.boundary,he=k+ue;U+=ue,he!==0&&Z-he<j.storage&&(U+=Z-he),ce.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),ce.__offset=U,U+=j.storage}}}const G=U%Z;return G>0&&(U+=Z-G),I.__size=U,I.__cache={},this}function C(I){const O={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(O.boundary=4,O.storage=4):I.isVector2?(O.boundary=8,O.storage=8):I.isVector3||I.isColor?(O.boundary=16,O.storage=12):I.isVector4?(O.boundary=16,O.storage=16):I.isMatrix3?(O.boundary=48,O.storage=48):I.isMatrix4?(O.boundary=64,O.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),O}function S(I){const O=I.target;O.removeEventListener("dispose",S);const U=d.indexOf(O.__bindingPointIndex);d.splice(U,1),a.deleteBuffer(l[O.id]),delete l[O.id],delete c[O.id]}function x(){for(const I in l)a.deleteBuffer(l[I]);d=[],l={},c={}}return{bind:p,update:m,dispose:x}}class KD{constructor(e={}){const{canvas:n=Bw(),context:s=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let b;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=s.getContextAttributes().alpha}else b=d;const A=new Uint32Array(4),C=new Int32Array(4);let S=null,x=null;const I=[],O=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ri,this.toneMapping=ks,this.toneMappingExposure=1;const U=this;let Z=!1,G=0,z=0,q=null,D=-1,N=null;const H=new rn,ce=new rn;let re=null;const ye=new Nt(0);let de=0,Q=n.width,j=n.height,k=1,ue=null,he=null;const He=new rn(0,0,Q,j),$e=new rn(0,0,Q,j);let at=!1;const R=new Hg;let W=!1,me=!1;const fe=new $t,De=new $t,Le=new ne,Ve=new rn,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function xt(){return q===null?k:1}let K=s;function Kt(M,B){return n.getContext(M,B)}try{const M={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Dg}`),n.addEventListener("webglcontextlost",xe,!1),n.addEventListener("webglcontextrestored",Oe,!1),n.addEventListener("webglcontextcreationerror",Fe,!1),K===null){const B="webgl2";if(K=Kt(B,M),K===null)throw Kt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let rt,tt,Pe,pt,Ke,L,w,ae,ve,be,ge,Ze,ze,Re,mt,Te,Se,ke,Xe,Me,ct,st,Ct,F;function Ne(){rt=new tN(K),rt.init(),st=new HD(K,rt),tt=new Z2(K,rt,e,st),Pe=new zD(K,rt),tt.reverseDepthBuffer&&y&&Pe.buffers.depth.setReversed(!0),pt=new aN(K),Ke=new bD,L=new FD(K,rt,Pe,Ke,tt,st,pt),w=new Q2(U),ae=new eN(U),ve=new fC(K),Ct=new W2(K,ve),be=new nN(K,ve,pt,Ct),ge=new rN(K,be,ve,pt),Xe=new sN(K,tt,L),Te=new K2(Ke),Ze=new SD(U,w,ae,rt,tt,Ct,Te),ze=new YD(U,Ke),Re=new MD,mt=new ND(rt),ke=new q2(U,w,ae,Pe,ge,b,p),Se=new ID(U,ge,tt),F=new ZD(K,pt,tt,Pe),Me=new Y2(K,rt,pt),ct=new iN(K,rt,pt),pt.programs=Ze.programs,U.capabilities=tt,U.extensions=rt,U.properties=Ke,U.renderLists=Re,U.shadowMap=Se,U.state=Pe,U.info=pt}Ne();const le=new qD(U,K);this.xr=le,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const M=rt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=rt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(M){M!==void 0&&(k=M,this.setSize(Q,j,!1))},this.getSize=function(M){return M.set(Q,j)},this.setSize=function(M,B,$=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=M,j=B,n.width=Math.floor(M*k),n.height=Math.floor(B*k),$===!0&&(n.style.width=M+"px",n.style.height=B+"px"),this.setViewport(0,0,M,B)},this.getDrawingBufferSize=function(M){return M.set(Q*k,j*k).floor()},this.setDrawingBufferSize=function(M,B,$){Q=M,j=B,k=$,n.width=Math.floor(M*$),n.height=Math.floor(B*$),this.setViewport(0,0,M,B)},this.getCurrentViewport=function(M){return M.copy(H)},this.getViewport=function(M){return M.copy(He)},this.setViewport=function(M,B,$,ie){M.isVector4?He.set(M.x,M.y,M.z,M.w):He.set(M,B,$,ie),Pe.viewport(H.copy(He).multiplyScalar(k).round())},this.getScissor=function(M){return M.copy($e)},this.setScissor=function(M,B,$,ie){M.isVector4?$e.set(M.x,M.y,M.z,M.w):$e.set(M,B,$,ie),Pe.scissor(ce.copy($e).multiplyScalar(k).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(M){Pe.setScissorTest(at=M)},this.setOpaqueSort=function(M){ue=M},this.setTransparentSort=function(M){he=M},this.getClearColor=function(M){return M.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(M=!0,B=!0,$=!0){let ie=0;if(M){let X=!1;if(q!==null){const Ee=q.texture.format;X=Ee===zg||Ee===Pg||Ee===Ig}if(X){const Ee=q.texture.type,Ie=Ee===Za||Ee===Rr||Ee===xc||Ee===il||Ee===Lg||Ee===Og,Ye=ke.getClearColor(),qe=ke.getClearAlpha(),nt=Ye.r,et=Ye.g,je=Ye.b;Ie?(A[0]=nt,A[1]=et,A[2]=je,A[3]=qe,K.clearBufferuiv(K.COLOR,0,A)):(C[0]=nt,C[1]=et,C[2]=je,C[3]=qe,K.clearBufferiv(K.COLOR,0,C))}else ie|=K.COLOR_BUFFER_BIT}B&&(ie|=K.DEPTH_BUFFER_BIT),$&&(ie|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",xe,!1),n.removeEventListener("webglcontextrestored",Oe,!1),n.removeEventListener("webglcontextcreationerror",Fe,!1),Re.dispose(),mt.dispose(),Ke.dispose(),w.dispose(),ae.dispose(),ge.dispose(),Ct.dispose(),F.dispose(),Ze.dispose(),le.dispose(),le.removeEventListener("sessionstart",pn),le.removeEventListener("sessionend",Pr),Oi.stop()};function xe(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Z=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),Z=!1;const M=pt.autoReset,B=Se.enabled,$=Se.autoUpdate,ie=Se.needsUpdate,X=Se.type;Ne(),pt.autoReset=M,Se.enabled=B,Se.autoUpdate=$,Se.needsUpdate=ie,Se.type=X}function Fe(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ot(M){const B=M.target;B.removeEventListener("dispose",ot),Xt(B)}function Xt(M){nn(M),Ke.remove(M)}function nn(M){const B=Ke.get(M).programs;B!==void 0&&(B.forEach(function($){Ze.releaseProgram($)}),M.isShaderMaterial&&Ze.releaseShaderCache(M))}this.renderBufferDirect=function(M,B,$,ie,X,Ee){B===null&&(B=we);const Ie=X.isMesh&&X.matrixWorld.determinant()<0,Ye=zr(M,B,$,ie,X);Pe.setMaterial(ie,Ie);let qe=$.index,nt=1;if(ie.wireframe===!0){if(qe=be.getWireframeAttribute($),qe===void 0)return;nt=2}const et=$.drawRange,je=$.attributes.position;let St=et.start*nt,zt=(et.start+et.count)*nt;Ee!==null&&(St=Math.max(St,Ee.start*nt),zt=Math.min(zt,(Ee.start+Ee.count)*nt)),qe!==null?(St=Math.max(St,0),zt=Math.min(zt,qe.count)):je!=null&&(St=Math.max(St,0),zt=Math.min(zt,je.count));const Wt=zt-St;if(Wt<0||Wt===1/0)return;Ct.setup(X,ie,Ye,$,qe);let Ln,Ut=Me;if(qe!==null&&(Ln=ve.get(qe),Ut=ct,Ut.setIndex(Ln)),X.isMesh)ie.wireframe===!0?(Pe.setLineWidth(ie.wireframeLinewidth*xt()),Ut.setMode(K.LINES)):Ut.setMode(K.TRIANGLES);else if(X.isLine){let Je=ie.linewidth;Je===void 0&&(Je=1),Pe.setLineWidth(Je*xt()),X.isLineSegments?Ut.setMode(K.LINES):X.isLineLoop?Ut.setMode(K.LINE_LOOP):Ut.setMode(K.LINE_STRIP)}else X.isPoints?Ut.setMode(K.POINTS):X.isSprite&&Ut.setMode(K.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Ut.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))Ut.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Je=X._multiDrawStarts,Zn=X._multiDrawCounts,Rt=X._multiDrawCount,mn=qe?ve.get(qe).bytesPerElement:1,ii=Ke.get(ie).currentProgram.getUniforms();for(let gn=0;gn<Rt;gn++)ii.setValue(K,"_gl_DrawID",gn),Ut.render(Je[gn]/mn,Zn[gn])}else if(X.isInstancedMesh)Ut.renderInstances(St,Wt,X.count);else if($.isInstancedBufferGeometry){const Je=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Zn=Math.min($.instanceCount,Je);Ut.renderInstances(St,Wt,Zn)}else Ut.render(St,Wt)};function Et(M,B,$){M.transparent===!0&&M.side===Ha&&M.forceSinglePass===!1?(M.side=ni,M.needsUpdate=!0,Pi(M,B,$),M.side=js,M.needsUpdate=!0,Pi(M,B,$),M.side=Ha):Pi(M,B,$)}this.compile=function(M,B,$=null){$===null&&($=M),x=mt.get($),x.init(B),O.push(x),$.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(x.pushLight(X),X.castShadow&&x.pushShadow(X))}),M!==$&&M.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(x.pushLight(X),X.castShadow&&x.pushShadow(X))}),x.setupLights();const ie=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Ee=X.material;if(Ee)if(Array.isArray(Ee))for(let Ie=0;Ie<Ee.length;Ie++){const Ye=Ee[Ie];Et(Ye,$,X),ie.add(Ye)}else Et(Ee,$,X),ie.add(Ee)}),O.pop(),x=null,ie},this.compileAsync=function(M,B,$=null){const ie=this.compile(M,B,$);return new Promise(X=>{function Ee(){if(ie.forEach(function(Ie){Ke.get(Ie).currentProgram.isReady()&&ie.delete(Ie)}),ie.size===0){X(M);return}setTimeout(Ee,10)}rt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let qt=null;function ln(M){qt&&qt(M)}function pn(){Oi.stop()}function Pr(){Oi.start()}const Oi=new Gb;Oi.setAnimationLoop(ln),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(M){qt=M,le.setAnimationLoop(M),M===null?Oi.stop():Oi.start()},le.addEventListener("sessionstart",pn),le.addEventListener("sessionend",Pr),this.render=function(M,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(B),B=le.getCamera()),M.isScene===!0&&M.onBeforeRender(U,M,B,q),x=mt.get(M,O.length),x.init(B),O.push(x),De.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),R.setFromProjectionMatrix(De),me=this.localClippingEnabled,W=Te.init(this.clippingPlanes,me),S=Re.get(M,I.length),S.init(),I.push(S),le.enabled===!0&&le.isPresenting===!0){const Ee=U.xr.getDepthSensingMesh();Ee!==null&&$a(Ee,B,-1/0,U.sortObjects)}$a(M,B,0,U.sortObjects),S.finish(),U.sortObjects===!0&&S.sort(ue,he),Ue=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Ue&&ke.addToRenderList(S,M),this.info.render.frame++,W===!0&&Te.beginShadows();const $=x.state.shadowsArray;Se.render($,M,B),W===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=S.opaque,X=S.transmissive;if(x.setupLights(),B.isArrayCamera){const Ee=B.cameras;if(X.length>0)for(let Ie=0,Ye=Ee.length;Ie<Ye;Ie++){const qe=Ee[Ie];ta(ie,X,M,qe)}Ue&&ke.render(M);for(let Ie=0,Ye=Ee.length;Ie<Ye;Ie++){const qe=Ee[Ie];ya(S,M,qe,qe.viewport)}}else X.length>0&&ta(ie,X,M,B),Ue&&ke.render(M),ya(S,M,B);q!==null&&(L.updateMultisampleRenderTarget(q),L.updateRenderTargetMipmap(q)),M.isScene===!0&&M.onAfterRender(U,M,B),Ct.resetDefaultState(),D=-1,N=null,O.pop(),O.length>0?(x=O[O.length-1],W===!0&&Te.setGlobalState(U.clippingPlanes,x.state.camera)):x=null,I.pop(),I.length>0?S=I[I.length-1]:S=null};function $a(M,B,$,ie){if(M.visible===!1)return;if(M.layers.test(B.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(B);else if(M.isLight)x.pushLight(M),M.castShadow&&x.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||R.intersectsSprite(M)){ie&&Ve.setFromMatrixPosition(M.matrixWorld).applyMatrix4(De);const Ie=ge.update(M),Ye=M.material;Ye.visible&&S.push(M,Ie,Ye,$,Ve.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||R.intersectsObject(M))){const Ie=ge.update(M),Ye=M.material;if(ie&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ve.copy(M.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Ve.copy(Ie.boundingSphere.center)),Ve.applyMatrix4(M.matrixWorld).applyMatrix4(De)),Array.isArray(Ye)){const qe=Ie.groups;for(let nt=0,et=qe.length;nt<et;nt++){const je=qe[nt],St=Ye[je.materialIndex];St&&St.visible&&S.push(M,Ie,St,$,Ve.z,je)}}else Ye.visible&&S.push(M,Ie,Ye,$,Ve.z,null)}}const Ee=M.children;for(let Ie=0,Ye=Ee.length;Ie<Ye;Ie++)$a(Ee[Ie],B,$,ie)}function ya(M,B,$,ie){const X=M.opaque,Ee=M.transmissive,Ie=M.transparent;x.setupLightsView($),W===!0&&Te.setGlobalState(U.clippingPlanes,$),ie&&Pe.viewport(H.copy(ie)),X.length>0&&Ii(X,B,$),Ee.length>0&&Ii(Ee,B,$),Ie.length>0&&Ii(Ie,B,$),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function ta(M,B,$,ie){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ie.id]===void 0&&(x.state.transmissionRenderTarget[ie.id]=new Nr(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Ac:Za,minFilter:wr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace}));const Ee=x.state.transmissionRenderTarget[ie.id],Ie=ie.viewport||H;Ee.setSize(Ie.z,Ie.w);const Ye=U.getRenderTarget();U.setRenderTarget(Ee),U.getClearColor(ye),de=U.getClearAlpha(),de<1&&U.setClearColor(16777215,.5),U.clear(),Ue&&ke.render($);const qe=U.toneMapping;U.toneMapping=ks;const nt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),x.setupLightsView(ie),W===!0&&Te.setGlobalState(U.clippingPlanes,ie),Ii(M,$,ie),L.updateMultisampleRenderTarget(Ee),L.updateRenderTargetMipmap(Ee),rt.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let je=0,St=B.length;je<St;je++){const zt=B[je],Wt=zt.object,Ln=zt.geometry,Ut=zt.material,Je=zt.group;if(Ut.side===Ha&&Wt.layers.test(ie.layers)){const Zn=Ut.side;Ut.side=ni,Ut.needsUpdate=!0,_i(Wt,$,ie,Ln,Ut,Je),Ut.side=Zn,Ut.needsUpdate=!0,et=!0}}et===!0&&(L.updateMultisampleRenderTarget(Ee),L.updateRenderTargetMipmap(Ee))}U.setRenderTarget(Ye),U.setClearColor(ye,de),nt!==void 0&&(ie.viewport=nt),U.toneMapping=qe}function Ii(M,B,$){const ie=B.isScene===!0?B.overrideMaterial:null;for(let X=0,Ee=M.length;X<Ee;X++){const Ie=M[X],Ye=Ie.object,qe=Ie.geometry,nt=ie===null?Ie.material:ie,et=Ie.group;Ye.layers.test($.layers)&&_i(Ye,B,$,qe,nt,et)}}function _i(M,B,$,ie,X,Ee){M.onBeforeRender(U,B,$,ie,X,Ee),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(U,B,$,ie,M,Ee),X.transparent===!0&&X.side===Ha&&X.forceSinglePass===!1?(X.side=ni,X.needsUpdate=!0,U.renderBufferDirect($,B,ie,X,M,Ee),X.side=js,X.needsUpdate=!0,U.renderBufferDirect($,B,ie,X,M,Ee),X.side=Ha):U.renderBufferDirect($,B,ie,X,M,Ee),M.onAfterRender(U,B,$,ie,X,Ee)}function Pi(M,B,$){B.isScene!==!0&&(B=we);const ie=Ke.get(M),X=x.state.lights,Ee=x.state.shadowsArray,Ie=X.state.version,Ye=Ze.getParameters(M,X.state,Ee,B,$),qe=Ze.getProgramCacheKey(Ye);let nt=ie.programs;ie.environment=M.isMeshStandardMaterial?B.environment:null,ie.fog=B.fog,ie.envMap=(M.isMeshStandardMaterial?ae:w).get(M.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&M.envMap===null?B.environmentRotation:M.envMapRotation,nt===void 0&&(M.addEventListener("dispose",ot),nt=new Map,ie.programs=nt);let et=nt.get(qe);if(et!==void 0){if(ie.currentProgram===et&&ie.lightsStateVersion===Ie)return es(M,Ye),et}else Ye.uniforms=Ze.getUniforms(M),M.onBeforeCompile(Ye,U),et=Ze.acquireProgram(Ye,qe),nt.set(qe,et),ie.uniforms=Ye.uniforms;const je=ie.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(je.clippingPlanes=Te.uniform),es(M,Ye),ie.needsLights=Ae(M),ie.lightsStateVersion=Ie,ie.needsLights&&(je.ambientLightColor.value=X.state.ambient,je.lightProbe.value=X.state.probe,je.directionalLights.value=X.state.directional,je.directionalLightShadows.value=X.state.directionalShadow,je.spotLights.value=X.state.spot,je.spotLightShadows.value=X.state.spotShadow,je.rectAreaLights.value=X.state.rectArea,je.ltc_1.value=X.state.rectAreaLTC1,je.ltc_2.value=X.state.rectAreaLTC2,je.pointLights.value=X.state.point,je.pointLightShadows.value=X.state.pointShadow,je.hemisphereLights.value=X.state.hemi,je.directionalShadowMap.value=X.state.directionalShadowMap,je.directionalShadowMatrix.value=X.state.directionalShadowMatrix,je.spotShadowMap.value=X.state.spotShadowMap,je.spotLightMatrix.value=X.state.spotLightMatrix,je.spotLightMap.value=X.state.spotLightMap,je.pointShadowMap.value=X.state.pointShadowMap,je.pointShadowMatrix.value=X.state.pointShadowMatrix),ie.currentProgram=et,ie.uniformsList=null,et}function zi(M){if(M.uniformsList===null){const B=M.currentProgram.getUniforms();M.uniformsList=Bf.seqWithValue(B.seq,M.uniforms)}return M.uniformsList}function es(M,B){const $=Ke.get(M);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function zr(M,B,$,ie,X){B.isScene!==!0&&(B=we),L.resetTextureUnits();const Ee=B.fog,Ie=ie.isMeshStandardMaterial?B.environment:null,Ye=q===null?U.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:cl,qe=(ie.isMeshStandardMaterial?ae:w).get(ie.envMap||Ie),nt=ie.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,et=!!$.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),je=!!$.morphAttributes.position,St=!!$.morphAttributes.normal,zt=!!$.morphAttributes.color;let Wt=ks;ie.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Wt=U.toneMapping);const Ln=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ut=Ln!==void 0?Ln.length:0,Je=Ke.get(ie),Zn=x.state.lights;if(W===!0&&(me===!0||M!==N)){const Fn=M===N&&ie.id===D;Te.setState(ie,M,Fn)}let Rt=!1;ie.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Zn.state.version||Je.outputColorSpace!==Ye||X.isBatchedMesh&&Je.batching===!1||!X.isBatchedMesh&&Je.batching===!0||X.isBatchedMesh&&Je.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Je.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Je.instancing===!1||!X.isInstancedMesh&&Je.instancing===!0||X.isSkinnedMesh&&Je.skinning===!1||!X.isSkinnedMesh&&Je.skinning===!0||X.isInstancedMesh&&Je.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Je.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Je.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Je.instancingMorph===!1&&X.morphTexture!==null||Je.envMap!==qe||ie.fog===!0&&Je.fog!==Ee||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Te.numPlanes||Je.numIntersection!==Te.numIntersection)||Je.vertexAlphas!==nt||Je.vertexTangents!==et||Je.morphTargets!==je||Je.morphNormals!==St||Je.morphColors!==zt||Je.toneMapping!==Wt||Je.morphTargetsCount!==Ut)&&(Rt=!0):(Rt=!0,Je.__version=ie.version);let mn=Je.currentProgram;Rt===!0&&(mn=Pi(ie,B,X));let ii=!1,gn=!1,vi=!1;const ht=mn.getUniforms(),ai=Je.uniforms;if(Pe.useProgram(mn.program)&&(ii=!0,gn=!0,vi=!0),ie.id!==D&&(D=ie.id,gn=!0),ii||N!==M){Pe.buffers.depth.getReversed()?(fe.copy(M.projectionMatrix),Hw(fe),kw(fe),ht.setValue(K,"projectionMatrix",fe)):ht.setValue(K,"projectionMatrix",M.projectionMatrix),ht.setValue(K,"viewMatrix",M.matrixWorldInverse);const On=ht.map.cameraPosition;On!==void 0&&On.setValue(K,Le.setFromMatrixPosition(M.matrixWorld)),tt.logarithmicDepthBuffer&&ht.setValue(K,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&ht.setValue(K,"isOrthographic",M.isOrthographicCamera===!0),N!==M&&(N=M,gn=!0,vi=!0)}if(X.isSkinnedMesh){ht.setOptional(K,X,"bindMatrix"),ht.setOptional(K,X,"bindMatrixInverse");const Fn=X.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),ht.setValue(K,"boneTexture",Fn.boneTexture,L))}X.isBatchedMesh&&(ht.setOptional(K,X,"batchingTexture"),ht.setValue(K,"batchingTexture",X._matricesTexture,L),ht.setOptional(K,X,"batchingIdTexture"),ht.setValue(K,"batchingIdTexture",X._indirectTexture,L),ht.setOptional(K,X,"batchingColorTexture"),X._colorsTexture!==null&&ht.setValue(K,"batchingColorTexture",X._colorsTexture,L));const ts=$.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0)&&Xe.update(X,$,mn),(gn||Je.receiveShadow!==X.receiveShadow)&&(Je.receiveShadow=X.receiveShadow,ht.setValue(K,"receiveShadow",X.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(ai.envMap.value=qe,ai.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&B.environment!==null&&(ai.envMapIntensity.value=B.environmentIntensity),gn&&(ht.setValue(K,"toneMappingExposure",U.toneMappingExposure),Je.needsLights&&Zs(ai,vi),Ee&&ie.fog===!0&&ze.refreshFogUniforms(ai,Ee),ze.refreshMaterialUniforms(ai,ie,k,j,x.state.transmissionRenderTarget[M.id]),Bf.upload(K,zi(Je),ai,L)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Bf.upload(K,zi(Je),ai,L),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&ht.setValue(K,"center",X.center),ht.setValue(K,"modelViewMatrix",X.modelViewMatrix),ht.setValue(K,"normalMatrix",X.normalMatrix),ht.setValue(K,"modelMatrix",X.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const Fn=ie.uniformsGroups;for(let On=0,Hn=Fn.length;On<Hn;On++){const Ic=Fn[On];F.update(Ic,mn),F.bind(Ic,mn)}}return mn}function Zs(M,B){M.ambientLightColor.needsUpdate=B,M.lightProbe.needsUpdate=B,M.directionalLights.needsUpdate=B,M.directionalLightShadows.needsUpdate=B,M.pointLights.needsUpdate=B,M.pointLightShadows.needsUpdate=B,M.spotLights.needsUpdate=B,M.spotLightShadows.needsUpdate=B,M.rectAreaLights.needsUpdate=B,M.hemisphereLights.needsUpdate=B}function Ae(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(M,B,$){Ke.get(M.texture).__webglTexture=B,Ke.get(M.depthTexture).__webglTexture=$;const ie=Ke.get(M);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=$===void 0,ie.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,B){const $=Ke.get(M);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(M,B=0,$=0){q=M,G=B,z=$;let ie=!0,X=null,Ee=!1,Ie=!1;if(M){const qe=Ke.get(M);if(qe.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(K.FRAMEBUFFER,null),ie=!1;else if(qe.__webglFramebuffer===void 0)L.setupRenderTarget(M);else if(qe.__hasExternalTextures)L.rebindTextures(M,Ke.get(M.texture).__webglTexture,Ke.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const je=M.depthTexture;if(qe.__boundDepthTexture!==je){if(je!==null&&Ke.has(je)&&(M.width!==je.image.width||M.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(M)}}const nt=M.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Ie=!0);const et=Ke.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(et[B])?X=et[B][$]:X=et[B],Ee=!0):M.samples>0&&L.useMultisampledRTT(M)===!1?X=Ke.get(M).__webglMultisampledFramebuffer:Array.isArray(et)?X=et[$]:X=et,H.copy(M.viewport),ce.copy(M.scissor),re=M.scissorTest}else H.copy(He).multiplyScalar(k).floor(),ce.copy($e).multiplyScalar(k).floor(),re=at;if(Pe.bindFramebuffer(K.FRAMEBUFFER,X)&&ie&&Pe.drawBuffers(M,X),Pe.viewport(H),Pe.scissor(ce),Pe.setScissorTest(re),Ee){const qe=Ke.get(M.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+B,qe.__webglTexture,$)}else if(Ie){const qe=Ke.get(M.texture),nt=B||0;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,qe.__webglTexture,$||0,nt)}D=-1},this.readRenderTargetPixels=function(M,B,$,ie,X,Ee,Ie){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Ke.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ye=Ye[Ie]),Ye){Pe.bindFramebuffer(K.FRAMEBUFFER,Ye);try{const qe=M.texture,nt=qe.format,et=qe.type;if(!tt.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=M.width-ie&&$>=0&&$<=M.height-X&&K.readPixels(B,$,ie,X,st.convert(nt),st.convert(et),Ee)}finally{const qe=q!==null?Ke.get(q).__webglFramebuffer:null;Pe.bindFramebuffer(K.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(M,B,$,ie,X,Ee,Ie){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Ke.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ye=Ye[Ie]),Ye){const qe=M.texture,nt=qe.format,et=qe.type;if(!tt.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=M.width-ie&&$>=0&&$<=M.height-X){Pe.bindFramebuffer(K.FRAMEBUFFER,Ye);const je=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,je),K.bufferData(K.PIXEL_PACK_BUFFER,Ee.byteLength,K.STREAM_READ),K.readPixels(B,$,ie,X,st.convert(nt),st.convert(et),0);const St=q!==null?Ke.get(q).__webglFramebuffer:null;Pe.bindFramebuffer(K.FRAMEBUFFER,St);const zt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Fw(K,zt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,je),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Ee),K.deleteBuffer(je),K.deleteSync(zt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,B=null,$=0){M.isTexture!==!0&&(fc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,M=arguments[1]);const ie=Math.pow(2,-$),X=Math.floor(M.image.width*ie),Ee=Math.floor(M.image.height*ie),Ie=B!==null?B.x:0,Ye=B!==null?B.y:0;L.setTexture2D(M,0),K.copyTexSubImage2D(K.TEXTURE_2D,$,0,0,Ie,Ye,X,Ee),Pe.unbindTexture()},this.copyTextureToTexture=function(M,B,$=null,ie=null,X=0){M.isTexture!==!0&&(fc("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,M=arguments[1],B=arguments[2],X=arguments[3]||0,$=null);let Ee,Ie,Ye,qe,nt,et,je,St,zt;const Wt=M.isCompressedTexture?M.mipmaps[X]:M.image;$!==null?(Ee=$.max.x-$.min.x,Ie=$.max.y-$.min.y,Ye=$.isBox3?$.max.z-$.min.z:1,qe=$.min.x,nt=$.min.y,et=$.isBox3?$.min.z:0):(Ee=Wt.width,Ie=Wt.height,Ye=Wt.depth||1,qe=0,nt=0,et=0),ie!==null?(je=ie.x,St=ie.y,zt=ie.z):(je=0,St=0,zt=0);const Ln=st.convert(B.format),Ut=st.convert(B.type);let Je;B.isData3DTexture?(L.setTexture3D(B,0),Je=K.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(L.setTexture2DArray(B,0),Je=K.TEXTURE_2D_ARRAY):(L.setTexture2D(B,0),Je=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,B.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,B.unpackAlignment);const Zn=K.getParameter(K.UNPACK_ROW_LENGTH),Rt=K.getParameter(K.UNPACK_IMAGE_HEIGHT),mn=K.getParameter(K.UNPACK_SKIP_PIXELS),ii=K.getParameter(K.UNPACK_SKIP_ROWS),gn=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,Wt.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Wt.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,qe),K.pixelStorei(K.UNPACK_SKIP_ROWS,nt),K.pixelStorei(K.UNPACK_SKIP_IMAGES,et);const vi=M.isDataArrayTexture||M.isData3DTexture,ht=B.isDataArrayTexture||B.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){const ai=Ke.get(M),ts=Ke.get(B),Fn=Ke.get(ai.__renderTarget),On=Ke.get(ts.__renderTarget);Pe.bindFramebuffer(K.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Pe.bindFramebuffer(K.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Hn=0;Hn<Ye;Hn++)vi&&K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ke.get(M).__webglTexture,X,et+Hn),M.isDepthTexture?(ht&&K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ke.get(B).__webglTexture,X,zt+Hn),K.blitFramebuffer(qe,nt,Ee,Ie,je,St,Ee,Ie,K.DEPTH_BUFFER_BIT,K.NEAREST)):ht?K.copyTexSubImage3D(Je,X,je,St,zt+Hn,qe,nt,Ee,Ie):K.copyTexSubImage2D(Je,X,je,St,zt+Hn,qe,nt,Ee,Ie);Pe.bindFramebuffer(K.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else ht?M.isDataTexture||M.isData3DTexture?K.texSubImage3D(Je,X,je,St,zt,Ee,Ie,Ye,Ln,Ut,Wt.data):B.isCompressedArrayTexture?K.compressedTexSubImage3D(Je,X,je,St,zt,Ee,Ie,Ye,Ln,Wt.data):K.texSubImage3D(Je,X,je,St,zt,Ee,Ie,Ye,Ln,Ut,Wt):M.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,X,je,St,Ee,Ie,Ln,Ut,Wt.data):M.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,X,je,St,Wt.width,Wt.height,Ln,Wt.data):K.texSubImage2D(K.TEXTURE_2D,X,je,St,Ee,Ie,Ln,Ut,Wt);K.pixelStorei(K.UNPACK_ROW_LENGTH,Zn),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Rt),K.pixelStorei(K.UNPACK_SKIP_PIXELS,mn),K.pixelStorei(K.UNPACK_SKIP_ROWS,ii),K.pixelStorei(K.UNPACK_SKIP_IMAGES,gn),X===0&&B.generateMipmaps&&K.generateMipmap(Je),Pe.unbindTexture()},this.copyTextureToTexture3D=function(M,B,$=null,ie=null,X=0){return M.isTexture!==!0&&(fc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,ie=arguments[1]||null,M=arguments[2],B=arguments[3],X=arguments[4]||0),fc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,B,$,ie,X)},this.initRenderTarget=function(M){Ke.get(M).__webglFramebuffer===void 0&&L.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?L.setTextureCube(M,0):M.isData3DTexture?L.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?L.setTexture2DArray(M,0):L.setTexture2D(M,0),Pe.unbindTexture()},this.resetState=function(){G=0,z=0,q=null,Pe.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ga}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=Lt._getDrawingBufferColorSpace(e),n.unpackColorSpace=Lt._getUnpackColorSpace()}}class QD extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _a,this.environmentIntensity=1,this.environmentRotation=new _a,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class JD{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=mg,this.updateRanges=[],this.version=0,this.uuid=qa()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,s){e*=this.stride,s*=n.stride;for(let l=0,c=this.stride;l<c;l++)this.array[e+l]=n.array[s+l];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xn=new ne;class Xf{constructor(e,n,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=s,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,s=this.data.count;n<s;n++)Xn.fromBufferAttribute(this,n),Xn.applyMatrix4(e),this.setXYZ(n,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let n=0,s=this.count;n<s;n++)Xn.fromBufferAttribute(this,n),Xn.applyNormalMatrix(e),this.setXYZ(n,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let n=0,s=this.count;n<s;n++)Xn.fromBufferAttribute(this,n),Xn.transformDirection(e),this.setXYZ(n,Xn.x,Xn.y,Xn.z);return this}getComponent(e,n){let s=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(s=Wi(s,this.array)),s}setComponent(e,n,s){return this.normalized&&(s=kt(s,this.array)),this.data.array[e*this.data.stride+this.offset+n]=s,this}setX(e,n){return this.normalized&&(n=kt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=kt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=kt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=kt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=Wi(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=Wi(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=Wi(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=Wi(n,this.array)),n}setXY(e,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=kt(n,this.array),s=kt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=s,this}setXYZ(e,n,s,l){return e=e*this.data.stride+this.offset,this.normalized&&(n=kt(n,this.array),s=kt(s,this.array),l=kt(l,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=s,this.data.array[e+2]=l,this}setXYZW(e,n,s,l,c){return e=e*this.data.stride+this.offset,this.normalized&&(n=kt(n,this.array),s=kt(s,this.array),l=kt(l,this.array),c=kt(c,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=s,this.data.array[e+2]=l,this.data.array[e+3]=c,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)n.push(this.data.array[l+c])}return new Ji(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Xf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)n.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Kb extends Ir{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Bo;const oc=new ne,Fo=new ne,Ho=new ne,ko=new ut,lc=new ut,Qb=new $t,Mf=new ne,cc=new ne,Tf=new ne,SS=new ut,gm=new ut,bS=new ut;class $D extends An{constructor(e=new Kb){if(super(),this.isSprite=!0,this.type="Sprite",Bo===void 0){Bo=new ea;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new JD(n,5);Bo.setIndex([0,1,2,0,2,3]),Bo.setAttribute("position",new Xf(s,3,0,!1)),Bo.setAttribute("uv",new Xf(s,2,3,!1))}this.geometry=Bo,this.material=e,this.center=new ut(.5,.5)}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fo.setFromMatrixScale(this.matrixWorld),Qb.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ho.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fo.multiplyScalar(-Ho.z);const s=this.material.rotation;let l,c;s!==0&&(c=Math.cos(s),l=Math.sin(s));const d=this.center;Af(Mf.set(-.5,-.5,0),Ho,d,Fo,l,c),Af(cc.set(.5,-.5,0),Ho,d,Fo,l,c),Af(Tf.set(.5,.5,0),Ho,d,Fo,l,c),SS.set(0,0),gm.set(1,0),bS.set(1,1);let h=e.ray.intersectTriangle(Mf,cc,Tf,!1,oc);if(h===null&&(Af(cc.set(-.5,.5,0),Ho,d,Fo,l,c),gm.set(0,1),h=e.ray.intersectTriangle(Mf,Tf,cc,!1,oc),h===null))return;const p=e.ray.origin.distanceTo(oc);p<e.near||p>e.far||n.push({distance:p,point:oc.clone(),uv:Di.getInterpolation(oc,Mf,cc,Tf,SS,gm,bS,new ut),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Af(a,e,n,s,l,c){ko.subVectors(a,n).addScalar(.5).multiply(s),l!==void 0?(lc.x=c*ko.x-l*ko.y,lc.y=l*ko.x+c*ko.y):lc.copy(ko),a.copy(e),a.x+=lc.x,a.y+=lc.y,a.applyMatrix4(Qb)}class Jb extends Ir{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const qf=new ne,Wf=new ne,ES=new $t,uc=new sd,wf=new ad,_m=new ne,MS=new ne;class e3 extends An{constructor(e=new ea,n=new Jb){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,s=[0];for(let l=1,c=n.count;l<c;l++)qf.fromBufferAttribute(n,l-1),Wf.fromBufferAttribute(n,l),s[l]=s[l-1],s[l]+=qf.distanceTo(Wf);e.setAttribute("lineDistance",new gi(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const s=this.geometry,l=this.matrixWorld,c=e.params.Line.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),wf.copy(s.boundingSphere),wf.applyMatrix4(l),wf.radius+=c,e.ray.intersectsSphere(wf)===!1)return;ES.copy(l).invert(),uc.copy(e.ray).applyMatrix4(ES);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=this.isLineSegments?2:1,g=s.index,y=s.attributes.position;if(g!==null){const b=Math.max(0,d.start),A=Math.min(g.count,d.start+d.count);for(let C=b,S=A-1;C<S;C+=m){const x=g.getX(C),I=g.getX(C+1),O=Cf(this,e,uc,p,x,I);O&&n.push(O)}if(this.isLineLoop){const C=g.getX(A-1),S=g.getX(b),x=Cf(this,e,uc,p,C,S);x&&n.push(x)}}else{const b=Math.max(0,d.start),A=Math.min(y.count,d.start+d.count);for(let C=b,S=A-1;C<S;C+=m){const x=Cf(this,e,uc,p,C,C+1);x&&n.push(x)}if(this.isLineLoop){const C=Cf(this,e,uc,p,A-1,b);C&&n.push(C)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){const l=n[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function Cf(a,e,n,s,l,c){const d=a.geometry.attributes.position;if(qf.fromBufferAttribute(d,l),Wf.fromBufferAttribute(d,c),n.distanceSqToSegment(qf,Wf,_m,MS)>s)return;_m.applyMatrix4(a.matrixWorld);const p=e.ray.origin.distanceTo(_m);if(!(p<e.near||p>e.far))return{distance:p,point:MS.clone().applyMatrix4(a.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:a}}const TS=new ne,AS=new ne;class t3 extends e3{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,s=[];for(let l=0,c=n.count;l<c;l+=2)TS.fromBufferAttribute(n,l),AS.fromBufferAttribute(n,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+TS.distanceTo(AS);e.setAttribute("lineDistance",new gi(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class n3 extends Wn{constructor(e,n,s,l,c,d,h,p,m){super(e,n,s,l,c,d,h,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vg extends ea{constructor(e=1,n=32,s=16,l=0,c=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:s,phiStart:l,phiLength:c,thetaStart:d,thetaLength:h},n=Math.max(3,Math.floor(n)),s=Math.max(2,Math.floor(s));const p=Math.min(d+h,Math.PI);let m=0;const g=[],_=new ne,y=new ne,b=[],A=[],C=[],S=[];for(let x=0;x<=s;x++){const I=[],O=x/s;let U=0;x===0&&d===0?U=.5/n:x===s&&p===Math.PI&&(U=-.5/n);for(let Z=0;Z<=n;Z++){const G=Z/n;_.x=-e*Math.cos(l+G*c)*Math.sin(d+O*h),_.y=e*Math.cos(d+O*h),_.z=e*Math.sin(l+G*c)*Math.sin(d+O*h),A.push(_.x,_.y,_.z),y.copy(_).normalize(),C.push(y.x,y.y,y.z),S.push(G+U,1-O),I.push(m++)}g.push(I)}for(let x=0;x<s;x++)for(let I=0;I<n;I++){const O=g[x][I+1],U=g[x][I],Z=g[x+1][I],G=g[x+1][I+1];(x!==0||d>0)&&b.push(O,U,G),(x!==s-1||p<Math.PI)&&b.push(U,Z,G)}this.setIndex(b),this.setAttribute("position",new gi(A,3)),this.setAttribute("normal",new gi(C,3)),this.setAttribute("uv",new gi(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vg(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class i3 extends Ir{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nb,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _a,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $b extends An{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const vm=new $t,wS=new ne,CS=new ne;class a3{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hg,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,s=this.matrix;wS.setFromMatrixPosition(e.matrixWorld),n.position.copy(wS),CS.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(CS),n.updateMatrixWorld(),vm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vm),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(vm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class s3 extends a3{constructor(){super(new jb(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class RS extends $b{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new s3}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class r3 extends $b{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const NS=new $t;class o3{constructor(e,n,s=0,l=1/0){this.ray=new sd(e,n),this.near=s,this.far=l,this.camera=null,this.layers=new Fg,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return NS.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(NS),this}intersectObject(e,n=!0,s=[]){return _g(e,this,s,n),s.sort(DS),s}intersectObjects(e,n=!0,s=[]){for(let l=0,c=e.length;l<c;l++)_g(e[l],this,s,n);return s.sort(DS),s}}function DS(a,e){return a.distance-e.distance}function _g(a,e,n,s){let l=!0;if(a.layers.test(e.layers)&&a.raycast(e,n)===!1&&(l=!1),l===!0&&s===!0){const c=a.children;for(let d=0,h=c.length;d<h;d++)_g(c[d],e,n,!0)}}class US{constructor(e=1,n=0,s=0){return this.radius=e,this.phi=n,this.theta=s,this}set(e,n,s){return this.radius=e,this.phi=n,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,s){return this.radius=Math.sqrt(e*e+n*n+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(Bn(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class l3 extends Or{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dg}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dg);const LS={type:"change"},Gg={type:"start"},eE={type:"end"},Rf=new sd,OS=new Is,c3=Math.cos(70*Ub.DEG2RAD),vn=new ne,ti=2*Math.PI,jt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ym=1e-6;class u3 extends l3{constructor(e,n=null){super(e,n),this.state=jt.NONE,this.enabled=!0,this.target=new ne,this.cursor=new ne,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xo.ROTATE,MIDDLE:Xo.DOLLY,RIGHT:Xo.PAN},this.touches={ONE:Vo.ROTATE,TWO:Vo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new ne,this._lastQuaternion=new Dr,this._lastTargetPosition=new ne,this._quat=new Dr().setFromUnitVectors(e.up,new ne(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new US,this._sphericalDelta=new US,this._scale=1,this._panOffset=new ne,this._rotateStart=new ut,this._rotateEnd=new ut,this._rotateDelta=new ut,this._panStart=new ut,this._panEnd=new ut,this._panDelta=new ut,this._dollyStart=new ut,this._dollyEnd=new ut,this._dollyDelta=new ut,this._dollyDirection=new ne,this._mouse=new ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=d3.bind(this),this._onPointerDown=f3.bind(this),this._onPointerUp=h3.bind(this),this._onContextMenu=x3.bind(this),this._onMouseWheel=g3.bind(this),this._onKeyDown=_3.bind(this),this._onTouchStart=v3.bind(this),this._onTouchMove=y3.bind(this),this._onMouseDown=p3.bind(this),this._onMouseMove=m3.bind(this),this._interceptControlDown=S3.bind(this),this._interceptControlUp=b3.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(LS),this.update(),this.state=jt.NONE}update(e=null){const n=this.object.position;vn.copy(n).sub(this.target),vn.applyQuaternion(this._quat),this._spherical.setFromVector3(vn),this.autoRotate&&this.state===jt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=ti:s>Math.PI&&(s-=ti),l<-Math.PI?l+=ti:l>Math.PI&&(l-=ti),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const d=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=d!=this._spherical.radius}if(vn.setFromSpherical(this._spherical),vn.applyQuaternion(this._quatInverse),n.copy(this.target).add(vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let d=null;if(this.object.isPerspectiveCamera){const h=vn.length();d=this._clampDistance(h*this._scale);const p=h-d;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),c=!!p}else if(this.object.isOrthographicCamera){const h=new ne(this._mouse.x,this._mouse.y,0);h.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=p!==this.object.zoom;const m=new ne(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(h),this.object.updateMatrixWorld(),d=vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;d!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(d).add(this.object.position):(Rf.origin.copy(this.object.position),Rf.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rf.direction))<c3?this.object.lookAt(this.target):(OS.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rf.intersectPlane(OS,this.target))))}else if(this.object.isOrthographicCamera){const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),d!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>ym||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ym||this._lastTargetPosition.distanceToSquared(this.target)>ym?(this.dispatchEvent(LS),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ti/60*this.autoRotateSpeed*e:ti/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){vn.setFromMatrixColumn(n,0),vn.multiplyScalar(-e),this._panOffset.add(vn)}_panUp(e,n){this.screenSpacePanning===!0?vn.setFromMatrixColumn(n,1):(vn.setFromMatrixColumn(n,0),vn.crossVectors(this.object.up,vn)),vn.multiplyScalar(e),this._panOffset.add(vn)}_pan(e,n){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;vn.copy(l).sub(this.target);let c=vn.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*c/s.clientHeight,this.object.matrix),this._panUp(2*n*c/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,c=n-s.top,d=s.width,h=s.height;this._mouse.x=l/d*2-1,this._mouse.y=-(c/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/n.clientHeight),this._rotateUp(ti*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(ti*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-ti*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(ti*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-ti*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),l=.5*(e.pageY+n.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),l=.5*(e.pageY+n.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),s=e.pageX-n.x,l=e.pageY-n.y,c=Math.sqrt(s*s+l*l);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),c=.5*(e.pageY+s.y);this._rotateEnd.set(l,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/n.clientHeight),this._rotateUp(ti*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),l=.5*(e.pageY+n.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),s=e.pageX-n.x,l=e.pageY-n.y,c=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const d=(e.pageX+n.x)*.5,h=(e.pageY+n.y)*.5;this._updateZoomParameters(d,h)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new ut,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function f3(a){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(a.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(a)&&(this._addPointer(a),a.pointerType==="touch"?this._onTouchStart(a):this._onMouseDown(a)))}function d3(a){this.enabled!==!1&&(a.pointerType==="touch"?this._onTouchMove(a):this._onMouseMove(a))}function h3(a){switch(this._removePointer(a),this._pointers.length){case 0:this.domElement.releasePointerCapture(a.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(eE),this.state=jt.NONE;break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function p3(a){let e;switch(a.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Xo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(a),this.state=jt.DOLLY;break;case Xo.ROTATE:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=jt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=jt.ROTATE}break;case Xo.PAN:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=jt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=jt.PAN}break;default:this.state=jt.NONE}this.state!==jt.NONE&&this.dispatchEvent(Gg)}function m3(a){switch(this.state){case jt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(a);break;case jt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(a);break;case jt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(a);break}}function g3(a){this.enabled===!1||this.enableZoom===!1||this.state!==jt.NONE||(a.preventDefault(),this.dispatchEvent(Gg),this._handleMouseWheel(this._customWheelEvent(a)),this.dispatchEvent(eE))}function _3(a){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(a)}function v3(a){switch(this._trackPointer(a),this._pointers.length){case 1:switch(this.touches.ONE){case Vo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(a),this.state=jt.TOUCH_ROTATE;break;case Vo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(a),this.state=jt.TOUCH_PAN;break;default:this.state=jt.NONE}break;case 2:switch(this.touches.TWO){case Vo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(a),this.state=jt.TOUCH_DOLLY_PAN;break;case Vo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(a),this.state=jt.TOUCH_DOLLY_ROTATE;break;default:this.state=jt.NONE}break;default:this.state=jt.NONE}this.state!==jt.NONE&&this.dispatchEvent(Gg)}function y3(a){switch(this._trackPointer(a),this.state){case jt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(a),this.update();break;case jt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(a),this.update();break;case jt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(a),this.update();break;case jt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(a),this.update();break;default:this.state=jt.NONE}}function x3(a){this.enabled!==!1&&a.preventDefault()}function S3(a){a.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function b3(a){a.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function E3({clusters:a=[],isolatedClusterId:e,onToggleCluster:n}){return a.length?E.jsx("div",{"aria-label":"Topic cluster legend",className:"flex flex-wrap items-center gap-1.5 max-w-[min(460px,calc(100vw-32px))]",children:a.map(s=>{const l=jo(s.id),c=e===s.id;return E.jsxs("button",{type:"button",onClick:()=>n(s.id),"aria-pressed":c,style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:`map-glass min-h-[38px] px-3 py-1.5 rounded-full border text-[12px] font-medium flex items-center gap-2 shadow-warm transition-all duration-250 cursor-pointer ${c?"border-[#201d18] bg-[#201d18] text-[#fffdf8]":"border-[#e4ddcf] text-[#201d18] hover:border-[#c4552b]"}`,children:[E.jsx("span",{className:"w-2.5 h-2.5 rounded-full shrink-0",style:{backgroundColor:l},"aria-hidden":"true"}),E.jsx("span",{className:"truncate max-w-[150px]",children:s.label}),E.jsx("span",{className:`text-[11px] ${c?"text-[#efeae0]":"text-[#8d8577]"}`,children:s.chunk_count})]},s.id)})}):null}function M3({onZoomIn:a,onZoomOut:e,onFit:n,is2DMode:s,onToggle2D:l}){return E.jsxs("div",{"aria-label":"Map zoom and view controls",className:"map-glass border border-[#e4ddcf] rounded-[22px] shadow-warm p-1.5 flex items-center gap-1",children:[E.jsx("button",{type:"button",onClick:a,"aria-label":"Zoom in",title:"Zoom in",className:"min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#201d18] hover:bg-[#efeae0] transition-colors cursor-pointer",children:E.jsx(Ng,{className:"w-4 h-4"})}),E.jsx("button",{type:"button",onClick:e,"aria-label":"Zoom out",title:"Zoom out",className:"min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#201d18] hover:bg-[#efeae0] transition-colors cursor-pointer",children:E.jsx(sA,{className:"w-4 h-4"})}),E.jsxs("button",{type:"button",onClick:n,"aria-label":"Fit all nodes",title:"Fit view",className:"min-h-[44px] px-3 rounded-full flex items-center justify-center gap-1.5 text-[12.5px] font-medium text-[#201d18] hover:bg-[#efeae0] transition-colors cursor-pointer",children:[E.jsx(nA,{className:"w-3.5 h-3.5"}),E.jsx("span",{children:"Fit"})]}),E.jsx("div",{className:"w-px h-6 bg-[#e4ddcf] mx-0.5","aria-hidden":"true"}),E.jsxs("button",{type:"button",onClick:l,"aria-pressed":s,"aria-label":s?"Switch to 3D graph view":"Switch to accessible 2D list view",title:s?"3D View":"2D List",className:`min-h-[44px] px-3 rounded-full flex items-center gap-1.5 text-[12.5px] font-medium transition-colors cursor-pointer ${s?"bg-[#201d18] text-[#fffdf8]":"text-[#5c564b] hover:bg-[#efeae0] hover:text-[#201d18]"}`,children:[E.jsx(JT,{className:"w-3.5 h-3.5"}),E.jsx("span",{children:s?"3D":"2D List"})]})]})}function T3({node:a,detail:e,loading:n,clusterChunkCount:s,onClose:l,onAskAbout:c,onQuizMe:d}){if(Ce.useEffect(()=>{if(!a)return;const g=_=>{_.key==="Escape"&&l()};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[a,l]),!a)return null;const h=jo(a.cluster_id),p=a.source_file||"Study Note",m=(e==null?void 0:e.text)||a.text||a.preview||"";return E.jsxs("aside",{"aria-label":"Concept inspector",className:"anim-rise fixed z-30 bottom-[78px] inset-x-3 min-[820px]:absolute min-[820px]:bottom-auto min-[820px]:inset-x-auto min-[820px]:top-4 min-[820px]:right-4 min-[820px]:w-[300px] bg-[#fffdf8] border border-[#e4ddcf] rounded-[22px] shadow-warm-lg p-5 max-h-[60vh] min-[820px]:max-h-[calc(100%-96px)] flex flex-col gap-3.5",children:[E.jsxs("div",{className:"flex items-start justify-between gap-2",children:[E.jsxs("div",{className:"min-w-0",children:[E.jsx("h2",{className:"font-heading text-[18px] font-semibold text-[#201d18] leading-snug break-words",children:p}),E.jsxs("p",{className:"text-[12px] text-[#8d8577] mt-0.5",children:["Page ",a.page??1," · Chunk #",(a.chunk_index??0)+1]})]}),E.jsx("button",{type:"button",onClick:l,"aria-label":"Close inspector",className:"min-h-[44px] min-w-[44px] -mt-2 -mr-2 rounded-full flex items-center justify-center text-[#5c564b] hover:bg-[#efeae0] hover:text-[#201d18] transition-colors cursor-pointer shrink-0",children:E.jsx(td,{className:"w-4 h-4"})})]}),E.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[E.jsxs("span",{className:"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#efeae0] text-[#201d18] text-[11.5px] font-medium",children:[E.jsx("span",{className:"w-2 h-2 rounded-full",style:{backgroundColor:h},"aria-hidden":"true"}),E.jsx("span",{className:"truncate max-w-[160px]",children:a.cluster_label})]}),E.jsxs("span",{className:"inline-flex items-center px-2.5 py-1 rounded-full bg-[#f6e3d9] text-[#c4552b] text-[11.5px] font-medium",children:[s," ",s===1?"chunk":"chunks"]})]}),E.jsx("div",{className:"flex-1 min-h-0 overflow-y-auto pr-1",children:n?E.jsx(mi,{count:3,className:"h-4"}):E.jsx("p",{className:"text-[13.5px] text-[#5c564b] leading-relaxed whitespace-pre-wrap",children:m})}),E.jsxs("div",{className:"flex items-center gap-2 pt-1",children:[E.jsxs("button",{type:"button",onClick:()=>c(a,m),className:"flex-1 min-h-[44px] px-3.5 py-2 rounded-full bg-[#201d18] text-[#fffdf8] text-[12.5px] font-medium flex items-center justify-center gap-1.5 hover:bg-[#353028] transition-colors cursor-pointer",children:[E.jsx(Rg,{className:"w-3.5 h-3.5"}),E.jsx("span",{children:"Ask about this"})]}),E.jsxs("button",{type:"button",onClick:()=>d(a.cluster_id),className:"min-h-[44px] px-3.5 py-2 rounded-full bg-[#f6e3d9] text-[#c4552b] text-[12.5px] font-medium flex items-center justify-center gap-1.5 hover:bg-[#efd3c4] transition-colors cursor-pointer",children:[E.jsx(ed,{className:"w-3.5 h-3.5"}),E.jsx("span",{children:"Quiz me"})]})]})]})}function A3(a,e){const n=document.createElement("canvas"),s=n.getContext("2d"),l=2,c='600 20px "Inter", system-ui, sans-serif';s.font=c;const d=20,h=Math.ceil(s.measureText(a).width),p=Math.max(100,h+d*2)*l,m=40*l;n.width=p,n.height=m,s.scale(l,l);const g=p/l,_=m/l;s.fillStyle="rgba(255, 253, 248, 0.94)",s.strokeStyle=e||"#e4ddcf",s.lineWidth=2,s.beginPath(),s.roundRect(1.5,1.5,g-3,_-3,18),s.fill(),s.stroke(),s.font=c,s.fillStyle="#201d18",s.textAlign="center",s.textBaseline="middle",s.fillText(a,g/2,_/2+1);const y=new n3(n);y.minFilter=Yi;const b=new Kb({map:y,transparent:!0,depthWrite:!1,opacity:0}),A=new $D(b),C=.025;return A.scale.set(g*C,_*C,1),A.renderOrder=10,A}function w3({mapData:a,loading:e,error:n,onRetry:s,searchQuery:l,selectedNode:c,selectedDetail:d,detailLoading:h,onSelectNode:p,onCloseInspector:m,onAskAbout:g,onQuizMe:_,onOpenUpload:y}){const b=Ce.useRef(null),A=Ce.useRef(null),[C,S]=Ce.useState(null),[x,I]=Ce.useState(null),[O,U]=Ce.useState({x:0,y:0}),[Z,G]=Ce.useState(!1),[z,q]=Ce.useState(!1),D=(a==null?void 0:a.nodes)||[],N=(a==null?void 0:a.clusters)||[],H=(a==null?void 0:a.edges)||[],ce=Ce.useMemo(()=>{const j=new Map;for(const k of N)j.set(k.id,k.chunk_count||1);return j},[N]),re=Ce.useMemo(()=>{const j=(l||"").trim().toLowerCase();return j?new Set(D.filter(k=>`${k.source_file} ${k.cluster_label} ${k.text||k.preview||""}`.toLowerCase().includes(j)).map(k=>k.chunk_id)):new Set},[D,l]);Ce.useEffect(()=>{if(Z||z||D.length===0)return;const j=b.current;if(!j)return;const k=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let ue;try{ue=new KD({antialias:!0,powerPreference:"high-performance"})}catch{q(!0),G(!0);return}const he=Math.max(1,j.clientWidth),He=Math.max(1,j.clientHeight);ue.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),ue.setSize(he,He),j.innerHTML="",j.appendChild(ue.domElement);const $e=new QD;$e.background=new Nt("#f6f3ec");const at=new Ni(50,he/He,.1,400);at.position.set(0,7,26);const R=new u3(at,ue.domElement);R.enableDamping=!k,R.dampingFactor=.08,R.minDistance=4,R.maxDistance=85;const W=new r3(16776696,1.15),me=new RS(16774890,.85);me.position.set(14,24,18);const fe=new RS(16180185,.45);fe.position.set(-14,-8,-14),$e.add(W,me,fe);const De=new hc;$e.add(De);const Le=new Vg(.32,22,22),Ve=new Map,we=[],Ue=new Map,xt=[];D.forEach((Se,ke)=>{const Xe=jo(Se.cluster_id),Me=new Nt(Xe),ct=ce.get(Se.cluster_id)||1,st=Math.min(1.55,.88+Math.sqrt(ct)*.18),Ct=new i3({color:Me,roughness:.42,metalness:.06,transparent:!0,opacity:k?.96:0}),F=new ma(Le,Ct);F.position.set(Se.x,Se.y,Se.z),F.scale.setScalar(k?st:st*.6),F.userData={node:Se,baseColor:Me,baseScale:st,targetScale:st,orderIndex:ke},De.add(F),Ve.set(Se.chunk_id,F),we.push(F),Ue.set(Se.chunk_id,F.position);const Ne=`${Se.source_file} · p.${Se.page??1}`,le=A3(Ne,Xe);le.position.set(Se.x,Se.y+.85*st,Se.z),le.userData={chunkId:Se.chunk_id,clusterId:Se.cluster_id},De.add(le),xt.push(le)});let K=null,Kt=0;if(H.length>0){const Se=[];for(const ke of H){const Xe=Ue.get(ke.source),Me=Ue.get(ke.target);!Xe||!Me||Se.push(Xe.x,Xe.y,Xe.z,Me.x,Me.y,Me.z)}if(Se.length>0){K=new ea,K.setAttribute("position",new gi(Se,3)),Kt=Se.length/3,k||K.setDrawRange(0,0);const ke=new Jb({color:13353648,transparent:!0,opacity:.65});De.add(new t3(K,ke))}}const rt=new ul;we.forEach(Se=>rt.expandByPoint(Se.position));const tt=rt.getCenter(new ne),Pe=rt.getSize(new ne),pt=Math.min(46,Math.max(12,Pe.length()*1.1));R.target.copy(tt),at.position.copy(tt).add(new ne(0,pt*.28,pt)),R.update();const Ke=new o3,L=new ut;let w=null,ae=null;const ve=Se=>{w={x:Se.clientX,y:Se.clientY}},be=Se=>{const ke=ue.domElement.getBoundingClientRect();L.x=(Se.clientX-ke.left)/ke.width*2-1,L.y=-((Se.clientY-ke.top)/ke.height)*2+1,Ke.setFromCamera(L,at);const Xe=Ke.intersectObjects(we,!1);if(Xe.length>0){const Me=Xe[0].object.userData.node;ue.domElement.style.cursor="pointer",ae=Me.chunk_id,I(Me),U({x:Math.min(ke.width-230,Math.max(12,Se.clientX-ke.left+14)),y:Math.min(ke.height-72,Math.max(12,Se.clientY-ke.top+14))})}else ue.domElement.style.cursor="grab",ae!==null&&(ae=null,I(null))},ge=Se=>{if(!w)return;const ke=Math.hypot(Se.clientX-w.x,Se.clientY-w.y);if(w=null,ke>5)return;const Xe=ue.domElement.getBoundingClientRect();L.x=(Se.clientX-Xe.left)/Xe.width*2-1,L.y=-((Se.clientY-Xe.top)/Xe.height)*2+1,Ke.setFromCamera(L,at);const Me=Ke.intersectObjects(we,!1);Me.length>0&&p(Me[0].object.userData.node)};ue.domElement.addEventListener("pointerdown",ve),ue.domElement.addEventListener("pointermove",be),ue.domElement.addEventListener("pointerup",ge);const Ze=new ResizeObserver(()=>{const Se=Math.max(1,j.clientWidth),ke=Math.max(1,j.clientHeight);at.aspect=Se/ke,at.updateProjectionMatrix(),ue.setSize(Se,ke)});Ze.observe(j);const ze=performance.now(),Re=Kt>0?450:0;let mt=0;A.current={camera:at,controls:R,nodeMeshes:Ve,labelSprites:xt,boxCenter:tt,fitDist:pt,hoveredIdRef:()=>ae};const Te=()=>{mt=requestAnimationFrame(Te);const Se=performance.now()-ze;if(!k&&K&&Kt>0){const Me=Math.min(1,Se/Re),ct=Math.floor(Kt/2*Me)*2;K.setDrawRange(0,ct)}const Xe=at.position.distanceTo(R.target)<17;for(const Me of we){const ct=Se-(Re*.65+Me.userData.orderIndex*70);if(!k&&ct<320){const st=Math.max(0,Math.min(1,ct/320)),Ct=1-Math.pow(1-st,3),F=(.6+.4*Ct)*Me.userData.targetScale;Me.scale.setScalar(F),Me.material.opacity=Ct*(Me.userData.targetOpacity??.96)}else Me.scale.setScalar(Me.userData.targetScale),Me.material.opacity=Me.userData.targetOpacity??.96}for(const Me of xt){const st=Me.userData.chunkId===ae||Xe;Me.material.opacity=st?.95:0,Me.visible=st}R.update(),ue.render($e,at)};return Te(),()=>{cancelAnimationFrame(mt),Ze.disconnect(),ue.domElement.removeEventListener("pointerdown",ve),ue.domElement.removeEventListener("pointermove",be),ue.domElement.removeEventListener("pointerup",ge),Le.dispose(),ue.dispose(),A.current=null}},[D,H,Z,z,ce]),Ce.useEffect(()=>{const j=A.current;if(!j)return;const k=!!(l&&l.trim());for(const[ue,he]of j.nodeMeshes.entries()){const He=he.userData.node,$e=(c==null?void 0:c.chunk_id)===ue,at=re.has(ue),R=C!==null&&He.cluster_id!==C;$e?(he.userData.targetScale=he.userData.baseScale*1.45,he.userData.targetOpacity=1):k?(he.userData.targetScale=at?he.userData.baseScale*1.25:he.userData.baseScale*.72,he.userData.targetOpacity=at?1:.16):R?(he.userData.targetScale=he.userData.baseScale*.76,he.userData.targetOpacity=.18):(he.userData.targetScale=he.userData.baseScale,he.userData.targetOpacity=.96)}},[l,re,C,c]);const ye=j=>{const k=A.current;if(!k)return;const ue=k.camera.position.clone().sub(k.controls.target),he=Ub.clamp(ue.length()*j,4,80);ue.setLength(he),k.camera.position.copy(k.controls.target).add(ue),k.controls.update()},de=()=>{const j=A.current;j&&(j.controls.target.copy(j.boxCenter),j.camera.position.copy(j.boxCenter).add(new ne(0,j.fitDist*.28,j.fitDist)),j.controls.update())},Q=j=>{S(k=>k===j?null:j)};return e?E.jsx("div",{className:"h-full w-full p-6 flex items-center justify-center",children:E.jsxs("div",{className:"w-full max-w-xl space-y-4",children:[E.jsx(mi,{className:"h-64 w-full rounded-[22px]"}),E.jsxs("div",{className:"flex gap-2",children:[E.jsx(mi,{className:"h-9 w-32 rounded-full"}),E.jsx(mi,{className:"h-9 w-32 rounded-full"})]})]})}):n?E.jsx("div",{className:"h-full w-full p-6 flex items-center justify-center",children:E.jsx($o,{icon:E.jsx(Rm,{className:"w-5 h-5"}),title:"Could not load knowledge map",description:n,ctaLabel:"Retry",onCta:s})}):D.length===0?E.jsx("div",{className:"h-full w-full p-6 flex items-center justify-center",children:E.jsx($o,{icon:E.jsx(Rm,{className:"w-5 h-5"}),title:"Your knowledge map is empty",description:"Upload PDFs, Markdown, or text notes to cluster topics and explore semantic connections in 3D space.",ctaLabel:"Upload notes",onCta:y})}):E.jsxs("div",{className:"relative h-full w-full overflow-hidden bg-[#f6f3ec]",children:[Z?E.jsxs("div",{className:"h-full w-full overflow-y-auto p-6 pt-20 pb-24 max-w-4xl mx-auto",children:[E.jsx("div",{className:"bg-[#fffdf8] border border-[#e4ddcf] rounded-[22px] p-4 mb-5 shadow-warm",children:E.jsxs("svg",{viewBox:"0 0 600 180",className:"w-full h-[140px]",role:"img","aria-label":"2D topic connection overview",children:[H.slice(0,40).map((j,k)=>{const ue=D.findIndex(W=>W.chunk_id===j.source),he=D.findIndex(W=>W.chunk_id===j.target);if(ue<0||he<0)return null;const He=40+ue*79%520,$e=30+ue*47%120,at=40+he*79%520,R=30+he*47%120;return E.jsx("line",{x1:He,y1:$e,x2:at,y2:R,stroke:"#e4ddcf",strokeWidth:"1.5",className:"anim-edge",style:{"--dash-len":260}},`${j.source}-${j.target}-${k}`)}),D.map((j,k)=>{const ue=40+k*79%520,he=30+k*47%120,He=l&&!re.has(j.chunk_id)||C!==null&&j.cluster_id!==C;return E.jsx("circle",{cx:ue,cy:he,r:"6",fill:jo(j.cluster_id),opacity:He?.2:.95,className:"anim-pop cursor-pointer",style:{"--stagger":`${Math.min(k,15)*70}ms`},onClick:()=>p(j)},j.chunk_id)})]})}),E.jsx("div",{role:"list","aria-label":"Knowledge map nodes",className:"grid gap-3 sm:grid-cols-2",children:D.map((j,k)=>{const ue=l&&!re.has(j.chunk_id)||C!==null&&j.cluster_id!==C,he=jo(j.cluster_id),He=(c==null?void 0:c.chunk_id)===j.chunk_id;return E.jsxs("button",{type:"button",role:"listitem",onClick:()=>p(j),style:{"--stagger":`${Math.min(k,12)*70}ms`},className:`anim-pop text-left bg-[#fffdf8] border rounded-[16px] p-4 shadow-warm transition-all cursor-pointer min-h-[44px] ${He?"border-[#c4552b] ring-2 ring-[#c4552b]/25":"border-[#e4ddcf] hover:border-[#c4552b]"} ${ue?"opacity-35":"opacity-100"}`,children:[E.jsxs("div",{className:"flex items-center justify-between gap-2 mb-1.5",children:[E.jsxs("span",{className:"inline-flex items-center gap-1.5 text-[12px] font-medium text-[#5c564b]",children:[E.jsx("span",{className:"w-2.5 h-2.5 rounded-full",style:{backgroundColor:he}}),j.cluster_label]}),E.jsxs("span",{className:"text-[11px] text-[#8d8577]",children:["p.",j.page??1]})]}),E.jsx("div",{className:"font-heading text-[15px] font-semibold text-[#201d18] mb-1 truncate",children:j.source_file}),E.jsx("p",{className:"text-[12.5px] text-[#5c564b] line-clamp-2",children:j.preview})]},j.chunk_id)})})]}):E.jsx("div",{ref:b,className:"h-full w-full","aria-label":"3D Knowledge Graph Canvas"}),E.jsxs("div",{className:"absolute top-4 left-4 z-10 flex items-center gap-2 flex-wrap",children:[E.jsxs("span",{className:"map-glass border border-[#e4ddcf] rounded-full px-3.5 py-1.5 text-[12px] font-medium text-[#201d18] flex items-center gap-2 shadow-warm",children:[E.jsx("span",{className:"w-2 h-2 rounded-full bg-[#4f7a62]","aria-hidden":"true"}),"Ready · ",D.length," ",D.length===1?"node":"nodes"]}),(l==null?void 0:l.trim())&&E.jsxs("span",{className:"map-glass border border-[#e4ddcf] rounded-full px-3.5 py-1.5 text-[12px] font-medium text-[#c4552b] shadow-warm",children:[re.size," ",re.size===1?"match":"matches"]})]}),x&&!Z&&E.jsxs("div",{role:"tooltip",style:{left:O.x,top:O.y},className:"absolute z-20 pointer-events-none bg-[#201d18] text-[#fffdf8] rounded-full px-3.5 py-1.5 text-[12px] font-medium shadow-warm-lg flex items-center gap-2 max-w-[260px]",children:[E.jsx("span",{className:"truncate",children:x.source_file}),E.jsxs("span",{className:"text-[#e4ddcf] shrink-0",children:["· ",ce.get(x.cluster_id)||1," chunks"]})]}),E.jsx("div",{className:"absolute bottom-4 left-4 z-10",children:E.jsx(E3,{clusters:N,isolatedClusterId:C,onToggleCluster:Q})}),E.jsx("div",{className:"absolute bottom-4 right-4 z-10",children:E.jsx(M3,{onZoomIn:()=>ye(.76),onZoomOut:()=>ye(1.3),onFit:de,is2DMode:Z,onToggle2D:()=>G(j=>!j)})}),E.jsx(T3,{node:c,detail:d,loading:h,clusterChunkCount:c?ce.get(c.cluster_id)||1:0,onClose:m,onAskAbout:g,onQuizMe:_})]})}const C3=["A","B","C","D"];function R3({quiz:a,loading:e,error:n,onRetry:s,currentIndex:l,answersMap:c,feedbackMap:d,checking:h,submitting:p,completedAttempt:m,onSelectAnswer:g,onNextQuestion:_,onFinishQuiz:y,onStartNewQuiz:b}){const[A,C]=Ce.useState("");if(e)return E.jsxs("div",{className:"bg-[#fffdf8] border border-[#e4ddcf] rounded-[22px] p-6 shadow-warm space-y-4",children:[E.jsx(mi,{className:"h-3 w-full rounded-full"}),E.jsx(mi,{className:"h-9 w-4/5"}),E.jsx(mi,{count:4,className:"h-14"})]});if(n)return E.jsx("div",{className:"flex items-center justify-center",children:E.jsx($o,{icon:E.jsx(ed,{className:"w-5 h-5"}),title:"Could not generate quiz",description:n,ctaLabel:"Retry",onCta:s})});if(!a)return E.jsxs("div",{className:"bg-[#fffdf8] border border-[#e4ddcf] rounded-[22px] p-8 shadow-warm text-center",children:[E.jsx("h3",{className:"font-heading text-[22px] font-semibold text-[#201d18] mb-2",children:"Ready to practice"}),E.jsx("p",{className:"text-[14px] text-[#5c564b]",children:"Select a topic cluster on the left to generate a 5-question quiz grounded in your notes."})]});if(m)return E.jsxs("div",{className:"anim-rise bg-[#fffdf8] border border-[#e4ddcf] rounded-[22px] p-7 shadow-warm text-center",children:[E.jsx("div",{className:"inline-flex items-center px-3 py-1 rounded-full bg-[#e4efe8] text-[#4f7a62] text-[12px] font-semibold mb-3",children:"Quiz saved"}),E.jsxs("h2",{className:"font-heading text-[32px] font-semibold text-[#201d18] mb-1",children:[m.score," of ",m.total," (",m.percentage,"%)"]}),E.jsxs("p",{className:"text-[14px] text-[#5c564b] mb-6",children:["Topic: ",m.cluster_label]}),E.jsx("button",{type:"button",onClick:b,className:"min-h-[44px] px-6 py-2.5 rounded-full bg-[#201d18] text-[#fffdf8] text-[13.5px] font-medium hover:bg-[#353028] transition-colors cursor-pointer",children:"Practice another round"})]});const S=a.questions||[],x=S[l];if(!x)return null;const I=x.id,O=c[I],U=d[I],Z=!!U,G=Object.keys(d).length,z=Object.values(d).filter(D=>D.is_correct).length,q=l===S.length-1;return E.jsxs("div",{className:"anim-rise bg-[#fffdf8] border border-[#e4ddcf] rounded-[22px] p-6 shadow-warm flex flex-col gap-5",style:{"--stagger":"120ms"},children:[E.jsxs("div",{className:"space-y-2",children:[E.jsx("div",{className:"grid gap-1.5",style:{gridTemplateColumns:`repeat(${S.length}, minmax(0, 1fr))`},children:S.map((D,N)=>{const H=!!d[D.id],ce=N===l;return E.jsx("div",{className:`h-1.5 rounded-full transition-colors duration-300 ${H?"bg-[#201d18]":ce?"bg-[#c4552b]":"bg-[#efeae0]"}`},D.id)})}),E.jsx("div",{className:"flex items-center justify-between text-[12.5px] text-[#5c564b]",children:E.jsxs("span",{children:["Question ",l+1," of ",S.length," ·"," ",E.jsx("strong",{className:"font-medium text-[#201d18]",children:a.cluster_label})]})})]}),E.jsx("h3",{className:"font-heading text-[24px] min-[820px]:text-[26px] font-semibold text-[#201d18] leading-[1.3] whitespace-pre-wrap",children:x.question}),x.options&&x.options.length>0?E.jsx("div",{className:"space-y-2.5",children:x.options.map((D,N)=>{const H=C3[N]||String(N+1),ce=O===D,re=U&&U.correct_answer===D,ye=Z&&ce&&!U.is_correct;let de="border-[#e4ddcf] bg-[#fffdf8] text-[#201d18] hover:border-[#c4552b] hover:translate-x-[3px]";return Z&&(re?de="border-[#4f7a62] bg-[#e4efe8] text-[#201d18]":ye?de="border-[#c4552b] bg-[#f6e3d9] text-[#201d18]":de="border-[#e4ddcf] bg-[#fffdf8] text-[#8d8577] opacity-75"),E.jsxs("button",{type:"button",disabled:Z||h,onClick:()=>g(I,D),style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:`w-full text-left min-h-[52px] px-4 py-3 rounded-[16px] border flex items-center justify-between gap-3 transition-all duration-250 ${Z||h?"cursor-default":"cursor-pointer"} ${de}`,children:[E.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[E.jsx("span",{className:`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-semibold shrink-0 ${Z&&re?"bg-[#4f7a62] text-[#fffdf8]":ye?"bg-[#c4552b] text-[#fffdf8]":"bg-[#efeae0] text-[#5c564b]"}`,children:H}),E.jsx("span",{className:"text-[14.5px] leading-snug",children:D})]}),Z&&re&&E.jsx(gb,{className:"w-4 h-4 text-[#4f7a62] shrink-0"}),ye&&E.jsx(td,{className:"w-4 h-4 text-[#c4552b] shrink-0"})]},D)})}):E.jsxs("form",{onSubmit:D=>{D.preventDefault(),A.trim()&&!Z&&g(I,A.trim())},className:"flex gap-2",children:[E.jsx("input",{type:"text",value:Z?O||"":A,onChange:D=>C(D.target.value),disabled:Z||h,placeholder:"Type your answer...",className:"flex-1 min-h-[44px] px-4 rounded-[16px] bg-[#efeae0] border border-[#e4ddcf] text-[14.5px] text-[#201d18]"}),!Z&&E.jsx("button",{type:"submit",disabled:!A.trim()||h,className:"min-h-[44px] px-5 rounded-full bg-[#201d18] text-[#fffdf8] text-[13px] font-medium cursor-pointer",children:"Check"})]}),Z&&E.jsxs("div",{className:`anim-rise rounded-[16px] p-4 border text-[13.5px] leading-relaxed ${U.is_correct?"bg-[#e4efe8]/70 border-[#4f7a62]/40 text-[#201d18]":"bg-[#f6e3d9]/70 border-[#c4552b]/40 text-[#201d18]"}`,children:[E.jsx("div",{className:"font-semibold mb-1",children:U.is_correct?"Correct":`Correct answer: ${U.correct_answer}`}),U.explanation&&E.jsx("p",{className:"text-[#5c564b]",children:U.explanation}),U.source_ref&&E.jsxs("p",{className:"text-[12px] text-[#8d8577] mt-1.5",children:["Source: ",U.source_ref]})]}),E.jsxs("div",{className:"pt-2 flex items-center justify-between gap-3 flex-wrap border-t border-[#e4ddcf]",children:[E.jsxs("span",{className:"px-3.5 py-1.5 rounded-full bg-[#efeae0] text-[#201d18] text-[12.5px] font-medium",children:["Score ",z," of ",G," so far"]}),Z&&E.jsx("button",{type:"button",disabled:p,onClick:()=>{C(""),q?y():_()},className:"min-h-[44px] px-5 py-2 rounded-full bg-[#201d18] text-[#fffdf8] text-[13.5px] font-medium hover:bg-[#353028] transition-colors cursor-pointer",children:p?"Saving...":q?"Finish & save score":"Next question"})]})]})}function IS(a){if(!a)return"";const e=new Date(a);return Number.isNaN(e.getTime())?"":e.toLocaleDateString(void 0,{month:"short"})}function N3({history:a=[]}){var c,d;const e=a.slice(-8),n=Array.from({length:8}).map((h,p)=>{const m=8-e.length,g=p>=m?e[p-m]:null;return{key:(g==null?void 0:g.id)||`empty-${p}`,pct:g?Math.max(8,Math.min(100,Number(g.percentage)||0)):0,rawPct:g?Math.round(Number(g.percentage)||0):null,label:g?g.cluster_label:null,createdAt:(g==null?void 0:g.created_at)||null}}),s=IS((c=e[0])==null?void 0:c.created_at)||new Date().toLocaleDateString(void 0,{month:"short"}),l=IS((d=e[e.length-1])==null?void 0:d.created_at)||s;return E.jsxs("div",{className:"anim-rise bg-[#fffdf8] border border-[#e4ddcf] rounded-[22px] p-5 shadow-warm flex flex-col justify-between",style:{"--stagger":"180ms"},children:[E.jsxs("div",{className:"flex items-center justify-between mb-4",children:[E.jsx("h2",{className:"font-heading text-[18px] font-semibold text-[#201d18]",children:"Quiz scores"}),E.jsx("span",{className:"text-[12px] text-[#8d8577]",children:a.length===0?"No attempts yet":`Last ${e.length} quizzes`})]}),E.jsx("div",{className:"h-[190px] flex items-end gap-2.5 pt-4 pb-2 border-b border-[#e4ddcf]",children:n.map((h,p)=>{const m=h.rawPct!==null,g=h.rawPct>=75?"#4f7a62":h.rawPct>=45?"#c99a2e":"#c4552b";return E.jsxs("div",{className:"flex-1 h-full flex flex-col items-center justify-end gap-1.5",title:m?`${h.label}: ${h.rawPct}%`:"No quiz recorded",children:[m&&E.jsxs("span",{className:"text-[10.5px] font-medium text-[#5c564b]",children:[h.rawPct,"%"]}),E.jsx("div",{className:"anim-bar-y w-full rounded-t-[10px]",style:{height:m?`${h.pct}%`:"10%",backgroundColor:m?g:"#efeae0","--stagger":`${p*70}ms`}})]},h.key)})}),E.jsxs("div",{className:"flex items-center justify-between pt-2.5 text-[12px] text-[#8d8577]",children:[E.jsx("span",{children:s}),E.jsx("span",{children:l})]})]})}function xm({label:a,value:e,hint:n,staggerMs:s=0}){return E.jsxs("div",{style:{"--stagger":`${s}ms`},className:"anim-rise bg-[#fffdf8] border border-[#e4ddcf] rounded-[22px] p-5 shadow-warm",children:[E.jsx("div",{className:"text-[12.5px] font-medium text-[#5c564b]",children:a}),E.jsx("div",{className:"font-heading text-[32px] font-semibold text-[#201d18] leading-tight mt-1",children:e}),n&&E.jsx("div",{className:"text-[12px] text-[#8d8577] mt-1",children:n})]})}function D3({message:a,tone:e="dark"}){if(!a)return null;const n=e==="error";return E.jsx("div",{role:"status","aria-live":"polite",className:`anim-toast fixed bottom-20 md:bottom-6 left-1/2 z-50 px-5 py-2.5 rounded-full text-[13px] font-medium shadow-warm-lg pointer-events-none ${n?"bg-[#c4552b] text-[#fffdf8]":"bg-[#201d18] text-[#fffdf8]"}`,children:a})}const Sm=["uploading","chunking","embedding","clustering"];function U3({onFilesSelected:a,activeUpload:e}){const n=Ce.useRef(null),[s,l]=Ce.useState(!1),c=h=>{var p,m;h.preventDefault(),l(!1),(m=(p=h.dataTransfer)==null?void 0:p.files)!=null&&m.length&&a(Array.from(h.dataTransfer.files))},d=h=>{var p;(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),(p=n.current)==null||p.click())};return E.jsxs("div",{role:"button",tabIndex:0,"aria-label":"Upload PDF, Markdown, or text notes",onClick:()=>{var h;return!e&&((h=n.current)==null?void 0:h.click())},onKeyDown:d,onDragOver:h=>{h.preventDefault(),l(!0)},onDragLeave:()=>l(!1),onDrop:c,style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:`rounded-[16px] border-2 border-dashed p-5 text-center transition-all duration-250 ${e?"cursor-default":"cursor-pointer"} ${s?"border-[#c4552b] bg-[#f6e3d9]/55":"border-[#e4ddcf] bg-[#efeae0]/45 hover:border-[#c4552b] hover:bg-[#f6e3d9]/30"}`,children:[E.jsx("input",{ref:n,type:"file",accept:".pdf,.md,.txt",multiple:!0,className:"hidden",onChange:h=>{var p;(p=h.target.files)!=null&&p.length&&(a(Array.from(h.target.files)),h.target.value="")}}),e?E.jsxs("div",{className:"space-y-3 py-1",children:[E.jsx("div",{className:"text-[13.5px] font-semibold text-[#201d18] truncate",children:e.filename}),E.jsx("div",{className:"flex items-center justify-center gap-1.5 flex-wrap text-[11.5px]",children:Sm.map((h,p)=>{const m=Sm.indexOf(e.stage),g=e.stage==="done"||m>=0&&p<m,_=e.stage===h;return E.jsxs(Cg.Fragment,{children:[E.jsx("span",{className:`px-2.5 py-0.5 rounded-full font-medium capitalize transition-colors ${_?"bg-[#c4552b] text-[#fffdf8]":g?"bg-[#e4efe8] text-[#4f7a62]":"bg-[#efeae0] text-[#8d8577]"}`,children:h}),p<Sm.length-1&&E.jsx("span",{className:"text-[#8d8577]","aria-hidden":"true",children:"→"})]},h)})}),E.jsx("div",{className:"h-1.5 w-full rounded-full bg-[#efeae0] overflow-hidden",children:E.jsx("div",{className:"h-full rounded-full bg-[#c4552b] transition-all duration-300",style:{width:`${e.progress||15}%`}})})]}):E.jsxs("div",{className:"flex flex-col items-center gap-1.5",children:[E.jsx("div",{className:"w-10 h-10 rounded-full bg-[#fffdf8] border border-[#e4ddcf] flex items-center justify-center text-[#c4552b]",children:E.jsx(WT,{className:"w-5 h-5"})}),E.jsx("p",{className:"text-[13.5px] font-medium text-[#201d18]",children:"Drop PDF, .md, or .txt files here"}),E.jsx("p",{className:"text-[12px] text-[#8d8577]",children:"or click to browse · auto-chunked & mapped"})]})]})}const Nf={map:0,ask:1,quiz:2,library:3};function L3({activeTab:a,views:e}){const n=Ce.useRef(a),[s,l]=Ce.useState({current:a,outgoing:null,direction:1});return Ce.useEffect(()=>{const c=n.current;if(c===a)return;const d=(Nf[a]??0)>=(Nf[c]??0)?1:-1;n.current=a,l({current:a,outgoing:c,direction:d});const h=setTimeout(()=>{l(p=>({...p,outgoing:null}))},460);return()=>clearTimeout(h)},[a]),E.jsx("div",{className:"relative flex-1 min-h-0 overflow-hidden",children:Object.entries(e).map(([c,d])=>{const h=c===s.current,p=c===s.outgoing,m=h||p;let g="translateX(0px)",_=h?1:0;return p?(g=`translateX(${s.direction*-40}px)`,_=0):h||(g=`translateX(${((Nf[c]??0)>(Nf[s.current]??0)?1:-1)*40}px)`,_=0),E.jsx("section",{"aria-hidden":!h,style:{visibility:m?"visible":"hidden",pointerEvents:h?"auto":"none",opacity:_,transform:g,transition:"opacity 450ms cubic-bezier(.2,.7,.2,1), transform 450ms cubic-bezier(.2,.7,.2,1)"},className:"absolute inset-0 overflow-y-auto",children:d},c)})})}async function ha(a,e={},n){const s=new Headers(e.headers||{});if(n){const c=await n();c&&s.set("Authorization",`Bearer ${c}`)}const l=await fetch(a,{...e,headers:s});if(!l.ok){let c=`Request failed (${l.status})`;try{const h=await l.json();h!=null&&h.detail&&(c=h.detail)}catch{}const d=new Error(c);throw d.status=l.status,d}return l.json()}function O3(a,e,n){return new Promise(async(s,l)=>{const c=e?await e():null,d=new XMLHttpRequest;let h=[];const p=()=>{h.forEach(g=>clearTimeout(g)),h=[]};d.open("POST","/api/upload"),c&&d.setRequestHeader("Authorization",`Bearer ${c}`),n==null||n("uploading",10),d.upload.addEventListener("progress",g=>{if(!g.lengthComputable)return;const _=Math.min(35,Math.round(g.loaded/g.total*35));n==null||n("uploading",_)}),d.upload.addEventListener("load",()=>{n==null||n("chunking",48),h.push(setTimeout(()=>n==null?void 0:n("embedding",68),450)),h.push(setTimeout(()=>n==null?void 0:n("clustering",88),1100))}),d.addEventListener("load",()=>{p();let g={};try{g=JSON.parse(d.responseText||"{}")}catch{g={}}d.status>=200&&d.status<300?(n==null||n("done",100),s(g)):l(new Error(g.detail||`Upload failed (${d.status})`))}),d.addEventListener("error",()=>{p(),l(new Error("Network error during upload."))});const m=new FormData;m.append("file",a),d.send(m)})}const I3=()=>{};var PS={};/**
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
 */const tE=function(a){const e=[];let n=0;for(let s=0;s<a.length;s++){let l=a.charCodeAt(s);l<128?e[n++]=l:l<2048?(e[n++]=l>>6|192,e[n++]=l&63|128):(l&64512)===55296&&s+1<a.length&&(a.charCodeAt(s+1)&64512)===56320?(l=65536+((l&1023)<<10)+(a.charCodeAt(++s)&1023),e[n++]=l>>18|240,e[n++]=l>>12&63|128,e[n++]=l>>6&63|128,e[n++]=l&63|128):(e[n++]=l>>12|224,e[n++]=l>>6&63|128,e[n++]=l&63|128)}return e},P3=function(a){const e=[];let n=0,s=0;for(;n<a.length;){const l=a[n++];if(l<128)e[s++]=String.fromCharCode(l);else if(l>191&&l<224){const c=a[n++];e[s++]=String.fromCharCode((l&31)<<6|c&63)}else if(l>239&&l<365){const c=a[n++],d=a[n++],h=a[n++],p=((l&7)<<18|(c&63)<<12|(d&63)<<6|h&63)-65536;e[s++]=String.fromCharCode(55296+(p>>10)),e[s++]=String.fromCharCode(56320+(p&1023))}else{const c=a[n++],d=a[n++];e[s++]=String.fromCharCode((l&15)<<12|(c&63)<<6|d&63)}}return e.join("")},nE={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(a,e){if(!Array.isArray(a))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let l=0;l<a.length;l+=3){const c=a[l],d=l+1<a.length,h=d?a[l+1]:0,p=l+2<a.length,m=p?a[l+2]:0,g=c>>2,_=(c&3)<<4|h>>4;let y=(h&15)<<2|m>>6,b=m&63;p||(b=64,d||(y=64)),s.push(n[g],n[_],n[y],n[b])}return s.join("")},encodeString(a,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(a):this.encodeByteArray(tE(a),e)},decodeString(a,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(a):P3(this.decodeStringToByteArray(a,e))},decodeStringToByteArray(a,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let l=0;l<a.length;){const c=n[a.charAt(l++)],h=l<a.length?n[a.charAt(l)]:0;++l;const m=l<a.length?n[a.charAt(l)]:64;++l;const _=l<a.length?n[a.charAt(l)]:64;if(++l,c==null||h==null||m==null||_==null)throw new z3;const y=c<<2|h>>4;if(s.push(y),m!==64){const b=h<<4&240|m>>2;if(s.push(b),_!==64){const A=m<<6&192|_;s.push(A)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let a=0;a<this.ENCODED_VALS.length;a++)this.byteToCharMap_[a]=this.ENCODED_VALS.charAt(a),this.charToByteMap_[this.byteToCharMap_[a]]=a,this.byteToCharMapWebSafe_[a]=this.ENCODED_VALS_WEBSAFE.charAt(a),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[a]]=a,a>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(a)]=a,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(a)]=a)}}};class z3 extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const B3=function(a){const e=tE(a);return nE.encodeByteArray(e,!0)},iE=function(a){return B3(a).replace(/\./g,"")},aE=function(a){try{return nE.decodeString(a,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function F3(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const H3=()=>F3().__FIREBASE_DEFAULTS__,k3=()=>{if(typeof process>"u"||typeof PS>"u")return;const a=PS.__FIREBASE_DEFAULTS__;if(a)return JSON.parse(a)},V3=()=>{if(typeof document>"u")return;let a;try{a=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=a&&aE(a[1]);return e&&JSON.parse(e)},jg=()=>{try{return I3()||H3()||k3()||V3()}catch(a){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${a}`);return}},G3=a=>{var e,n;return(n=(e=jg())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[a]},sE=()=>{var a;return(a=jg())===null||a===void 0?void 0:a.config},rE=a=>{var e;return(e=jg())===null||e===void 0?void 0:e[`_${a}`]};/**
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
 */class j3{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}/**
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
 */function ld(a){try{return(a.startsWith("http://")||a.startsWith("https://")?new URL(a).hostname:a).endsWith(".cloudworkstations.dev")}catch{return!1}}async function X3(a){return(await fetch(a,{credentials:"include"})).ok}const vc={};function q3(){const a={prod:[],emulator:[]};for(const e of Object.keys(vc))vc[e]?a.emulator.push(e):a.prod.push(e);return a}function W3(a){let e=document.getElementById(a),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",a),n=!0),{created:n,element:e}}let zS=!1;function Y3(a,e){if(typeof window>"u"||typeof document>"u"||!ld(window.location.host)||vc[a]===e||vc[a]||zS)return;vc[a]=e;function n(y){return`__firebase__banner__${y}`}const s="__firebase__banner",c=q3().prod.length>0;function d(){const y=document.getElementById(s);y&&y.remove()}function h(y){y.style.display="flex",y.style.background="#7faaf0",y.style.position="fixed",y.style.bottom="5px",y.style.left="5px",y.style.padding=".5em",y.style.borderRadius="5px",y.style.alignItems="center"}function p(y,b){y.setAttribute("width","24"),y.setAttribute("id",b),y.setAttribute("height","24"),y.setAttribute("viewBox","0 0 24 24"),y.setAttribute("fill","none"),y.style.marginLeft="-6px"}function m(){const y=document.createElement("span");return y.style.cursor="pointer",y.style.marginLeft="16px",y.style.fontSize="24px",y.innerHTML=" &times;",y.onclick=()=>{zS=!0,d()},y}function g(y,b){y.setAttribute("id",b),y.innerText="Learn more",y.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",y.setAttribute("target","__blank"),y.style.paddingLeft="5px",y.style.textDecoration="underline"}function _(){const y=W3(s),b=n("text"),A=document.getElementById(b)||document.createElement("span"),C=n("learnmore"),S=document.getElementById(C)||document.createElement("a"),x=n("preprendIcon"),I=document.getElementById(x)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(y.created){const O=y.element;h(O),g(S,C);const U=m();p(I,x),O.append(I,A,S,U),document.body.appendChild(O)}c?(A.innerText="Preview backend disconnected.",I.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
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
</defs>`,A.innerText="Preview backend running in this workspace."),A.setAttribute("id",b)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",_):_()}/**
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
 */function Yn(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Z3(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Yn())}function K3(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Q3(){const a=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof a=="object"&&a.id!==void 0}function J3(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function $3(){const a=Yn();return a.indexOf("MSIE ")>=0||a.indexOf("Trident/")>=0}function eU(){try{return typeof indexedDB=="object"}catch{return!1}}function tU(){return new Promise((a,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",l=self.indexedDB.open(s);l.onsuccess=()=>{l.result.close(),n||self.indexedDB.deleteDatabase(s),a(!0)},l.onupgradeneeded=()=>{n=!1},l.onerror=()=>{var c;e(((c=l.error)===null||c===void 0?void 0:c.message)||"")}}catch(n){e(n)}})}/**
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
 */const nU="FirebaseError";class qs extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=nU,Object.setPrototypeOf(this,qs.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Cc.prototype.create)}}class Cc{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},l=`${this.service}/${e}`,c=this.errors[e],d=c?iU(c,s):"Error",h=`${this.serviceName}: ${d} (${l}).`;return new qs(l,h,s)}}function iU(a,e){return a.replace(aU,(n,s)=>{const l=e[s];return l!=null?String(l):`<${s}?>`})}const aU=/\{\$([^}]+)}/g;function sU(a){for(const e in a)if(Object.prototype.hasOwnProperty.call(a,e))return!1;return!0}function rl(a,e){if(a===e)return!0;const n=Object.keys(a),s=Object.keys(e);for(const l of n){if(!s.includes(l))return!1;const c=a[l],d=e[l];if(BS(c)&&BS(d)){if(!rl(c,d))return!1}else if(c!==d)return!1}for(const l of s)if(!n.includes(l))return!1;return!0}function BS(a){return a!==null&&typeof a=="object"}/**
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
 */function Rc(a){const e=[];for(const[n,s]of Object.entries(a))Array.isArray(s)?s.forEach(l=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(l))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function pc(a){const e={};return a.replace(/^\?/,"").split("&").forEach(s=>{if(s){const[l,c]=s.split("=");e[decodeURIComponent(l)]=decodeURIComponent(c)}}),e}function mc(a){const e=a.indexOf("?");if(!e)return"";const n=a.indexOf("#",e);return a.substring(e,n>0?n:void 0)}function rU(a,e){const n=new oU(a,e);return n.subscribe.bind(n)}class oU{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,s){let l;if(e===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");lU(e,["next","error","complete"])?l=e:l={next:e,error:n,complete:s},l.next===void 0&&(l.next=bm),l.error===void 0&&(l.error=bm),l.complete===void 0&&(l.complete=bm);const c=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?l.error(this.finalError):l.complete()}catch{}}),this.observers.push(l),c}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function lU(a,e){if(typeof a!="object"||a===null)return!1;for(const n of e)if(n in a&&typeof a[n]=="function")return!0;return!1}function bm(){}/**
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
 */function va(a){return a&&a._delegate?a._delegate:a}class ol{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const Er="[DEFAULT]";/**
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
 */class cU{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new j3;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const l=this.getOrInitializeService({instanceIdentifier:n});l&&s.resolve(l)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const s=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),l=(n=e==null?void 0:e.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(c){if(l)return null;throw c}else{if(l)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(fU(e))try{this.getOrInitializeService({instanceIdentifier:Er})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(n);try{const c=this.getOrInitializeService({instanceIdentifier:l});s.resolve(c)}catch{}}}}clearInstance(e=Er){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Er){return this.instances.has(e)}getOptions(e=Er){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const l=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[c,d]of this.instancesDeferred.entries()){const h=this.normalizeInstanceIdentifier(c);s===h&&d.resolve(l)}return l}onInit(e,n){var s;const l=this.normalizeInstanceIdentifier(n),c=(s=this.onInitCallbacks.get(l))!==null&&s!==void 0?s:new Set;c.add(e),this.onInitCallbacks.set(l,c);const d=this.instances.get(l);return d&&e(d,l),()=>{c.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const l of s)try{l(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:uU(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Er){return this.component?this.component.multipleInstances?e:Er:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function uU(a){return a===Er?void 0:a}function fU(a){return a.instantiationMode==="EAGER"}/**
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
 */class dU{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new cU(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var Zt;(function(a){a[a.DEBUG=0]="DEBUG",a[a.VERBOSE=1]="VERBOSE",a[a.INFO=2]="INFO",a[a.WARN=3]="WARN",a[a.ERROR=4]="ERROR",a[a.SILENT=5]="SILENT"})(Zt||(Zt={}));const hU={debug:Zt.DEBUG,verbose:Zt.VERBOSE,info:Zt.INFO,warn:Zt.WARN,error:Zt.ERROR,silent:Zt.SILENT},pU=Zt.INFO,mU={[Zt.DEBUG]:"log",[Zt.VERBOSE]:"log",[Zt.INFO]:"info",[Zt.WARN]:"warn",[Zt.ERROR]:"error"},gU=(a,e,...n)=>{if(e<a.logLevel)return;const s=new Date().toISOString(),l=mU[e];if(l)console[l](`[${s}]  ${a.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class oE{constructor(e){this.name=e,this._logLevel=pU,this._logHandler=gU,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Zt))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?hU[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Zt.DEBUG,...e),this._logHandler(this,Zt.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Zt.VERBOSE,...e),this._logHandler(this,Zt.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Zt.INFO,...e),this._logHandler(this,Zt.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Zt.WARN,...e),this._logHandler(this,Zt.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Zt.ERROR,...e),this._logHandler(this,Zt.ERROR,...e)}}const _U=(a,e)=>e.some(n=>a instanceof n);let FS,HS;function vU(){return FS||(FS=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function yU(){return HS||(HS=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const lE=new WeakMap,vg=new WeakMap,cE=new WeakMap,Em=new WeakMap,Xg=new WeakMap;function xU(a){const e=new Promise((n,s)=>{const l=()=>{a.removeEventListener("success",c),a.removeEventListener("error",d)},c=()=>{n(Vs(a.result)),l()},d=()=>{s(a.error),l()};a.addEventListener("success",c),a.addEventListener("error",d)});return e.then(n=>{n instanceof IDBCursor&&lE.set(n,a)}).catch(()=>{}),Xg.set(e,a),e}function SU(a){if(vg.has(a))return;const e=new Promise((n,s)=>{const l=()=>{a.removeEventListener("complete",c),a.removeEventListener("error",d),a.removeEventListener("abort",d)},c=()=>{n(),l()},d=()=>{s(a.error||new DOMException("AbortError","AbortError")),l()};a.addEventListener("complete",c),a.addEventListener("error",d),a.addEventListener("abort",d)});vg.set(a,e)}let yg={get(a,e,n){if(a instanceof IDBTransaction){if(e==="done")return vg.get(a);if(e==="objectStoreNames")return a.objectStoreNames||cE.get(a);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Vs(a[e])},set(a,e,n){return a[e]=n,!0},has(a,e){return a instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in a}};function bU(a){yg=a(yg)}function EU(a){return a===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=a.call(Mm(this),e,...n);return cE.set(s,e.sort?e.sort():[e]),Vs(s)}:yU().includes(a)?function(...e){return a.apply(Mm(this),e),Vs(lE.get(this))}:function(...e){return Vs(a.apply(Mm(this),e))}}function MU(a){return typeof a=="function"?EU(a):(a instanceof IDBTransaction&&SU(a),_U(a,vU())?new Proxy(a,yg):a)}function Vs(a){if(a instanceof IDBRequest)return xU(a);if(Em.has(a))return Em.get(a);const e=MU(a);return e!==a&&(Em.set(a,e),Xg.set(e,a)),e}const Mm=a=>Xg.get(a);function TU(a,e,{blocked:n,upgrade:s,blocking:l,terminated:c}={}){const d=indexedDB.open(a,e),h=Vs(d);return s&&d.addEventListener("upgradeneeded",p=>{s(Vs(d.result),p.oldVersion,p.newVersion,Vs(d.transaction),p)}),n&&d.addEventListener("blocked",p=>n(p.oldVersion,p.newVersion,p)),h.then(p=>{c&&p.addEventListener("close",()=>c()),l&&p.addEventListener("versionchange",m=>l(m.oldVersion,m.newVersion,m))}).catch(()=>{}),h}const AU=["get","getKey","getAll","getAllKeys","count"],wU=["put","add","delete","clear"],Tm=new Map;function kS(a,e){if(!(a instanceof IDBDatabase&&!(e in a)&&typeof e=="string"))return;if(Tm.get(e))return Tm.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,l=wU.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(l||AU.includes(n)))return;const c=async function(d,...h){const p=this.transaction(d,l?"readwrite":"readonly");let m=p.store;return s&&(m=m.index(h.shift())),(await Promise.all([m[n](...h),l&&p.done]))[0]};return Tm.set(e,c),c}bU(a=>({...a,get:(e,n,s)=>kS(e,n)||a.get(e,n,s),has:(e,n)=>!!kS(e,n)||a.has(e,n)}));/**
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
 */class CU{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(RU(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function RU(a){const e=a.getComponent();return(e==null?void 0:e.type)==="VERSION"}const xg="@firebase/app",VS="0.13.2";/**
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
 */const Ka=new oE("@firebase/app"),NU="@firebase/app-compat",DU="@firebase/analytics-compat",UU="@firebase/analytics",LU="@firebase/app-check-compat",OU="@firebase/app-check",IU="@firebase/auth",PU="@firebase/auth-compat",zU="@firebase/database",BU="@firebase/data-connect",FU="@firebase/database-compat",HU="@firebase/functions",kU="@firebase/functions-compat",VU="@firebase/installations",GU="@firebase/installations-compat",jU="@firebase/messaging",XU="@firebase/messaging-compat",qU="@firebase/performance",WU="@firebase/performance-compat",YU="@firebase/remote-config",ZU="@firebase/remote-config-compat",KU="@firebase/storage",QU="@firebase/storage-compat",JU="@firebase/firestore",$U="@firebase/ai",eL="@firebase/firestore-compat",tL="firebase",nL="11.10.0";/**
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
 */const Sg="[DEFAULT]",iL={[xg]:"fire-core",[NU]:"fire-core-compat",[UU]:"fire-analytics",[DU]:"fire-analytics-compat",[OU]:"fire-app-check",[LU]:"fire-app-check-compat",[IU]:"fire-auth",[PU]:"fire-auth-compat",[zU]:"fire-rtdb",[BU]:"fire-data-connect",[FU]:"fire-rtdb-compat",[HU]:"fire-fn",[kU]:"fire-fn-compat",[VU]:"fire-iid",[GU]:"fire-iid-compat",[jU]:"fire-fcm",[XU]:"fire-fcm-compat",[qU]:"fire-perf",[WU]:"fire-perf-compat",[YU]:"fire-rc",[ZU]:"fire-rc-compat",[KU]:"fire-gcs",[QU]:"fire-gcs-compat",[JU]:"fire-fst",[eL]:"fire-fst-compat",[$U]:"fire-vertex","fire-js":"fire-js",[tL]:"fire-js-all"};/**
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
 */const bc=new Map,aL=new Map,bg=new Map;function GS(a,e){try{a.container.addComponent(e)}catch(n){Ka.debug(`Component ${e.name} failed to register with FirebaseApp ${a.name}`,n)}}function Ec(a){const e=a.name;if(bg.has(e))return Ka.debug(`There were multiple attempts to register component ${e}.`),!1;bg.set(e,a);for(const n of bc.values())GS(n,a);for(const n of aL.values())GS(n,a);return!0}function uE(a,e){const n=a.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),a.container.getProvider(e)}function Ui(a){return a==null?!1:a.settings!==void 0}/**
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
 */const sL={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Gs=new Cc("app","Firebase",sL);/**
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
 */class rL{constructor(e,n,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new ol("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Gs.create("app-deleted",{appName:this._name})}}/**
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
 */const Nc=nL;function fE(a,e={}){let n=a;typeof e!="object"&&(e={name:e});const s=Object.assign({name:Sg,automaticDataCollectionEnabled:!0},e),l=s.name;if(typeof l!="string"||!l)throw Gs.create("bad-app-name",{appName:String(l)});if(n||(n=sE()),!n)throw Gs.create("no-options");const c=bc.get(l);if(c){if(rl(n,c.options)&&rl(s,c.config))return c;throw Gs.create("duplicate-app",{appName:l})}const d=new dU(l);for(const p of bg.values())d.addComponent(p);const h=new rL(n,s,d);return bc.set(l,h),h}function oL(a=Sg){const e=bc.get(a);if(!e&&a===Sg&&sE())return fE();if(!e)throw Gs.create("no-app",{appName:a});return e}function jS(){return Array.from(bc.values())}function Zo(a,e,n){var s;let l=(s=iL[a])!==null&&s!==void 0?s:a;n&&(l+=`-${n}`);const c=l.match(/\s|\//),d=e.match(/\s|\//);if(c||d){const h=[`Unable to register library "${l}" with version "${e}":`];c&&h.push(`library name "${l}" contains illegal characters (whitespace or "/")`),c&&d&&h.push("and"),d&&h.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Ka.warn(h.join(" "));return}Ec(new ol(`${l}-version`,()=>({library:l,version:e}),"VERSION"))}/**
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
 */const lL="firebase-heartbeat-database",cL=1,Mc="firebase-heartbeat-store";let Am=null;function dE(){return Am||(Am=TU(lL,cL,{upgrade:(a,e)=>{switch(e){case 0:try{a.createObjectStore(Mc)}catch(n){console.warn(n)}}}}).catch(a=>{throw Gs.create("idb-open",{originalErrorMessage:a.message})})),Am}async function uL(a){try{const n=(await dE()).transaction(Mc),s=await n.objectStore(Mc).get(hE(a));return await n.done,s}catch(e){if(e instanceof qs)Ka.warn(e.message);else{const n=Gs.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Ka.warn(n.message)}}}async function XS(a,e){try{const s=(await dE()).transaction(Mc,"readwrite");await s.objectStore(Mc).put(e,hE(a)),await s.done}catch(n){if(n instanceof qs)Ka.warn(n.message);else{const s=Gs.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});Ka.warn(s.message)}}}function hE(a){return`${a.name}!${a.options.appId}`}/**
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
 */const fL=1024,dL=30;class hL{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new mL(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,n;try{const l=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),c=qS();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===c||this._heartbeatsCache.heartbeats.some(d=>d.date===c))return;if(this._heartbeatsCache.heartbeats.push({date:c,agent:l}),this._heartbeatsCache.heartbeats.length>dL){const d=gL(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(d,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){Ka.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=qS(),{heartbeatsToSend:s,unsentEntries:l}=pL(this._heartbeatsCache.heartbeats),c=iE(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,l.length>0?(this._heartbeatsCache.heartbeats=l,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),c}catch(n){return Ka.warn(n),""}}}function qS(){return new Date().toISOString().substring(0,10)}function pL(a,e=fL){const n=[];let s=a.slice();for(const l of a){const c=n.find(d=>d.agent===l.agent);if(c){if(c.dates.push(l.date),WS(n)>e){c.dates.pop();break}}else if(n.push({agent:l.agent,dates:[l.date]}),WS(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class mL{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return eU()?tU().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await uL(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const l=await this.read();return XS(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:l.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const l=await this.read();return XS(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:l.lastSentHeartbeatDate,heartbeats:[...l.heartbeats,...e.heartbeats]})}else return}}function WS(a){return iE(JSON.stringify({version:2,heartbeats:a})).length}function gL(a){if(a.length===0)return-1;let e=0,n=a[0].date;for(let s=1;s<a.length;s++)a[s].date<n&&(n=a[s].date,e=s);return e}/**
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
 */function _L(a){Ec(new ol("platform-logger",e=>new CU(e),"PRIVATE")),Ec(new ol("heartbeat",e=>new hL(e),"PRIVATE")),Zo(xg,VS,a),Zo(xg,VS,"esm2017"),Zo("fire-js","")}_L("");var vL="firebase",yL="11.10.0";/**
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
 */Zo(vL,yL,"app");function qg(a,e){var n={};for(var s in a)Object.prototype.hasOwnProperty.call(a,s)&&e.indexOf(s)<0&&(n[s]=a[s]);if(a!=null&&typeof Object.getOwnPropertySymbols=="function")for(var l=0,s=Object.getOwnPropertySymbols(a);l<s.length;l++)e.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(a,s[l])&&(n[s[l]]=a[s[l]]);return n}function pE(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const xL=pE,mE=new Cc("auth","Firebase",pE());/**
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
 */const Yf=new oE("@firebase/auth");function SL(a,...e){Yf.logLevel<=Zt.WARN&&Yf.warn(`Auth (${Nc}): ${a}`,...e)}function Ff(a,...e){Yf.logLevel<=Zt.ERROR&&Yf.error(`Auth (${Nc}): ${a}`,...e)}/**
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
 */function Li(a,...e){throw Yg(a,...e)}function $i(a,...e){return Yg(a,...e)}function Wg(a,e,n){const s=Object.assign(Object.assign({},xL()),{[e]:n});return new Cc("auth","Firebase",s).create(e,{appName:a.name})}function Ya(a){return Wg(a,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function bL(a,e,n){const s=n;if(!(e instanceof s))throw s.name!==e.constructor.name&&Li(a,"argument-error"),Wg(a,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Yg(a,...e){if(typeof a!="string"){const n=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=a.name),a._errorFactory.create(n,...s)}return mE.create(a,...e)}function ft(a,e,...n){if(!a)throw Yg(e,...n)}function ja(a){const e="INTERNAL ASSERTION FAILED: "+a;throw Ff(e),new Error(e)}function Qa(a,e){a||ja(e)}/**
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
 */function Eg(){var a;return typeof self<"u"&&((a=self.location)===null||a===void 0?void 0:a.href)||""}function EL(){return YS()==="http:"||YS()==="https:"}function YS(){var a;return typeof self<"u"&&((a=self.location)===null||a===void 0?void 0:a.protocol)||null}/**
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
 */function ML(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(EL()||Q3()||"connection"in navigator)?navigator.onLine:!0}function TL(){if(typeof navigator>"u")return null;const a=navigator;return a.languages&&a.languages[0]||a.language||null}/**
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
 */class Dc{constructor(e,n){this.shortDelay=e,this.longDelay=n,Qa(n>e,"Short delay should be less than long delay!"),this.isMobile=Z3()||J3()}get(){return ML()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function Zg(a,e){Qa(a.emulator,"Emulator should always be set here");const{url:n}=a.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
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
 */class gE{static initialize(e,n,s){this.fetchImpl=e,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;ja("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;ja("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;ja("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const AL={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const wL=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],CL=new Dc(3e4,6e4);function Ws(a,e){return a.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:a.tenantId}):e}async function Ja(a,e,n,s,l={}){return _E(a,l,async()=>{let c={},d={};s&&(e==="GET"?d=s:c={body:JSON.stringify(s)});const h=Rc(Object.assign({key:a.config.apiKey},d)).slice(1),p=await a._getAdditionalHeaders();p["Content-Type"]="application/json",a.languageCode&&(p["X-Firebase-Locale"]=a.languageCode);const m=Object.assign({method:e,headers:p},c);return K3()||(m.referrerPolicy="no-referrer"),a.emulatorConfig&&ld(a.emulatorConfig.host)&&(m.credentials="include"),gE.fetch()(await vE(a,a.config.apiHost,n,h),m)})}async function _E(a,e,n){a._canInitEmulator=!1;const s=Object.assign(Object.assign({},AL),e);try{const l=new NL(a),c=await Promise.race([n(),l.promise]);l.clearNetworkTimeout();const d=await c.json();if("needConfirmation"in d)throw Df(a,"account-exists-with-different-credential",d);if(c.ok&&!("errorMessage"in d))return d;{const h=c.ok?d.errorMessage:d.error.message,[p,m]=h.split(" : ");if(p==="FEDERATED_USER_ID_ALREADY_LINKED")throw Df(a,"credential-already-in-use",d);if(p==="EMAIL_EXISTS")throw Df(a,"email-already-in-use",d);if(p==="USER_DISABLED")throw Df(a,"user-disabled",d);const g=s[p]||p.toLowerCase().replace(/[_\s]+/g,"-");if(m)throw Wg(a,g,m);Li(a,g)}}catch(l){if(l instanceof qs)throw l;Li(a,"network-request-failed",{message:String(l)})}}async function Uc(a,e,n,s,l={}){const c=await Ja(a,e,n,s,l);return"mfaPendingCredential"in c&&Li(a,"multi-factor-auth-required",{_serverResponse:c}),c}async function vE(a,e,n,s){const l=`${e}${n}?${s}`,c=a,d=c.config.emulator?Zg(a.config,l):`${a.config.apiScheme}://${l}`;return wL.includes(n)&&(await c._persistenceManagerAvailable,c._getPersistenceType()==="COOKIE")?c._getPersistence()._getFinalTarget(d).toString():d}function RL(a){switch(a){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class NL{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s($i(this.auth,"network-request-failed")),CL.get())})}}function Df(a,e,n){const s={appName:a.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const l=$i(a,e,s);return l.customData._tokenResponse=n,l}function ZS(a){return a!==void 0&&a.enterprise!==void 0}class DL{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return RL(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function UL(a,e){return Ja(a,"GET","/v2/recaptchaConfig",Ws(a,e))}/**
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
 */async function LL(a,e){return Ja(a,"POST","/v1/accounts:delete",e)}async function Zf(a,e){return Ja(a,"POST","/v1/accounts:lookup",e)}/**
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
 */function yc(a){if(a)try{const e=new Date(Number(a));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function OL(a,e=!1){const n=va(a),s=await n.getIdToken(e),l=Kg(s);ft(l&&l.exp&&l.auth_time&&l.iat,n.auth,"internal-error");const c=typeof l.firebase=="object"?l.firebase:void 0,d=c==null?void 0:c.sign_in_provider;return{claims:l,token:s,authTime:yc(wm(l.auth_time)),issuedAtTime:yc(wm(l.iat)),expirationTime:yc(wm(l.exp)),signInProvider:d||null,signInSecondFactor:(c==null?void 0:c.sign_in_second_factor)||null}}function wm(a){return Number(a)*1e3}function Kg(a){const[e,n,s]=a.split(".");if(e===void 0||n===void 0||s===void 0)return Ff("JWT malformed, contained fewer than 3 sections"),null;try{const l=aE(n);return l?JSON.parse(l):(Ff("Failed to decode base64 JWT payload"),null)}catch(l){return Ff("Caught error parsing JWT payload as JSON",l==null?void 0:l.toString()),null}}function KS(a){const e=Kg(a);return ft(e,"internal-error"),ft(typeof e.exp<"u","internal-error"),ft(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function ll(a,e,n=!1){if(n)return e;try{return await e}catch(s){throw s instanceof qs&&IL(s)&&a.auth.currentUser===a&&await a.auth.signOut(),s}}function IL({code:a}){return a==="auth/user-disabled"||a==="auth/user-token-expired"}/**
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
 */class PL{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const l=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,l)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class Mg{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=yc(this.lastLoginAt),this.creationTime=yc(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function Kf(a){var e;const n=a.auth,s=await a.getIdToken(),l=await ll(a,Zf(n,{idToken:s}));ft(l==null?void 0:l.users.length,n,"internal-error");const c=l.users[0];a._notifyReloadListener(c);const d=!((e=c.providerUserInfo)===null||e===void 0)&&e.length?yE(c.providerUserInfo):[],h=BL(a.providerData,d),p=a.isAnonymous,m=!(a.email&&c.passwordHash)&&!(h!=null&&h.length),g=p?m:!1,_={uid:c.localId,displayName:c.displayName||null,photoURL:c.photoUrl||null,email:c.email||null,emailVerified:c.emailVerified||!1,phoneNumber:c.phoneNumber||null,tenantId:c.tenantId||null,providerData:h,metadata:new Mg(c.createdAt,c.lastLoginAt),isAnonymous:g};Object.assign(a,_)}async function zL(a){const e=va(a);await Kf(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function BL(a,e){return[...a.filter(s=>!e.some(l=>l.providerId===s.providerId)),...e]}function yE(a){return a.map(e=>{var{providerId:n}=e,s=qg(e,["providerId"]);return{providerId:n,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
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
 */async function FL(a,e){const n=await _E(a,{},async()=>{const s=Rc({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:l,apiKey:c}=a.config,d=await vE(a,l,"/v1/token",`key=${c}`),h=await a._getAdditionalHeaders();h["Content-Type"]="application/x-www-form-urlencoded";const p={method:"POST",headers:h,body:s};return a.emulatorConfig&&ld(a.emulatorConfig.host)&&(p.credentials="include"),gE.fetch()(d,p)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function HL(a,e){return Ja(a,"POST","/v2/accounts:revokeToken",Ws(a,e))}/**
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
 */class Ko{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ft(e.idToken,"internal-error"),ft(typeof e.idToken<"u","internal-error"),ft(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):KS(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){ft(e.length!==0,"internal-error");const n=KS(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(ft(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:s,refreshToken:l,expiresIn:c}=await FL(e,n);this.updateTokensAndExpiration(s,l,Number(c))}updateTokensAndExpiration(e,n,s){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,n){const{refreshToken:s,accessToken:l,expirationTime:c}=n,d=new Ko;return s&&(ft(typeof s=="string","internal-error",{appName:e}),d.refreshToken=s),l&&(ft(typeof l=="string","internal-error",{appName:e}),d.accessToken=l),c&&(ft(typeof c=="number","internal-error",{appName:e}),d.expirationTime=c),d}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Ko,this.toJSON())}_performRefresh(){return ja("not implemented")}}/**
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
 */function Os(a,e){ft(typeof a=="string"||typeof a>"u","internal-error",{appName:e})}class Ki{constructor(e){var{uid:n,auth:s,stsTokenManager:l}=e,c=qg(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new PL(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=s,this.stsTokenManager=l,this.accessToken=l.accessToken,this.displayName=c.displayName||null,this.email=c.email||null,this.emailVerified=c.emailVerified||!1,this.phoneNumber=c.phoneNumber||null,this.photoURL=c.photoURL||null,this.isAnonymous=c.isAnonymous||!1,this.tenantId=c.tenantId||null,this.providerData=c.providerData?[...c.providerData]:[],this.metadata=new Mg(c.createdAt||void 0,c.lastLoginAt||void 0)}async getIdToken(e){const n=await ll(this,this.stsTokenManager.getToken(this.auth,e));return ft(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return OL(this,e)}reload(){return zL(this)}_assign(e){this!==e&&(ft(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new Ki(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(e){ft(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),n&&await Kf(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ui(this.auth.app))return Promise.reject(Ya(this.auth));const e=await this.getIdToken();return await ll(this,LL(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var s,l,c,d,h,p,m,g;const _=(s=n.displayName)!==null&&s!==void 0?s:void 0,y=(l=n.email)!==null&&l!==void 0?l:void 0,b=(c=n.phoneNumber)!==null&&c!==void 0?c:void 0,A=(d=n.photoURL)!==null&&d!==void 0?d:void 0,C=(h=n.tenantId)!==null&&h!==void 0?h:void 0,S=(p=n._redirectEventId)!==null&&p!==void 0?p:void 0,x=(m=n.createdAt)!==null&&m!==void 0?m:void 0,I=(g=n.lastLoginAt)!==null&&g!==void 0?g:void 0,{uid:O,emailVerified:U,isAnonymous:Z,providerData:G,stsTokenManager:z}=n;ft(O&&z,e,"internal-error");const q=Ko.fromJSON(this.name,z);ft(typeof O=="string",e,"internal-error"),Os(_,e.name),Os(y,e.name),ft(typeof U=="boolean",e,"internal-error"),ft(typeof Z=="boolean",e,"internal-error"),Os(b,e.name),Os(A,e.name),Os(C,e.name),Os(S,e.name),Os(x,e.name),Os(I,e.name);const D=new Ki({uid:O,auth:e,email:y,emailVerified:U,displayName:_,isAnonymous:Z,photoURL:A,phoneNumber:b,tenantId:C,stsTokenManager:q,createdAt:x,lastLoginAt:I});return G&&Array.isArray(G)&&(D.providerData=G.map(N=>Object.assign({},N))),S&&(D._redirectEventId=S),D}static async _fromIdTokenResponse(e,n,s=!1){const l=new Ko;l.updateFromServerResponse(n);const c=new Ki({uid:n.localId,auth:e,stsTokenManager:l,isAnonymous:s});return await Kf(c),c}static async _fromGetAccountInfoResponse(e,n,s){const l=n.users[0];ft(l.localId!==void 0,"internal-error");const c=l.providerUserInfo!==void 0?yE(l.providerUserInfo):[],d=!(l.email&&l.passwordHash)&&!(c!=null&&c.length),h=new Ko;h.updateFromIdToken(s);const p=new Ki({uid:l.localId,auth:e,stsTokenManager:h,isAnonymous:d}),m={uid:l.localId,displayName:l.displayName||null,photoURL:l.photoUrl||null,email:l.email||null,emailVerified:l.emailVerified||!1,phoneNumber:l.phoneNumber||null,tenantId:l.tenantId||null,providerData:c,metadata:new Mg(l.createdAt,l.lastLoginAt),isAnonymous:!(l.email&&l.passwordHash)&&!(c!=null&&c.length)};return Object.assign(p,m),p}}/**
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
 */const QS=new Map;function Xa(a){Qa(a instanceof Function,"Expected a class definition");let e=QS.get(a);return e?(Qa(e instanceof a,"Instance stored in cache mismatched with class"),e):(e=new a,QS.set(a,e),e)}/**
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
 */class xE{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}xE.type="NONE";const JS=xE;/**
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
 */function Hf(a,e,n){return`firebase:${a}:${e}:${n}`}class Qo{constructor(e,n,s){this.persistence=e,this.auth=n,this.userKey=s;const{config:l,name:c}=this.auth;this.fullUserKey=Hf(this.userKey,l.apiKey,c),this.fullPersistenceKey=Hf("persistence",l.apiKey,c),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await Zf(this.auth,{idToken:e}).catch(()=>{});return n?Ki._fromGetAccountInfoResponse(this.auth,n,e):null}return Ki._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,s="authUser"){if(!n.length)return new Qo(Xa(JS),e,s);const l=(await Promise.all(n.map(async m=>{if(await m._isAvailable())return m}))).filter(m=>m);let c=l[0]||Xa(JS);const d=Hf(s,e.config.apiKey,e.name);let h=null;for(const m of n)try{const g=await m._get(d);if(g){let _;if(typeof g=="string"){const y=await Zf(e,{idToken:g}).catch(()=>{});if(!y)break;_=await Ki._fromGetAccountInfoResponse(e,y,g)}else _=Ki._fromJSON(e,g);m!==c&&(h=_),c=m;break}}catch{}const p=l.filter(m=>m._shouldAllowMigration);return!c._shouldAllowMigration||!p.length?new Qo(c,e,s):(c=p[0],h&&await c._set(d,h.toJSON()),await Promise.all(n.map(async m=>{if(m!==c)try{await m._remove(d)}catch{}})),new Qo(c,e,s))}}/**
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
 */function $S(a){const e=a.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(ME(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(SE(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(AE(e))return"Blackberry";if(wE(e))return"Webos";if(bE(e))return"Safari";if((e.includes("chrome/")||EE(e))&&!e.includes("edge/"))return"Chrome";if(TE(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=a.match(n);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function SE(a=Yn()){return/firefox\//i.test(a)}function bE(a=Yn()){const e=a.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function EE(a=Yn()){return/crios\//i.test(a)}function ME(a=Yn()){return/iemobile/i.test(a)}function TE(a=Yn()){return/android/i.test(a)}function AE(a=Yn()){return/blackberry/i.test(a)}function wE(a=Yn()){return/webos/i.test(a)}function Qg(a=Yn()){return/iphone|ipad|ipod/i.test(a)||/macintosh/i.test(a)&&/mobile/i.test(a)}function kL(a=Yn()){var e;return Qg(a)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function VL(){return $3()&&document.documentMode===10}function CE(a=Yn()){return Qg(a)||TE(a)||wE(a)||AE(a)||/windows phone/i.test(a)||ME(a)}/**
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
 */function RE(a,e=[]){let n;switch(a){case"Browser":n=$S(Yn());break;case"Worker":n=`${$S(Yn())}-${a}`;break;default:n=a}const s=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${Nc}/${s}`}/**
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
 */class GL{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const s=c=>new Promise((d,h)=>{try{const p=e(c);d(p)}catch(p){h(p)}});s.onAbort=n,this.queue.push(s);const l=this.queue.length-1;return()=>{this.queue[l]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const s of this.queue)await s(e),s.onAbort&&n.push(s.onAbort)}catch(s){n.reverse();for(const l of n)try{l()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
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
 */async function jL(a,e={}){return Ja(a,"GET","/v2/passwordPolicy",Ws(a,e))}/**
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
 */const XL=6;class qL{constructor(e){var n,s,l,c;const d=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=d.minPasswordLength)!==null&&n!==void 0?n:XL,d.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=d.maxPasswordLength),d.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=d.containsLowercaseCharacter),d.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=d.containsUppercaseCharacter),d.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=d.containsNumericCharacter),d.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=d.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(l=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&l!==void 0?l:"",this.forceUpgradeOnSignin=(c=e.forceUpgradeOnSignin)!==null&&c!==void 0?c:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var n,s,l,c,d,h;const p={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,p),this.validatePasswordCharacterOptions(e,p),p.isValid&&(p.isValid=(n=p.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),p.isValid&&(p.isValid=(s=p.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),p.isValid&&(p.isValid=(l=p.containsLowercaseLetter)!==null&&l!==void 0?l:!0),p.isValid&&(p.isValid=(c=p.containsUppercaseLetter)!==null&&c!==void 0?c:!0),p.isValid&&(p.isValid=(d=p.containsNumericCharacter)!==null&&d!==void 0?d:!0),p.isValid&&(p.isValid=(h=p.containsNonAlphanumericCharacter)!==null&&h!==void 0?h:!0),p}validatePasswordLengthOptions(e,n){const s=this.customStrengthOptions.minPasswordLength,l=this.customStrengthOptions.maxPasswordLength;s&&(n.meetsMinPasswordLength=e.length>=s),l&&(n.meetsMaxPasswordLength=e.length<=l)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let s;for(let l=0;l<e.length;l++)s=e.charAt(l),this.updatePasswordCharacterOptionsStatuses(n,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,n,s,l,c){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=l)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=c))}}/**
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
 */class WL{constructor(e,n,s,l){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=s,this.config=l,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new eb(this),this.idTokenSubscription=new eb(this),this.beforeStateQueue=new GL(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=mE,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=l.sdkClientVersion,this._persistenceManagerAvailable=new Promise(c=>this._resolvePersistenceManagerAvailable=c)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=Xa(n)),this._initializationPromise=this.queue(async()=>{var s,l,c;if(!this._deleted&&(this.persistenceManager=await Qo.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((l=this._popupRedirectResolver)===null||l===void 0)&&l._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((c=this.currentUser)===null||c===void 0?void 0:c.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await Zf(this,{idToken:e}),s=await Ki._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(s)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var n;if(Ui(this.app)){const d=this.app.settings.authIdToken;return d?new Promise(h=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(d).then(h,h))}):this.directlySetCurrentUser(null)}const s=await this.assertedPersistence.getCurrentUser();let l=s,c=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const d=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,h=l==null?void 0:l._redirectEventId,p=await this.tryRedirectSignIn(e);(!d||d===h)&&(p!=null&&p.user)&&(l=p.user,c=!0)}if(!l)return this.directlySetCurrentUser(null);if(!l._redirectEventId){if(c)try{await this.beforeStateQueue.runMiddleware(l)}catch(d){l=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(d))}return l?this.reloadAndSetCurrentUserOrClear(l):this.directlySetCurrentUser(null)}return ft(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===l._redirectEventId?this.directlySetCurrentUser(l):this.reloadAndSetCurrentUserOrClear(l)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await Kf(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=TL()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ui(this.app))return Promise.reject(Ya(this));const n=e?va(e):null;return n&&ft(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&ft(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Ui(this.app)?Promise.reject(Ya(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ui(this.app)?Promise.reject(Ya(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Xa(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await jL(this),n=new qL(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Cc("auth","Firebase",e())}onAuthStateChanged(e,n,s){return this.registerStateListener(this.authStateSubscription,e,n,s)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,s){return this.registerStateListener(this.idTokenSubscription,e,n,s)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(s.tenantId=this.tenantId),await HL(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const s=await this.getOrInitRedirectPersistenceManager(n);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&Xa(e)||this._popupRedirectResolver;ft(n,this,"argument-error"),this.redirectPersistenceManager=await Qo.create(this,[Xa(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,s,l){if(this._deleted)return()=>{};const c=typeof n=="function"?n:n.next.bind(n);let d=!1;const h=this._isInitialized?Promise.resolve():this._initializationPromise;if(ft(h,this,"internal-error"),h.then(()=>{d||c(this.currentUser)}),typeof n=="function"){const p=e.addObserver(n,s,l);return()=>{d=!0,p()}}else{const p=e.addObserver(n);return()=>{d=!0,p()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ft(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=RE(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(n["X-Firebase-Client"]=s);const l=await this._getAppCheckToken();return l&&(n["X-Firebase-AppCheck"]=l),n}async _getAppCheckToken(){var e;if(Ui(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const n=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return n!=null&&n.error&&SL(`Error while retrieving App Check token: ${n.error}`),n==null?void 0:n.token}}function Ys(a){return va(a)}class eb{constructor(e){this.auth=e,this.observer=null,this.addObserver=rU(n=>this.observer=n)}get next(){return ft(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let cd={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function YL(a){cd=a}function NE(a){return cd.loadJS(a)}function ZL(){return cd.recaptchaEnterpriseScript}function KL(){return cd.gapiScript}function QL(a){return`__${a}${Math.floor(Math.random()*1e6)}`}class JL{constructor(){this.enterprise=new $L}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class $L{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const eO="recaptcha-enterprise",DE="NO_RECAPTCHA";class tO{constructor(e){this.type=eO,this.auth=Ys(e)}async verify(e="verify",n=!1){async function s(c){if(!n){if(c.tenantId==null&&c._agentRecaptchaConfig!=null)return c._agentRecaptchaConfig.siteKey;if(c.tenantId!=null&&c._tenantRecaptchaConfigs[c.tenantId]!==void 0)return c._tenantRecaptchaConfigs[c.tenantId].siteKey}return new Promise(async(d,h)=>{UL(c,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(p=>{if(p.recaptchaKey===void 0)h(new Error("recaptcha Enterprise site key undefined"));else{const m=new DL(p);return c.tenantId==null?c._agentRecaptchaConfig=m:c._tenantRecaptchaConfigs[c.tenantId]=m,d(m.siteKey)}}).catch(p=>{h(p)})})}function l(c,d,h){const p=window.grecaptcha;ZS(p)?p.enterprise.ready(()=>{p.enterprise.execute(c,{action:e}).then(m=>{d(m)}).catch(()=>{d(DE)})}):h(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new JL().execute("siteKey",{action:"verify"}):new Promise((c,d)=>{s(this.auth).then(h=>{if(!n&&ZS(window.grecaptcha))l(h,c,d);else{if(typeof window>"u"){d(new Error("RecaptchaVerifier is only supported in browser"));return}let p=ZL();p.length!==0&&(p+=h),NE(p).then(()=>{l(h,c,d)}).catch(m=>{d(m)})}}).catch(h=>{d(h)})})}}async function tb(a,e,n,s=!1,l=!1){const c=new tO(a);let d;if(l)d=DE;else try{d=await c.verify(n)}catch{d=await c.verify(n,!0)}const h=Object.assign({},e);if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in h){const p=h.phoneEnrollmentInfo.phoneNumber,m=h.phoneEnrollmentInfo.recaptchaToken;Object.assign(h,{phoneEnrollmentInfo:{phoneNumber:p,recaptchaToken:m,captchaResponse:d,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in h){const p=h.phoneSignInInfo.recaptchaToken;Object.assign(h,{phoneSignInInfo:{recaptchaToken:p,captchaResponse:d,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return h}return s?Object.assign(h,{captchaResp:d}):Object.assign(h,{captchaResponse:d}),Object.assign(h,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(h,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),h}async function Tg(a,e,n,s,l){var c;if(!((c=a._getRecaptchaConfig())===null||c===void 0)&&c.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const d=await tb(a,e,n,n==="getOobCode");return s(a,d)}else return s(a,e).catch(async d=>{if(d.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const h=await tb(a,e,n,n==="getOobCode");return s(a,h)}else return Promise.reject(d)})}/**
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
 */function nO(a,e){const n=uE(a,"auth");if(n.isInitialized()){const l=n.getImmediate(),c=n.getOptions();if(rl(c,e??{}))return l;Li(l,"already-initialized")}return n.initialize({options:e})}function iO(a,e){const n=(e==null?void 0:e.persistence)||[],s=(Array.isArray(n)?n:[n]).map(Xa);e!=null&&e.errorMap&&a._updateErrorMap(e.errorMap),a._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function aO(a,e,n){const s=Ys(a);ft(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const l=!1,c=UE(e),{host:d,port:h}=sO(e),p=h===null?"":`:${h}`,m={url:`${c}//${d}${p}/`},g=Object.freeze({host:d,port:h,protocol:c.replace(":",""),options:Object.freeze({disableWarnings:l})});if(!s._canInitEmulator){ft(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),ft(rl(m,s.config.emulator)&&rl(g,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=m,s.emulatorConfig=g,s.settings.appVerificationDisabledForTesting=!0,ld(d)?(X3(`${c}//${d}${p}`),Y3("Auth",!0)):rO()}function UE(a){const e=a.indexOf(":");return e<0?"":a.substr(0,e+1)}function sO(a){const e=UE(a),n=/(\/\/)?([^?#/]+)/.exec(a.substr(e.length));if(!n)return{host:"",port:null};const s=n[2].split("@").pop()||"",l=/^(\[[^\]]+\])(:|$)/.exec(s);if(l){const c=l[1];return{host:c,port:nb(s.substr(c.length+1))}}else{const[c,d]=s.split(":");return{host:c,port:nb(d)}}}function nb(a){if(!a)return null;const e=Number(a);return isNaN(e)?null:e}function rO(){function a(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",a):a())}/**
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
 */class Jg{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return ja("not implemented")}_getIdTokenResponse(e){return ja("not implemented")}_linkToIdToken(e,n){return ja("not implemented")}_getReauthenticationResolver(e){return ja("not implemented")}}async function oO(a,e){return Ja(a,"POST","/v1/accounts:signUp",e)}/**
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
 */async function lO(a,e){return Uc(a,"POST","/v1/accounts:signInWithPassword",Ws(a,e))}/**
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
 */async function cO(a,e){return Uc(a,"POST","/v1/accounts:signInWithEmailLink",Ws(a,e))}async function uO(a,e){return Uc(a,"POST","/v1/accounts:signInWithEmailLink",Ws(a,e))}/**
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
 */class Tc extends Jg{constructor(e,n,s,l=null){super("password",s),this._email=e,this._password=n,this._tenantId=l}static _fromEmailAndPassword(e,n){return new Tc(e,n,"password")}static _fromEmailAndCode(e,n,s=null){return new Tc(e,n,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Tg(e,n,"signInWithPassword",lO);case"emailLink":return cO(e,{email:this._email,oobCode:this._password});default:Li(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const s={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Tg(e,s,"signUpPassword",oO);case"emailLink":return uO(e,{idToken:n,email:this._email,oobCode:this._password});default:Li(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function Jo(a,e){return Uc(a,"POST","/v1/accounts:signInWithIdp",Ws(a,e))}/**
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
 */const fO="http://localhost";class Ur extends Jg{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Ur(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Li("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:l}=n,c=qg(n,["providerId","signInMethod"]);if(!s||!l)return null;const d=new Ur(s,l);return d.idToken=c.idToken||void 0,d.accessToken=c.accessToken||void 0,d.secret=c.secret,d.nonce=c.nonce,d.pendingToken=c.pendingToken||null,d}_getIdTokenResponse(e){const n=this.buildRequest();return Jo(e,n)}_linkToIdToken(e,n){const s=this.buildRequest();return s.idToken=n,Jo(e,s)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,Jo(e,n)}buildRequest(){const e={requestUri:fO,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Rc(n)}return e}}/**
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
 */function dO(a){switch(a){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function hO(a){const e=pc(mc(a)).link,n=e?pc(mc(e)).deep_link_id:null,s=pc(mc(a)).deep_link_id;return(s?pc(mc(s)).link:null)||s||n||e||a}class $g{constructor(e){var n,s,l,c,d,h;const p=pc(mc(e)),m=(n=p.apiKey)!==null&&n!==void 0?n:null,g=(s=p.oobCode)!==null&&s!==void 0?s:null,_=dO((l=p.mode)!==null&&l!==void 0?l:null);ft(m&&g&&_,"argument-error"),this.apiKey=m,this.operation=_,this.code=g,this.continueUrl=(c=p.continueUrl)!==null&&c!==void 0?c:null,this.languageCode=(d=p.lang)!==null&&d!==void 0?d:null,this.tenantId=(h=p.tenantId)!==null&&h!==void 0?h:null}static parseLink(e){const n=hO(e);try{return new $g(n)}catch{return null}}}/**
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
 */class dl{constructor(){this.providerId=dl.PROVIDER_ID}static credential(e,n){return Tc._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const s=$g.parseLink(n);return ft(s,"argument-error"),Tc._fromEmailAndCode(e,s.code,s.tenantId)}}dl.PROVIDER_ID="password";dl.EMAIL_PASSWORD_SIGN_IN_METHOD="password";dl.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class e_{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Lc extends e_{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class zs extends Lc{constructor(){super("facebook.com")}static credential(e){return Ur._fromParams({providerId:zs.PROVIDER_ID,signInMethod:zs.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return zs.credentialFromTaggedObject(e)}static credentialFromError(e){return zs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return zs.credential(e.oauthAccessToken)}catch{return null}}}zs.FACEBOOK_SIGN_IN_METHOD="facebook.com";zs.PROVIDER_ID="facebook.com";/**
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
 */class ka extends Lc{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Ur._fromParams({providerId:ka.PROVIDER_ID,signInMethod:ka.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return ka.credentialFromTaggedObject(e)}static credentialFromError(e){return ka.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:s}=e;if(!n&&!s)return null;try{return ka.credential(n,s)}catch{return null}}}ka.GOOGLE_SIGN_IN_METHOD="google.com";ka.PROVIDER_ID="google.com";/**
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
 */class Bs extends Lc{constructor(){super("github.com")}static credential(e){return Ur._fromParams({providerId:Bs.PROVIDER_ID,signInMethod:Bs.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Bs.credentialFromTaggedObject(e)}static credentialFromError(e){return Bs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Bs.credential(e.oauthAccessToken)}catch{return null}}}Bs.GITHUB_SIGN_IN_METHOD="github.com";Bs.PROVIDER_ID="github.com";/**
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
 */class Fs extends Lc{constructor(){super("twitter.com")}static credential(e,n){return Ur._fromParams({providerId:Fs.PROVIDER_ID,signInMethod:Fs.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Fs.credentialFromTaggedObject(e)}static credentialFromError(e){return Fs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:s}=e;if(!n||!s)return null;try{return Fs.credential(n,s)}catch{return null}}}Fs.TWITTER_SIGN_IN_METHOD="twitter.com";Fs.PROVIDER_ID="twitter.com";/**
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
 */async function pO(a,e){return Uc(a,"POST","/v1/accounts:signUp",Ws(a,e))}/**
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
 */class Lr{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,s,l=!1){const c=await Ki._fromIdTokenResponse(e,s,l),d=ib(s);return new Lr({user:c,providerId:d,_tokenResponse:s,operationType:n})}static async _forOperation(e,n,s){await e._updateTokensIfNecessary(s,!0);const l=ib(s);return new Lr({user:e,providerId:l,_tokenResponse:s,operationType:n})}}function ib(a){return a.providerId?a.providerId:"phoneNumber"in a?"phone":null}/**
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
 */class Qf extends qs{constructor(e,n,s,l){var c;super(n.code,n.message),this.operationType=s,this.user=l,Object.setPrototypeOf(this,Qf.prototype),this.customData={appName:e.name,tenantId:(c=e.tenantId)!==null&&c!==void 0?c:void 0,_serverResponse:n.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,n,s,l){return new Qf(e,n,s,l)}}function LE(a,e,n,s){return(e==="reauthenticate"?n._getReauthenticationResolver(a):n._getIdTokenResponse(a)).catch(c=>{throw c.code==="auth/multi-factor-auth-required"?Qf._fromErrorAndOperation(a,c,e,s):c})}async function mO(a,e,n=!1){const s=await ll(a,e._linkToIdToken(a.auth,await a.getIdToken()),n);return Lr._forOperation(a,"link",s)}/**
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
 */async function gO(a,e,n=!1){const{auth:s}=a;if(Ui(s.app))return Promise.reject(Ya(s));const l="reauthenticate";try{const c=await ll(a,LE(s,l,e,a),n);ft(c.idToken,s,"internal-error");const d=Kg(c.idToken);ft(d,s,"internal-error");const{sub:h}=d;return ft(a.uid===h,s,"user-mismatch"),Lr._forOperation(a,l,c)}catch(c){throw(c==null?void 0:c.code)==="auth/user-not-found"&&Li(s,"user-mismatch"),c}}/**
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
 */async function OE(a,e,n=!1){if(Ui(a.app))return Promise.reject(Ya(a));const s="signIn",l=await LE(a,s,e),c=await Lr._fromIdTokenResponse(a,s,l);return n||await a._updateCurrentUser(c.user),c}async function _O(a,e){return OE(Ys(a),e)}/**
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
 */async function IE(a){const e=Ys(a);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function vO(a,e,n){if(Ui(a.app))return Promise.reject(Ya(a));const s=Ys(a),d=await Tg(s,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",pO).catch(p=>{throw p.code==="auth/password-does-not-meet-requirements"&&IE(a),p}),h=await Lr._fromIdTokenResponse(s,"signIn",d);return await s._updateCurrentUser(h.user),h}function yO(a,e,n){return Ui(a.app)?Promise.reject(Ya(a)):_O(va(a),dl.credential(e,n)).catch(async s=>{throw s.code==="auth/password-does-not-meet-requirements"&&IE(a),s})}/**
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
 */async function xO(a,e){return Ja(a,"POST","/v1/accounts:update",e)}/**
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
 */async function SO(a,{displayName:e,photoURL:n}){if(e===void 0&&n===void 0)return;const s=va(a),c={idToken:await s.getIdToken(),displayName:e,photoUrl:n,returnSecureToken:!0},d=await ll(s,xO(s.auth,c));s.displayName=d.displayName||null,s.photoURL=d.photoUrl||null;const h=s.providerData.find(({providerId:p})=>p==="password");h&&(h.displayName=s.displayName,h.photoURL=s.photoURL),await s._updateTokensIfNecessary(d)}function bO(a,e,n,s){return va(a).onIdTokenChanged(e,n,s)}function EO(a,e,n){return va(a).beforeAuthStateChanged(e,n)}function MO(a,e,n,s){return va(a).onAuthStateChanged(e,n,s)}function TO(a){return va(a).signOut()}const Jf="__sak";/**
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
 */class PE{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Jf,"1"),this.storage.removeItem(Jf),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const AO=1e3,wO=10;class zE extends PE{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=CE(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const s=this.storage.getItem(n),l=this.localCache[n];s!==l&&e(n,l,s)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((d,h,p)=>{this.notifyListeners(d,p)});return}const s=e.key;n?this.detachListener():this.stopPolling();const l=()=>{const d=this.storage.getItem(s);!n&&this.localCache[s]===d||this.notifyListeners(s,d)},c=this.storage.getItem(s);VL()&&c!==e.newValue&&e.newValue!==e.oldValue?setTimeout(l,wO):l()}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const l of Array.from(s))l(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:s}),!0)})},AO)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}zE.type="LOCAL";const CO=zE;/**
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
 */class BE extends PE{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}BE.type="SESSION";const FE=BE;/**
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
 */function RO(a){return Promise.all(a.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class ud{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(l=>l.isListeningto(e));if(n)return n;const s=new ud(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:s,eventType:l,data:c}=n.data,d=this.handlersMap[l];if(!(d!=null&&d.size))return;n.ports[0].postMessage({status:"ack",eventId:s,eventType:l});const h=Array.from(d).map(async m=>m(n.origin,c)),p=await RO(h);n.ports[0].postMessage({status:"done",eventId:s,eventType:l,response:p})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}ud.receivers=[];/**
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
 */function t_(a="",e=10){let n="";for(let s=0;s<e;s++)n+=Math.floor(Math.random()*10);return a+n}/**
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
 */class NO{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,s=50){const l=typeof MessageChannel<"u"?new MessageChannel:null;if(!l)throw new Error("connection_unavailable");let c,d;return new Promise((h,p)=>{const m=t_("",20);l.port1.start();const g=setTimeout(()=>{p(new Error("unsupported_event"))},s);d={messageChannel:l,onMessage(_){const y=_;if(y.data.eventId===m)switch(y.data.status){case"ack":clearTimeout(g),c=setTimeout(()=>{p(new Error("timeout"))},3e3);break;case"done":clearTimeout(c),h(y.data.response);break;default:clearTimeout(g),clearTimeout(c),p(new Error("invalid_response"));break}}},this.handlers.add(d),l.port1.addEventListener("message",d.onMessage),this.target.postMessage({eventType:e,eventId:m,data:n},[l.port2])}).finally(()=>{d&&this.removeMessageHandler(d)})}}/**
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
 */function ga(){return window}function DO(a){ga().location.href=a}/**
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
 */function HE(){return typeof ga().WorkerGlobalScope<"u"&&typeof ga().importScripts=="function"}async function UO(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function LO(){var a;return((a=navigator==null?void 0:navigator.serviceWorker)===null||a===void 0?void 0:a.controller)||null}function OO(){return HE()?self:null}/**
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
 */const kE="firebaseLocalStorageDb",IO=1,$f="firebaseLocalStorage",VE="fbase_key";class Oc{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function fd(a,e){return a.transaction([$f],e?"readwrite":"readonly").objectStore($f)}function PO(){const a=indexedDB.deleteDatabase(kE);return new Oc(a).toPromise()}function Ag(){const a=indexedDB.open(kE,IO);return new Promise((e,n)=>{a.addEventListener("error",()=>{n(a.error)}),a.addEventListener("upgradeneeded",()=>{const s=a.result;try{s.createObjectStore($f,{keyPath:VE})}catch(l){n(l)}}),a.addEventListener("success",async()=>{const s=a.result;s.objectStoreNames.contains($f)?e(s):(s.close(),await PO(),e(await Ag()))})})}async function ab(a,e,n){const s=fd(a,!0).put({[VE]:e,value:n});return new Oc(s).toPromise()}async function zO(a,e){const n=fd(a,!1).get(e),s=await new Oc(n).toPromise();return s===void 0?null:s.value}function sb(a,e){const n=fd(a,!0).delete(e);return new Oc(n).toPromise()}const BO=800,FO=3;class GE{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Ag(),this.db)}async _withRetries(e){let n=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(n++>FO)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return HE()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=ud._getInstance(OO()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await UO(),!this.activeServiceWorker)return;this.sender=new NO(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((n=s[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||LO()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Ag();return await ab(e,Jf,"1"),await sb(e,Jf),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(s=>ab(s,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(s=>zO(s,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>sb(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(l=>{const c=fd(l,!1).getAll();return new Oc(c).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],s=new Set;if(e.length!==0)for(const{fbase_key:l,value:c}of e)s.add(l),JSON.stringify(this.localCache[l])!==JSON.stringify(c)&&(this.notifyListeners(l,c),n.push(l));for(const l of Object.keys(this.localCache))this.localCache[l]&&!s.has(l)&&(this.notifyListeners(l,null),n.push(l));return n}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const l of Array.from(s))l(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),BO)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}GE.type="LOCAL";const HO=GE;new Dc(3e4,6e4);/**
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
 */function jE(a,e){return e?Xa(e):(ft(a._popupRedirectResolver,a,"argument-error"),a._popupRedirectResolver)}/**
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
 */class n_ extends Jg{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Jo(e,this._buildIdpRequest())}_linkToIdToken(e,n){return Jo(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return Jo(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function kO(a){return OE(a.auth,new n_(a),a.bypassAuthState)}function VO(a){const{auth:e,user:n}=a;return ft(n,e,"internal-error"),gO(n,new n_(a),a.bypassAuthState)}async function GO(a){const{auth:e,user:n}=a;return ft(n,e,"internal-error"),mO(n,new n_(a),a.bypassAuthState)}/**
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
 */class XE{constructor(e,n,s,l,c=!1){this.auth=e,this.resolver=s,this.user=l,this.bypassAuthState=c,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:s,postBody:l,tenantId:c,error:d,type:h}=e;if(d){this.reject(d);return}const p={auth:this.auth,requestUri:n,sessionId:s,tenantId:c||void 0,postBody:l||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(h)(p))}catch(m){this.reject(m)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return kO;case"linkViaPopup":case"linkViaRedirect":return GO;case"reauthViaPopup":case"reauthViaRedirect":return VO;default:Li(this.auth,"internal-error")}}resolve(e){Qa(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Qa(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const jO=new Dc(2e3,1e4);async function XO(a,e,n){if(Ui(a.app))return Promise.reject($i(a,"operation-not-supported-in-this-environment"));const s=Ys(a);bL(a,e,e_);const l=jE(s,n);return new Cr(s,"signInViaPopup",e,l).executeNotNull()}class Cr extends XE{constructor(e,n,s,l,c){super(e,n,l,c),this.provider=s,this.authWindow=null,this.pollId=null,Cr.currentPopupAction&&Cr.currentPopupAction.cancel(),Cr.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return ft(e,this.auth,"internal-error"),e}async onExecution(){Qa(this.filter.length===1,"Popup operations only handle one event");const e=t_();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject($i(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject($i(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Cr.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,s;if(!((s=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject($i(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,jO.get())};e()}}Cr.currentPopupAction=null;/**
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
 */const qO="pendingRedirect",kf=new Map;class WO extends XE{constructor(e,n,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,s),this.eventId=null}async execute(){let e=kf.get(this.auth._key());if(!e){try{const s=await YO(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(n){e=()=>Promise.reject(n)}kf.set(this.auth._key(),e)}return this.bypassAuthState||kf.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function YO(a,e){const n=QO(e),s=KO(a);if(!await s._isAvailable())return!1;const l=await s._get(n)==="true";return await s._remove(n),l}function ZO(a,e){kf.set(a._key(),e)}function KO(a){return Xa(a._redirectPersistence)}function QO(a){return Hf(qO,a.config.apiKey,a.name)}async function JO(a,e,n=!1){if(Ui(a.app))return Promise.reject(Ya(a));const s=Ys(a),l=jE(s,e),d=await new WO(s,l,n).execute();return d&&!n&&(delete d.user._redirectEventId,await s._persistUserIfCurrent(d.user),await s._setRedirectUser(null,e)),d}/**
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
 */const $O=600*1e3;class eI{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(n=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!tI(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var s;if(e.error&&!qE(e)){const l=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";n.onError($i(this.auth,l))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const s=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=$O&&this.cachedEventUids.clear(),this.cachedEventUids.has(rb(e))}saveEventToCache(e){this.cachedEventUids.add(rb(e)),this.lastProcessedEventTime=Date.now()}}function rb(a){return[a.type,a.eventId,a.sessionId,a.tenantId].filter(e=>e).join("-")}function qE({type:a,error:e}){return a==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function tI(a){switch(a.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return qE(a);default:return!1}}/**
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
 */async function nI(a,e={}){return Ja(a,"GET","/v1/projects",e)}/**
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
 */const iI=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,aI=/^https?/;async function sI(a){if(a.config.emulator)return;const{authorizedDomains:e}=await nI(a);for(const n of e)try{if(rI(n))return}catch{}Li(a,"unauthorized-domain")}function rI(a){const e=Eg(),{protocol:n,hostname:s}=new URL(e);if(a.startsWith("chrome-extension://")){const d=new URL(a);return d.hostname===""&&s===""?n==="chrome-extension:"&&a.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&d.hostname===s}if(!aI.test(n))return!1;if(iI.test(a))return s===a;const l=a.replace(/\./g,"\\.");return new RegExp("^(.+\\."+l+"|"+l+")$","i").test(s)}/**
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
 */const oI=new Dc(3e4,6e4);function ob(){const a=ga().___jsl;if(a!=null&&a.H){for(const e of Object.keys(a.H))if(a.H[e].r=a.H[e].r||[],a.H[e].L=a.H[e].L||[],a.H[e].r=[...a.H[e].L],a.CP)for(let n=0;n<a.CP.length;n++)a.CP[n]=null}}function lI(a){return new Promise((e,n)=>{var s,l,c;function d(){ob(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{ob(),n($i(a,"network-request-failed"))},timeout:oI.get()})}if(!((l=(s=ga().gapi)===null||s===void 0?void 0:s.iframes)===null||l===void 0)&&l.Iframe)e(gapi.iframes.getContext());else if(!((c=ga().gapi)===null||c===void 0)&&c.load)d();else{const h=QL("iframefcb");return ga()[h]=()=>{gapi.load?d():n($i(a,"network-request-failed"))},NE(`${KL()}?onload=${h}`).catch(p=>n(p))}}).catch(e=>{throw Vf=null,e})}let Vf=null;function cI(a){return Vf=Vf||lI(a),Vf}/**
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
 */const uI=new Dc(5e3,15e3),fI="__/auth/iframe",dI="emulator/auth/iframe",hI={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},pI=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function mI(a){const e=a.config;ft(e.authDomain,a,"auth-domain-config-required");const n=e.emulator?Zg(e,dI):`https://${a.config.authDomain}/${fI}`,s={apiKey:e.apiKey,appName:a.name,v:Nc},l=pI.get(a.config.apiHost);l&&(s.eid=l);const c=a._getFrameworks();return c.length&&(s.fw=c.join(",")),`${n}?${Rc(s).slice(1)}`}async function gI(a){const e=await cI(a),n=ga().gapi;return ft(n,a,"internal-error"),e.open({where:document.body,url:mI(a),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:hI,dontclear:!0},s=>new Promise(async(l,c)=>{await s.restyle({setHideOnLeave:!1});const d=$i(a,"network-request-failed"),h=ga().setTimeout(()=>{c(d)},uI.get());function p(){ga().clearTimeout(h),l(s)}s.ping(p).then(p,()=>{c(d)})}))}/**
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
 */const _I={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},vI=500,yI=600,xI="_blank",SI="http://localhost";class lb{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function bI(a,e,n,s=vI,l=yI){const c=Math.max((window.screen.availHeight-l)/2,0).toString(),d=Math.max((window.screen.availWidth-s)/2,0).toString();let h="";const p=Object.assign(Object.assign({},_I),{width:s.toString(),height:l.toString(),top:c,left:d}),m=Yn().toLowerCase();n&&(h=EE(m)?xI:n),SE(m)&&(e=e||SI,p.scrollbars="yes");const g=Object.entries(p).reduce((y,[b,A])=>`${y}${b}=${A},`,"");if(kL(m)&&h!=="_self")return EI(e||"",h),new lb(null);const _=window.open(e||"",h,g);ft(_,a,"popup-blocked");try{_.focus()}catch{}return new lb(_)}function EI(a,e){const n=document.createElement("a");n.href=a,n.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(s)}/**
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
 */const MI="__/auth/handler",TI="emulator/auth/handler",AI=encodeURIComponent("fac");async function cb(a,e,n,s,l,c){ft(a.config.authDomain,a,"auth-domain-config-required"),ft(a.config.apiKey,a,"invalid-api-key");const d={apiKey:a.config.apiKey,appName:a.name,authType:n,redirectUrl:s,v:Nc,eventId:l};if(e instanceof e_){e.setDefaultLanguage(a.languageCode),d.providerId=e.providerId||"",sU(e.getCustomParameters())||(d.customParameters=JSON.stringify(e.getCustomParameters()));for(const[g,_]of Object.entries({}))d[g]=_}if(e instanceof Lc){const g=e.getScopes().filter(_=>_!=="");g.length>0&&(d.scopes=g.join(","))}a.tenantId&&(d.tid=a.tenantId);const h=d;for(const g of Object.keys(h))h[g]===void 0&&delete h[g];const p=await a._getAppCheckToken(),m=p?`#${AI}=${encodeURIComponent(p)}`:"";return`${wI(a)}?${Rc(h).slice(1)}${m}`}function wI({config:a}){return a.emulator?Zg(a,TI):`https://${a.authDomain}/${MI}`}/**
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
 */const Cm="webStorageSupport";class CI{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=FE,this._completeRedirectFn=JO,this._overrideRedirectResult=ZO}async _openPopup(e,n,s,l){var c;Qa((c=this.eventManagers[e._key()])===null||c===void 0?void 0:c.manager,"_initialize() not called before _openPopup()");const d=await cb(e,n,s,Eg(),l);return bI(e,d,t_())}async _openRedirect(e,n,s,l){await this._originValidation(e);const c=await cb(e,n,s,Eg(),l);return DO(c),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:l,promise:c}=this.eventManagers[n];return l?Promise.resolve(l):(Qa(c,"If manager is not set, promise should be"),c)}const s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch(()=>{delete this.eventManagers[n]}),s}async initAndGetManager(e){const n=await gI(e),s=new eI(e);return n.register("authEvent",l=>(ft(l==null?void 0:l.authEvent,e,"invalid-auth-event"),{status:s.onEvent(l.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=n,s}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Cm,{type:Cm},l=>{var c;const d=(c=l==null?void 0:l[0])===null||c===void 0?void 0:c[Cm];d!==void 0&&n(!!d),Li(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=sI(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return CE()||bE()||Qg()}}const RI=CI;var ub="@firebase/auth",fb="1.10.8";/**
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
 */class NI{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){ft(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function DI(a){switch(a){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function UI(a){Ec(new ol("auth",(e,{options:n})=>{const s=e.getProvider("app").getImmediate(),l=e.getProvider("heartbeat"),c=e.getProvider("app-check-internal"),{apiKey:d,authDomain:h}=s.options;ft(d&&!d.includes(":"),"invalid-api-key",{appName:s.name});const p={apiKey:d,authDomain:h,clientPlatform:a,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:RE(a)},m=new WL(s,l,c,p);return iO(m,n),m},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,s)=>{e.getProvider("auth-internal").initialize()})),Ec(new ol("auth-internal",e=>{const n=Ys(e.getProvider("auth").getImmediate());return(s=>new NI(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Zo(ub,fb,DI(a)),Zo(ub,fb,"esm2017")}/**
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
 */const LI=300,OI=rE("authIdTokenMaxAge")||LI;let db=null;const II=a=>async e=>{const n=e&&await e.getIdTokenResult(),s=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(s&&s>OI)return;const l=n==null?void 0:n.token;db!==l&&(db=l,await fetch(a,{method:l?"POST":"DELETE",headers:l?{Authorization:`Bearer ${l}`}:{}}))};function PI(a=oL()){const e=uE(a,"auth");if(e.isInitialized())return e.getImmediate();const n=nO(a,{popupRedirectResolver:RI,persistence:[HO,CO,FE]}),s=rE("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const c=new URL(s,location.origin);if(location.origin===c.origin){const d=II(c.toString());EO(n,d,()=>d(n.currentUser)),bO(n,h=>d(h))}}const l=G3("auth");return l&&aO(n,`http://${l}`),n}function zI(){var a,e;return(e=(a=document.getElementsByTagName("head"))===null||a===void 0?void 0:a[0])!==null&&e!==void 0?e:document}YL({loadJS(a){return new Promise((e,n)=>{const s=document.createElement("script");s.setAttribute("src",a),s.onload=e,s.onerror=l=>{const c=$i("internal-error");c.customData=l,n(c)},s.type="text/javascript",s.charset="UTF-8",zI().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});UI("Browser");let Uf=null;function BI(a){if(!a)return null;if(Uf)return Uf;if(typeof window<"u"&&window.location.hostname==="127.0.0.1"){const n=new URL(window.location.href);return n.hostname="localhost",window.location.replace(n.toString()),null}const e=jS().length>0?jS()[0]:fE(a);return Uf=PI(e),Uf}function FI(a,e){return a?MO(a,e):()=>{}}async function HI(a,e,n){return yO(a,e,n)}async function kI(a,e,n,s){const l=await vO(a,n,s);return e&&await SO(l.user,{displayName:e}),l.user}async function VI(a){const e=new ka;return e.setCustomParameters({prompt:"select_account"}),XO(a,e)}async function GI(a){a&&await TO(a)}function hb(a){const e=(a==null?void 0:a.code)||"";return{"auth/invalid-credential":"Incorrect email or password.","auth/user-not-found":"No account found with that email.","auth/wrong-password":"Incorrect password.","auth/email-already-in-use":"An account with that email already exists.","auth/weak-password":"Password should be at least 6 characters.","auth/invalid-email":"Please enter a valid email address.","auth/popup-closed-by-user":"Google sign-in popup was closed before completing.","auth/unauthorized-domain":"This hostname is not authorized in Firebase Auth. Open localhost:8000 or your authorized domain."}[e]||(a==null?void 0:a.message)||"Authentication failed."}function jI(a,e){const n=new Set;for(const c of(a==null?void 0:a.documents)||[])c.last_studied_at&&n.add(c.last_studied_at.slice(0,10)),c.uploaded_at&&n.add(c.uploaded_at.slice(0,10));for(const c of(a==null?void 0:a.quiz_history)||[])c.created_at&&n.add(c.created_at.slice(0,10));for(const c of e||[])c.created_at&&n.add(c.created_at.slice(0,10));if(n.size===0)return 0;let s=0;const l=new Date;for(let c=0;c<60;c++){const d=l.toISOString().slice(0,10);if(n.has(d))s+=1,l.setUTCDate(l.getUTCDate()-1);else if(c===0)l.setUTCDate(l.getUTCDate()-1);else break}return s}function XI(){var zi,es,zr,Zs;const[a,e]=Ce.useState("map"),[n,s]=Ce.useState(""),[l,c]=Ce.useState(null),[d,h]=Ce.useState(!1),[p,m]=Ce.useState(!1),[g,_]=Ce.useState(null),[y,b]=Ce.useState(null),[A,C]=Ce.useState(!1),[S,x]=Ce.useState({nodes:[],clusters:[],edges:[]}),[I,O]=Ce.useState(!1),[U,Z]=Ce.useState(""),[G,z]=Ce.useState(null),[q,D]=Ce.useState(null),[N,H]=Ce.useState(!1),[ce,re]=Ce.useState([]),[ye,de]=Ce.useState(!1),[Q,j]=Ce.useState(""),[k,ue]=Ce.useState(""),[he,He]=Ce.useState(5),[$e,at]=Ce.useState(!1),[R,W]=Ce.useState(!1),me=Ce.useRef(null),[fe,De]=Ce.useState([]),[Le,Ve]=Ce.useState(null),[we,Ue]=Ce.useState(null),[xt,K]=Ce.useState(!1),[Kt,rt]=Ce.useState(""),[tt,Pe]=Ce.useState(0),[pt,Ke]=Ce.useState({}),[L,w]=Ce.useState({}),[ae,ve]=Ce.useState(!1),[be,ge]=Ce.useState(!1),[Ze,ze]=Ce.useState(null),[Re,mt]=Ce.useState({summary:{},documents:[],quiz_history:[],clusters:[]}),[Te,Se]=Ce.useState(!1),[ke,Xe]=Ce.useState(""),[Me,ct]=Ce.useState(null),[st,Ct]=Ce.useState(null),F=Ce.useRef(null),Ne=Ce.useCallback((Ae,M="dark")=>{c({message:Ae,tone:M,id:Date.now()})},[]);Ce.useEffect(()=>{if(!l)return;const Ae=setTimeout(()=>c(null),2200);return()=>clearTimeout(Ae)},[l]);const le=Ce.useCallback(async()=>!d||!(g!=null&&g.currentUser)?null:g.currentUser.getIdToken(),[d,g]),xe=Ce.useCallback(()=>{x({nodes:[],clusters:[],edges:[]}),z(null),D(null),re([]),De([]),Ve(null),Ue(null),ze(null),mt({summary:{},documents:[],quiz_history:[],clusters:[]})},[]);Ce.useEffect(()=>{let Ae=()=>{};return(async()=>{try{const M=await fetch("/api/auth/config"),B=M.ok?await M.json():{enabled:!1},$=!!(B.enabled&&B.firebase);if(h($),!$){m(!0);return}const ie=BI(B.firebase);_(ie),Ae=FI(ie,X=>{b(X),m(!0),X?C(!1):(xe(),C(!0))})}catch{m(!0)}})(),()=>Ae()},[xe]);const Oe=Ce.useCallback(async()=>{var ie,X,Ee;if(!p||d&&!y)return;O(!0),de(!0),Se(!0),Z(""),j(""),Xe("");const[Ae,M,B,$]=await Promise.allSettled([ha("/api/map",{},le),ha("/api/notes",{},le),ha("/api/dashboard",{},le),ha("/api/quiz/clusters",{},le)]);if(Ae.status==="fulfilled"?x(Ae.value):Z(((ie=Ae.reason)==null?void 0:ie.message)||"Failed to load map."),O(!1),M.status==="fulfilled"){const Ie=[...M.value.notes||[]].reverse();re(Ie)}else j(((X=M.reason)==null?void 0:X.message)||"Failed to load chat notes.");de(!1),B.status==="fulfilled"?mt(B.value):Xe(((Ee=B.reason)==null?void 0:Ee.message)||"Failed to load library."),Se(!1),$.status==="fulfilled"&&De($.value.clusters||[])},[p,d,y,le]);Ce.useEffect(()=>{Oe()},[Oe]);const Fe=Ce.useMemo(()=>{const Ae=new Map;for(const M of Re.quiz_history||[]){const B=Number(M.cluster_id),$=Ae.get(B)||[];$.push(Number(M.percentage)||0),Ae.set(B,$)}return[...fe].map(M=>{const B=Ae.get(Number(M.id))||[],$=B.length>0?B.reduce((ie,X)=>ie+X,0)/B.length:0;return{...M,masteryPct:$}}).sort((M,B)=>M.masteryPct!==B.masteryPct?M.masteryPct-B.masteryPct:(M.review_count||0)-(B.review_count||0))},[fe,Re.quiz_history]),ot=Ce.useCallback(async Ae=>{if(d&&!y){C(!0);return}Ve(Ae),K(!0),rt(""),Ue(null),Pe(0),Ke({}),w({}),ze(null);try{const M=await ha("/api/quiz/generate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({cluster_id:Ae,num_questions:5})},le);Ue(M)}catch(M){rt(M.message||"Failed to generate quiz.")}finally{K(!1)}},[d,y,le]);Ce.useEffect(()=>{a==="quiz"&&Fe.length>0&&Le===null&&!xt&&ot(Fe[0].id)},[a,Fe,Le,xt,ot]);const Xt=Ce.useCallback(async Ae=>{z(Ae),D(null),H(!0);try{const M=await ha(`/api/chunks/${encodeURIComponent(Ae.chunk_id)}`,{},le);D(M)}catch{}finally{H(!1)}},[le]),nn=Ce.useCallback(()=>{me.current&&(clearInterval(me.current),me.current=null),W(!1),re(Ae=>Ae.map(M=>M.isStreaming?{...M,isStreaming:!1}:M))},[]),Et=Ce.useCallback(async Ae=>{const M=(Ae||"").trim();if(!M||$e)return;if(d&&!y){C(!0),Ne("Sign in to ask StudyBuddy","error");return}nn(),ue(""),at(!0);const B=`pending-${Date.now()}`;re($=>[...$,{id:B,question:M,answer:"",displayedAnswer:"",citations:[],isPending:!0,isStreaming:!1}]);try{const $=await ha("/api/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:M,top_k:he})},le),ie=$.answer||"",X=ie.split(/(\s+)/),Ee=$.note_id||B;at(!1),W(!0);let Ie=0;re(Ye=>Ye.map(qe=>qe.id===B?{id:Ee,question:$.question,answer:ie,displayedAnswer:"",citations:$.citations||[],isPending:!1,isStreaming:!0}:qe)),me.current=setInterval(()=>{if(Ie+=2,Ie>=X.length)clearInterval(me.current),me.current=null,W(!1),re(Ye=>Ye.map(qe=>qe.id===Ee?{...qe,displayedAnswer:ie,isStreaming:!1}:qe)),Oe();else{const Ye=X.slice(0,Ie).join("");re(qe=>qe.map(nt=>nt.id===Ee?{...nt,displayedAnswer:Ye}:nt))}},38)}catch($){at(!1),re(ie=>ie.filter(X=>X.id!==B)),ue(M),Ne($.message||"Failed to send message","error")}},[$e,d,y,nn,he,le,Ne,Oe]),qt=async(Ae,M)=>{if(!(!we||ae)){Ke(B=>({...B,[Ae]:M})),ve(!0);try{const B=await ha("/api/quiz/check",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({quiz_id:we.quiz_id,question_id:Ae,answer:M})},le);w($=>({...$,[Ae]:B}))}catch(B){Ne(B.message||"Failed to check answer","error")}finally{ve(!1)}}},ln=async()=>{if(!(!we||be)){ge(!0);try{const Ae=await ha("/api/quiz/submit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({quiz_id:we.quiz_id,answers:pt})},le);ze(Ae),Ne(`Saved quiz score: ${Ae.score}/${Ae.total}`),await Oe()}catch(Ae){Ne(Ae.message||"Failed to save score","error")}finally{ge(!1)}}},pn=Ce.useCallback(async Ae=>{if(!(!Ae||Ae.length===0)){if(d&&!y){C(!0),Ne("Sign in to upload study notes","error");return}e("library");for(const M of Ae)try{await O3(M,le,(B,$)=>{ct({filename:M.name,stage:B,progress:$})}),Ne(`Indexed ${M.name}`)}catch(B){Ne(B.message||`Failed to upload ${M.name}`,"error")}ct(null),await Oe()}},[d,y,le,Ne,Oe]),Pr=async Ae=>{try{await ha(`/api/documents/${encodeURIComponent(Ae)}`,{method:"DELETE"},le),Ne("Document removed"),await Oe()}catch(M){Ne(M.message||"Failed to remove document","error")}},Oi=Ce.useMemo(()=>{const Ae=new Map;for(const $ of S.nodes||[]){const ie=Ae.get($.doc_id)||new Set;ie.add(Number($.cluster_id)),Ae.set($.doc_id,ie)}const M=new Map;for(const $ of Fe)$.review_count>0&&M.set(Number($.id),$.masteryPct);const B=new Map;for(const[$,ie]of Ae.entries()){const X=[...ie].map(Ee=>M.get(Ee)).filter(Ee=>typeof Ee=="number");X.length>0&&B.set($,X.reduce((Ee,Ie)=>Ee+Ie,0)/X.length)}return B},[S.nodes,Fe]),$a=Ce.useMemo(()=>jI(Re,ce),[Re,ce]),ya=(Ae,M)=>{e("ask");const B=(M||"").slice(0,180).replace(/\s+/g," ").trim();Et(`Explain this concept from ${Ae.source_file}: "${B}"`)},ta=Ae=>{e("quiz"),Ae!=null&&ot(Number(Ae))},Ii=Ae=>{Ae&&(Ct(Ae.doc_id||null),e("library"))},_i=Ae=>{if(!Ae)return;const M=(S.nodes||[]).find(B=>B.chunk_id===Ae.chunk_id);e("map"),M&&Xt(M)},Pi={map:E.jsx(w3,{mapData:S,loading:I,error:U,onRetry:Oe,searchQuery:n,selectedNode:G,selectedDetail:q,detailLoading:N,onSelectNode:Xt,onCloseInspector:()=>{z(null),D(null)},onAskAbout:ya,onQuizMe:ta,onOpenUpload:()=>{var Ae;return(Ae=F.current)==null?void 0:Ae.click()}}),ask:E.jsx(NA,{messages:ce,loading:ye,error:Q,onRetry:Oe,hasDocuments:(Re.documents||[]).length>0,inputValue:k,onInputChange:ue,topK:he,onTopKChange:He,isSending:$e,isStreaming:R,onSend:Et,onStopStreaming:nn,onOpenUpload:()=>{var Ae;return(Ae=F.current)==null?void 0:Ae.click()},onOpenSource:Ii,onShowOnMap:_i,onQuizCluster:ta,onCopySuccess:Ae=>Ne(Ae)}),quiz:E.jsx("div",{className:"min-h-full p-5 min-[820px]:p-7 max-w-[1040px] mx-auto",children:fe.length===0&&!Te?E.jsx("div",{className:"h-[65vh] flex items-center justify-center",children:E.jsx($o,{icon:E.jsx(ed,{className:"w-5 h-5"}),title:"No topic clusters to quiz yet",description:"Upload your notes first so StudyBuddy can group topics and generate 5-question practice checks.",ctaLabel:"Upload notes",onCta:()=>{var Ae;return(Ae=F.current)==null?void 0:Ae.click()}})}):E.jsxs("div",{className:"grid grid-cols-1 min-[820px]:grid-cols-[320px_1fr] gap-5 items-start",children:[E.jsx(DA,{clusters:Fe,selectedClusterId:Le,onSelectCluster:Ae=>ot(Ae.id)}),E.jsx(R3,{quiz:we,loading:xt,error:Kt,onRetry:()=>Le!==null&&ot(Le),currentIndex:tt,answersMap:pt,feedbackMap:L,checking:ae,submitting:be,completedAttempt:Ze,onSelectAnswer:qt,onNextQuestion:()=>Pe(Ae=>Ae+1),onFinishQuiz:ln,onStartNewQuiz:()=>Le!==null&&ot(Le)})]})}),library:E.jsx("div",{className:"min-h-full p-5 min-[820px]:p-7 max-w-[1040px] mx-auto space-y-5",children:ke?E.jsx("div",{className:"h-[60vh] flex items-center justify-center",children:E.jsx($o,{icon:E.jsx(mb,{className:"w-5 h-5"}),title:"Could not load library",description:ke,ctaLabel:"Retry",onCta:Oe})}):Te?E.jsxs("div",{className:"space-y-5",children:[E.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[E.jsx(mi,{className:"h-28"}),E.jsx(mi,{className:"h-28"}),E.jsx(mi,{className:"h-28"})]}),E.jsxs("div",{className:"grid grid-cols-1 min-[820px]:grid-cols-2 gap-5",children:[E.jsx(mi,{className:"h-72"}),E.jsx(mi,{className:"h-72"})]})]}):E.jsxs(E.Fragment,{children:[E.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[E.jsx(xm,{label:"Files",value:((zi=Re.documents)==null?void 0:zi.length)??0,hint:`${((es=Re.summary)==null?void 0:es.total_chunks)??0} indexed chunks`,staggerMs:60}),E.jsx(xm,{label:"Average quiz score",value:((zr=Re.summary)==null?void 0:zr.average_quiz_score)!=null?`${Re.summary.average_quiz_score}%`:"—",hint:`${((Zs=Re.summary)==null?void 0:Zs.total_quizzes)??0} quizzes completed`,staggerMs:120}),E.jsx(xm,{label:"Study streak",value:`${$a} ${$a===1?"day":"days"}`,hint:"Active notes & quiz days",staggerMs:180})]}),E.jsxs("div",{className:"grid grid-cols-1 min-[820px]:grid-cols-[1.15fr_1fr] gap-5 items-start",children:[E.jsxs("div",{style:{"--stagger":"120ms"},className:"anim-rise bg-[#fffdf8] border border-[#e4ddcf] rounded-[22px] p-5 shadow-warm space-y-4",children:[E.jsxs("div",{className:"flex items-center justify-between",children:[E.jsx("h2",{className:"font-heading text-[18px] font-semibold text-[#201d18]",children:"Your notes"}),E.jsxs("span",{className:"text-[12px] text-[#8d8577]",children:[(Re.documents||[]).length," files"]})]}),E.jsx(U3,{onFilesSelected:pn,activeUpload:Me}),(Re.documents||[]).length===0?E.jsx("p",{className:"text-[13px] text-[#8d8577] text-center py-3",children:"Upload your first PDF, Markdown, or text file above to get started."}):E.jsx("div",{className:"space-y-2.5",children:(Re.documents||[]).map(Ae=>E.jsx(OA,{doc:Ae,scorePct:Oi.get(Ae.id),isHighlighted:st===Ae.id,onDelete:Pr},Ae.id))})]}),E.jsx(N3,{history:Re.quiz_history||[]})]})]})})};return E.jsxs(E.Fragment,{children:[E.jsx("input",{ref:F,type:"file",accept:".pdf,.md,.txt",multiple:!0,className:"hidden",onChange:Ae=>{var M;(M=Ae.target.files)!=null&&M.length&&(pn(Array.from(Ae.target.files)),Ae.target.value="")}}),E.jsx(SA,{activeTab:a,onSelectTab:e,searchQuery:n,onSearchChange:Ae=>{s(Ae),Ae.trim()&&a!=="map"&&e("map")},onOpenUpload:()=>{var Ae;return(Ae=F.current)==null?void 0:Ae.click()},user:y,onOpenAuth:()=>C(!0),children:E.jsx(L3,{activeTab:a,views:Pi})}),E.jsx(bA,{isOpen:A,user:y,authEnabled:d,onClose:()=>C(!1),onGoogleSignIn:async()=>{try{await VI(g)}catch(Ae){throw new Error(hb(Ae))}},onEmailAuth:async({mode:Ae,name:M,email:B,password:$})=>{try{Ae==="register"?await kI(g,M,B,$):await HI(g,B,$)}catch(ie){throw new Error(hb(ie))}},onSignOut:async()=>{await GI(g),Ne("Signed out")}}),E.jsx(D3,{message:l==null?void 0:l.message,tone:l==null?void 0:l.tone})]})}BT.createRoot(document.getElementById("root")).render(E.jsx(Cg.StrictMode,{children:E.jsx(XI,{})}));
