"use strict";(()=>{var V_=Object.create;var oI=Object.defineProperty;var G_=Object.getOwnPropertyDescriptor;var W_=Object.getOwnPropertyNames;var q_=Object.getPrototypeOf,X_=Object.prototype.hasOwnProperty;var nr=(o,e)=>()=>(e||o((e={exports:{}}).exports,e),e.exports);var Y_=(o,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of W_(e))!X_.call(o,r)&&r!==t&&oI(o,r,{get:()=>e[r],enumerable:!(n=G_(e,r))||n.enumerable});return o};var At=(o,e,t)=>(t=o!=null?V_(q_(o)):{},Y_(e||!o||!o.__esModule?oI(t,"default",{value:o,enumerable:!0}):t,o));var hI=nr(Ye=>{"use strict";var Bs=Symbol.for("react.element"),K_=Symbol.for("react.portal"),Z_=Symbol.for("react.fragment"),$_=Symbol.for("react.strict_mode"),j_=Symbol.for("react.profiler"),Q_=Symbol.for("react.provider"),J_=Symbol.for("react.context"),eM=Symbol.for("react.forward_ref"),tM=Symbol.for("react.suspense"),oM=Symbol.for("react.memo"),nM=Symbol.for("react.lazy"),nI=Symbol.iterator;function rM(o){return o===null||typeof o!="object"?null:(o=nI&&o[nI]||o["@@iterator"],typeof o=="function"?o:null)}var iI={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},sI=Object.assign,lI={};function xi(o,e,t){this.props=o,this.context=e,this.refs=lI,this.updater=t||iI}xi.prototype.isReactComponent={};xi.prototype.setState=function(o,e){if(typeof o!="object"&&typeof o!="function"&&o!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,o,e,"setState")};xi.prototype.forceUpdate=function(o){this.updater.enqueueForceUpdate(this,o,"forceUpdate")};function cI(){}cI.prototype=xi.prototype;function ud(o,e,t){this.props=o,this.context=e,this.refs=lI,this.updater=t||iI}var dd=ud.prototype=new cI;dd.constructor=ud;sI(dd,xi.prototype);dd.isPureReactComponent=!0;var rI=Array.isArray,fI=Object.prototype.hasOwnProperty,pd={current:null},uI={key:!0,ref:!0,__self:!0,__source:!0};function dI(o,e,t){var n,r={},a=null,i=null;if(e!=null)for(n in e.ref!==void 0&&(i=e.ref),e.key!==void 0&&(a=""+e.key),e)fI.call(e,n)&&!uI.hasOwnProperty(n)&&(r[n]=e[n]);var s=arguments.length-2;if(s===1)r.children=t;else if(1<s){for(var l=Array(s),c=0;c<s;c++)l[c]=arguments[c+2];r.children=l}if(o&&o.defaultProps)for(n in s=o.defaultProps,s)r[n]===void 0&&(r[n]=s[n]);return{$$typeof:Bs,type:o,key:a,ref:i,props:r,_owner:pd.current}}function aM(o,e){return{$$typeof:Bs,type:o.type,key:e,ref:o.ref,props:o.props,_owner:o._owner}}function hd(o){return typeof o=="object"&&o!==null&&o.$$typeof===Bs}function iM(o){var e={"=":"=0",":":"=2"};return"$"+o.replace(/[=:]/g,function(t){return e[t]})}var aI=/\/+/g;function fd(o,e){return typeof o=="object"&&o!==null&&o.key!=null?iM(""+o.key):e.toString(36)}function hc(o,e,t,n,r){var a=typeof o;(a==="undefined"||a==="boolean")&&(o=null);var i=!1;if(o===null)i=!0;else switch(a){case"string":case"number":i=!0;break;case"object":switch(o.$$typeof){case Bs:case K_:i=!0}}if(i)return i=o,r=r(i),o=n===""?"."+fd(i,0):n,rI(r)?(t="",o!=null&&(t=o.replace(aI,"$&/")+"/"),hc(r,e,t,"",function(c){return c})):r!=null&&(hd(r)&&(r=aM(r,t+(!r.key||i&&i.key===r.key?"":(""+r.key).replace(aI,"$&/")+"/")+o)),e.push(r)),1;if(i=0,n=n===""?".":n+":",rI(o))for(var s=0;s<o.length;s++){a=o[s];var l=n+fd(a,s);i+=hc(a,e,t,l,r)}else if(l=rM(o),typeof l=="function")for(o=l.call(o),s=0;!(a=o.next()).done;)a=a.value,l=n+fd(a,s++),i+=hc(a,e,t,l,r);else if(a==="object")throw e=String(o),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(o).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return i}function pc(o,e,t){if(o==null)return o;var n=[],r=0;return hc(o,n,"","",function(a){return e.call(t,a,r++)}),n}function sM(o){if(o._status===-1){var e=o._result;e=e(),e.then(function(t){(o._status===0||o._status===-1)&&(o._status=1,o._result=t)},function(t){(o._status===0||o._status===-1)&&(o._status=2,o._result=t)}),o._status===-1&&(o._status=0,o._result=e)}if(o._status===1)return o._result.default;throw o._result}var _o={current:null},mc={transition:null},lM={ReactCurrentDispatcher:_o,ReactCurrentBatchConfig:mc,ReactCurrentOwner:pd};function pI(){throw Error("act(...) is not supported in production builds of React.")}Ye.Children={map:pc,forEach:function(o,e,t){pc(o,function(){e.apply(this,arguments)},t)},count:function(o){var e=0;return pc(o,function(){e++}),e},toArray:function(o){return pc(o,function(e){return e})||[]},only:function(o){if(!hd(o))throw Error("React.Children.only expected to receive a single React element child.");return o}};Ye.Component=xi;Ye.Fragment=Z_;Ye.Profiler=j_;Ye.PureComponent=ud;Ye.StrictMode=$_;Ye.Suspense=tM;Ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=lM;Ye.act=pI;Ye.cloneElement=function(o,e,t){if(o==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+o+".");var n=sI({},o.props),r=o.key,a=o.ref,i=o._owner;if(e!=null){if(e.ref!==void 0&&(a=e.ref,i=pd.current),e.key!==void 0&&(r=""+e.key),o.type&&o.type.defaultProps)var s=o.type.defaultProps;for(l in e)fI.call(e,l)&&!uI.hasOwnProperty(l)&&(n[l]=e[l]===void 0&&s!==void 0?s[l]:e[l])}var l=arguments.length-2;if(l===1)n.children=t;else if(1<l){s=Array(l);for(var c=0;c<l;c++)s[c]=arguments[c+2];n.children=s}return{$$typeof:Bs,type:o.type,key:r,ref:a,props:n,_owner:i}};Ye.createContext=function(o){return o={$$typeof:J_,_currentValue:o,_currentValue2:o,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},o.Provider={$$typeof:Q_,_context:o},o.Consumer=o};Ye.createElement=dI;Ye.createFactory=function(o){var e=dI.bind(null,o);return e.type=o,e};Ye.createRef=function(){return{current:null}};Ye.forwardRef=function(o){return{$$typeof:eM,render:o}};Ye.isValidElement=hd;Ye.lazy=function(o){return{$$typeof:nM,_payload:{_status:-1,_result:o},_init:sM}};Ye.memo=function(o,e){return{$$typeof:oM,type:o,compare:e===void 0?null:e}};Ye.startTransition=function(o){var e=mc.transition;mc.transition={};try{o()}finally{mc.transition=e}};Ye.unstable_act=pI;Ye.useCallback=function(o,e){return _o.current.useCallback(o,e)};Ye.useContext=function(o){return _o.current.useContext(o)};Ye.useDebugValue=function(){};Ye.useDeferredValue=function(o){return _o.current.useDeferredValue(o)};Ye.useEffect=function(o,e){return _o.current.useEffect(o,e)};Ye.useId=function(){return _o.current.useId()};Ye.useImperativeHandle=function(o,e,t){return _o.current.useImperativeHandle(o,e,t)};Ye.useInsertionEffect=function(o,e){return _o.current.useInsertionEffect(o,e)};Ye.useLayoutEffect=function(o,e){return _o.current.useLayoutEffect(o,e)};Ye.useMemo=function(o,e){return _o.current.useMemo(o,e)};Ye.useReducer=function(o,e,t){return _o.current.useReducer(o,e,t)};Ye.useRef=function(o){return _o.current.useRef(o)};Ye.useState=function(o){return _o.current.useState(o)};Ye.useSyncExternalStore=function(o,e,t){return _o.current.useSyncExternalStore(o,e,t)};Ye.useTransition=function(){return _o.current.useTransition()};Ye.version="18.3.1"});var Nn=nr((FP,mI)=>{"use strict";mI.exports=hI()});var bI=nr(ht=>{"use strict";function Id(o,e){var t=o.length;o.push(e);e:for(;0<t;){var n=t-1>>>1,r=o[n];if(0<xc(r,e))o[n]=e,o[t]=r,t=n;else break e}}function xn(o){return o.length===0?null:o[0]}function Ic(o){if(o.length===0)return null;var e=o[0],t=o.pop();if(t!==e){o[0]=t;e:for(var n=0,r=o.length,a=r>>>1;n<a;){var i=2*(n+1)-1,s=o[i],l=i+1,c=o[l];if(0>xc(s,t))l<r&&0>xc(c,s)?(o[n]=c,o[l]=t,n=l):(o[n]=s,o[i]=t,n=i);else if(l<r&&0>xc(c,t))o[n]=c,o[l]=t,n=l;else break e}}return e}function xc(o,e){var t=o.sortIndex-e.sortIndex;return t!==0?t:o.id-e.id}typeof performance=="object"&&typeof performance.now=="function"?(xI=performance,ht.unstable_now=function(){return xI.now()}):(md=Date,gI=md.now(),ht.unstable_now=function(){return md.now()-gI});var xI,md,gI,On=[],Or=[],cM=1,rn=null,fo=3,yc=!1,Ea=!1,Os=!1,vI=typeof setTimeout=="function"?setTimeout:null,SI=typeof clearTimeout=="function"?clearTimeout:null,II=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function yd(o){for(var e=xn(Or);e!==null;){if(e.callback===null)Ic(Or);else if(e.startTime<=o)Ic(Or),e.sortIndex=e.expirationTime,Id(On,e);else break;e=xn(Or)}}function vd(o){if(Os=!1,yd(o),!Ea)if(xn(On)!==null)Ea=!0,_d(Sd);else{var e=xn(Or);e!==null&&Md(vd,e.startTime-o)}}function Sd(o,e){Ea=!1,Os&&(Os=!1,SI(Us),Us=-1),yc=!0;var t=fo;try{for(yd(e),rn=xn(On);rn!==null&&(!(rn.expirationTime>e)||o&&!wI());){var n=rn.callback;if(typeof n=="function"){rn.callback=null,fo=rn.priorityLevel;var r=n(rn.expirationTime<=e);e=ht.unstable_now(),typeof r=="function"?rn.callback=r:rn===xn(On)&&Ic(On),yd(e)}else Ic(On);rn=xn(On)}if(rn!==null)var a=!0;else{var i=xn(Or);i!==null&&Md(vd,i.startTime-e),a=!1}return a}finally{rn=null,fo=t,yc=!1}}var vc=!1,gc=null,Us=-1,_I=5,MI=-1;function wI(){return!(ht.unstable_now()-MI<_I)}function xd(){if(gc!==null){var o=ht.unstable_now();MI=o;var e=!0;try{e=gc(!0,o)}finally{e?Ns():(vc=!1,gc=null)}}else vc=!1}var Ns;typeof II=="function"?Ns=function(){II(xd)}:typeof MessageChannel<"u"?(gd=new MessageChannel,yI=gd.port2,gd.port1.onmessage=xd,Ns=function(){yI.postMessage(null)}):Ns=function(){vI(xd,0)};var gd,yI;function _d(o){gc=o,vc||(vc=!0,Ns())}function Md(o,e){Us=vI(function(){o(ht.unstable_now())},e)}ht.unstable_IdlePriority=5;ht.unstable_ImmediatePriority=1;ht.unstable_LowPriority=4;ht.unstable_NormalPriority=3;ht.unstable_Profiling=null;ht.unstable_UserBlockingPriority=2;ht.unstable_cancelCallback=function(o){o.callback=null};ht.unstable_continueExecution=function(){Ea||yc||(Ea=!0,_d(Sd))};ht.unstable_forceFrameRate=function(o){0>o||125<o?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):_I=0<o?Math.floor(1e3/o):5};ht.unstable_getCurrentPriorityLevel=function(){return fo};ht.unstable_getFirstCallbackNode=function(){return xn(On)};ht.unstable_next=function(o){switch(fo){case 1:case 2:case 3:var e=3;break;default:e=fo}var t=fo;fo=e;try{return o()}finally{fo=t}};ht.unstable_pauseExecution=function(){};ht.unstable_requestPaint=function(){};ht.unstable_runWithPriority=function(o,e){switch(o){case 1:case 2:case 3:case 4:case 5:break;default:o=3}var t=fo;fo=o;try{return e()}finally{fo=t}};ht.unstable_scheduleCallback=function(o,e,t){var n=ht.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?n+t:n):t=n,o){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=t+r,o={id:cM++,callback:e,priorityLevel:o,startTime:t,expirationTime:r,sortIndex:-1},t>n?(o.sortIndex=t,Id(Or,o),xn(On)===null&&o===xn(Or)&&(Os?(SI(Us),Us=-1):Os=!0,Md(vd,t-n))):(o.sortIndex=r,Id(On,o),Ea||yc||(Ea=!0,_d(Sd))),o};ht.unstable_shouldYield=wI;ht.unstable_wrapCallback=function(o){var e=fo;return function(){var t=fo;fo=e;try{return o.apply(this,arguments)}finally{fo=t}}}});var EI=nr((PP,CI)=>{"use strict";CI.exports=bI()});var Rv=nr($o=>{"use strict";var fM=Nn(),Ko=EI();function te(o){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+o,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+o+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var k0=new Set,sl={};function za(o,e){Ni(o,e),Ni(o+"Capture",e)}function Ni(o,e){for(sl[o]=e,o=0;o<e.length;o++)k0.add(e[o])}var cr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xd=Object.prototype.hasOwnProperty,uM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,TI={},AI={};function dM(o){return Xd.call(AI,o)?!0:Xd.call(TI,o)?!1:uM.test(o)?AI[o]=!0:(TI[o]=!0,!1)}function pM(o,e,t,n){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return n?!1:t!==null?!t.acceptsBooleans:(o=o.toLowerCase().slice(0,5),o!=="data-"&&o!=="aria-");default:return!1}}function hM(o,e,t,n){if(e===null||typeof e>"u"||pM(o,e,t,n))return!0;if(n)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function bo(o,e,t,n,r,a,i){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=n,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=o,this.type=e,this.sanitizeURL=a,this.removeEmptyString=i}var to={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(o){to[o]=new bo(o,0,!1,o,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(o){var e=o[0];to[e]=new bo(e,1,!1,o[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(o){to[o]=new bo(o,2,!1,o.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(o){to[o]=new bo(o,2,!1,o,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(o){to[o]=new bo(o,3,!1,o.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(o){to[o]=new bo(o,3,!0,o,null,!1,!1)});["capture","download"].forEach(function(o){to[o]=new bo(o,4,!1,o,null,!1,!1)});["cols","rows","size","span"].forEach(function(o){to[o]=new bo(o,6,!1,o,null,!1,!1)});["rowSpan","start"].forEach(function(o){to[o]=new bo(o,5,!1,o.toLowerCase(),null,!1,!1)});var Op=/[\-:]([a-z])/g;function Up(o){return o[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(o){var e=o.replace(Op,Up);to[e]=new bo(e,1,!1,o,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(o){var e=o.replace(Op,Up);to[e]=new bo(e,1,!1,o,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(o){var e=o.replace(Op,Up);to[e]=new bo(e,1,!1,o,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(o){to[o]=new bo(o,1,!1,o.toLowerCase(),null,!1,!1)});to.xlinkHref=new bo("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(o){to[o]=new bo(o,1,!1,o.toLowerCase(),null,!0,!0)});function zp(o,e,t,n){var r=to.hasOwnProperty(e)?to[e]:null;(r!==null?r.type!==0:n||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(hM(e,t,r,n)&&(t=null),n||r===null?dM(e)&&(t===null?o.removeAttribute(e):o.setAttribute(e,""+t)):r.mustUseProperty?o[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,n=r.attributeNamespace,t===null?o.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,n?o.setAttributeNS(n,e,t):o.setAttribute(e,t))))}var pr=fM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Sc=Symbol.for("react.element"),yi=Symbol.for("react.portal"),vi=Symbol.for("react.fragment"),Hp=Symbol.for("react.strict_mode"),Yd=Symbol.for("react.profiler"),L0=Symbol.for("react.provider"),B0=Symbol.for("react.context"),Vp=Symbol.for("react.forward_ref"),Kd=Symbol.for("react.suspense"),Zd=Symbol.for("react.suspense_list"),Gp=Symbol.for("react.memo"),zr=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var N0=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var FI=Symbol.iterator;function zs(o){return o===null||typeof o!="object"?null:(o=FI&&o[FI]||o["@@iterator"],typeof o=="function"?o:null)}var Et=Object.assign,wd;function Ks(o){if(wd===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);wd=e&&e[1]||""}return`
`+wd+o}var bd=!1;function Cd(o,e){if(!o||bd)return"";bd=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var n=c}Reflect.construct(o,[],e)}else{try{e.call()}catch(c){n=c}o.call(e.prototype)}else{try{throw Error()}catch(c){n=c}o()}}catch(c){if(c&&n&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),a=n.stack.split(`
`),i=r.length-1,s=a.length-1;1<=i&&0<=s&&r[i]!==a[s];)s--;for(;1<=i&&0<=s;i--,s--)if(r[i]!==a[s]){if(i!==1||s!==1)do if(i--,s--,0>s||r[i]!==a[s]){var l=`
`+r[i].replace(" at new "," at ");return o.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",o.displayName)),l}while(1<=i&&0<=s);break}}}finally{bd=!1,Error.prepareStackTrace=t}return(o=o?o.displayName||o.name:"")?Ks(o):""}function mM(o){switch(o.tag){case 5:return Ks(o.type);case 16:return Ks("Lazy");case 13:return Ks("Suspense");case 19:return Ks("SuspenseList");case 0:case 2:case 15:return o=Cd(o.type,!1),o;case 11:return o=Cd(o.type.render,!1),o;case 1:return o=Cd(o.type,!0),o;default:return""}}function $d(o){if(o==null)return null;if(typeof o=="function")return o.displayName||o.name||null;if(typeof o=="string")return o;switch(o){case vi:return"Fragment";case yi:return"Portal";case Yd:return"Profiler";case Hp:return"StrictMode";case Kd:return"Suspense";case Zd:return"SuspenseList"}if(typeof o=="object")switch(o.$$typeof){case B0:return(o.displayName||"Context")+".Consumer";case L0:return(o._context.displayName||"Context")+".Provider";case Vp:var e=o.render;return o=o.displayName,o||(o=e.displayName||e.name||"",o=o!==""?"ForwardRef("+o+")":"ForwardRef"),o;case Gp:return e=o.displayName||null,e!==null?e:$d(o.type)||"Memo";case zr:e=o._payload,o=o._init;try{return $d(o(e))}catch{}}return null}function xM(o){var e=o.type;switch(o.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return o=e.render,o=o.displayName||o.name||"",e.displayName||(o!==""?"ForwardRef("+o+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return $d(e);case 8:return e===Hp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function ea(o){switch(typeof o){case"boolean":case"number":case"string":case"undefined":return o;case"object":return o;default:return""}}function O0(o){var e=o.type;return(o=o.nodeName)&&o.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function gM(o){var e=O0(o)?"checked":"value",t=Object.getOwnPropertyDescriptor(o.constructor.prototype,e),n=""+o[e];if(!o.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,a=t.set;return Object.defineProperty(o,e,{configurable:!0,get:function(){return r.call(this)},set:function(i){n=""+i,a.call(this,i)}}),Object.defineProperty(o,e,{enumerable:t.enumerable}),{getValue:function(){return n},setValue:function(i){n=""+i},stopTracking:function(){o._valueTracker=null,delete o[e]}}}}function _c(o){o._valueTracker||(o._valueTracker=gM(o))}function U0(o){if(!o)return!1;var e=o._valueTracker;if(!e)return!0;var t=e.getValue(),n="";return o&&(n=O0(o)?o.checked?"true":"false":o.value),o=n,o!==t?(e.setValue(o),!0):!1}function $c(o){if(o=o||(typeof document<"u"?document:void 0),typeof o>"u")return null;try{return o.activeElement||o.body}catch{return o.body}}function jd(o,e){var t=e.checked;return Et({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??o._wrapperState.initialChecked})}function RI(o,e){var t=e.defaultValue==null?"":e.defaultValue,n=e.checked!=null?e.checked:e.defaultChecked;t=ea(e.value!=null?e.value:t),o._wrapperState={initialChecked:n,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function z0(o,e){e=e.checked,e!=null&&zp(o,"checked",e,!1)}function Qd(o,e){z0(o,e);var t=ea(e.value),n=e.type;if(t!=null)n==="number"?(t===0&&o.value===""||o.value!=t)&&(o.value=""+t):o.value!==""+t&&(o.value=""+t);else if(n==="submit"||n==="reset"){o.removeAttribute("value");return}e.hasOwnProperty("value")?Jd(o,e.type,t):e.hasOwnProperty("defaultValue")&&Jd(o,e.type,ea(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(o.defaultChecked=!!e.defaultChecked)}function PI(o,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var n=e.type;if(!(n!=="submit"&&n!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+o._wrapperState.initialValue,t||e===o.value||(o.value=e),o.defaultValue=e}t=o.name,t!==""&&(o.name=""),o.defaultChecked=!!o._wrapperState.initialChecked,t!==""&&(o.name=t)}function Jd(o,e,t){(e!=="number"||$c(o.ownerDocument)!==o)&&(t==null?o.defaultValue=""+o._wrapperState.initialValue:o.defaultValue!==""+t&&(o.defaultValue=""+t))}var Zs=Array.isArray;function Ri(o,e,t,n){if(o=o.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<o.length;t++)r=e.hasOwnProperty("$"+o[t].value),o[t].selected!==r&&(o[t].selected=r),r&&n&&(o[t].defaultSelected=!0)}else{for(t=""+ea(t),e=null,r=0;r<o.length;r++){if(o[r].value===t){o[r].selected=!0,n&&(o[r].defaultSelected=!0);return}e!==null||o[r].disabled||(e=o[r])}e!==null&&(e.selected=!0)}}function ep(o,e){if(e.dangerouslySetInnerHTML!=null)throw Error(te(91));return Et({},e,{value:void 0,defaultValue:void 0,children:""+o._wrapperState.initialValue})}function DI(o,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(te(92));if(Zs(t)){if(1<t.length)throw Error(te(93));t=t[0]}e=t}e==null&&(e=""),t=e}o._wrapperState={initialValue:ea(t)}}function H0(o,e){var t=ea(e.value),n=ea(e.defaultValue);t!=null&&(t=""+t,t!==o.value&&(o.value=t),e.defaultValue==null&&o.defaultValue!==t&&(o.defaultValue=t)),n!=null&&(o.defaultValue=""+n)}function kI(o){var e=o.textContent;e===o._wrapperState.initialValue&&e!==""&&e!==null&&(o.value=e)}function V0(o){switch(o){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function tp(o,e){return o==null||o==="http://www.w3.org/1999/xhtml"?V0(e):o==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":o}var Mc,G0=function(o){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,n,r){MSApp.execUnsafeLocalFunction(function(){return o(e,t,n,r)})}:o}(function(o,e){if(o.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in o)o.innerHTML=e;else{for(Mc=Mc||document.createElement("div"),Mc.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Mc.firstChild;o.firstChild;)o.removeChild(o.firstChild);for(;e.firstChild;)o.appendChild(e.firstChild)}});function ll(o,e){if(e){var t=o.firstChild;if(t&&t===o.lastChild&&t.nodeType===3){t.nodeValue=e;return}}o.textContent=e}var Qs={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},IM=["Webkit","ms","Moz","O"];Object.keys(Qs).forEach(function(o){IM.forEach(function(e){e=e+o.charAt(0).toUpperCase()+o.substring(1),Qs[e]=Qs[o]})});function W0(o,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Qs.hasOwnProperty(o)&&Qs[o]?(""+e).trim():e+"px"}function q0(o,e){o=o.style;for(var t in e)if(e.hasOwnProperty(t)){var n=t.indexOf("--")===0,r=W0(t,e[t],n);t==="float"&&(t="cssFloat"),n?o.setProperty(t,r):o[t]=r}}var yM=Et({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function op(o,e){if(e){if(yM[o]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(te(137,o));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(te(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(te(61))}if(e.style!=null&&typeof e.style!="object")throw Error(te(62))}}function np(o,e){if(o.indexOf("-")===-1)return typeof e.is=="string";switch(o){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var rp=null;function Wp(o){return o=o.target||o.srcElement||window,o.correspondingUseElement&&(o=o.correspondingUseElement),o.nodeType===3?o.parentNode:o}var ap=null,Pi=null,Di=null;function LI(o){if(o=Cl(o)){if(typeof ap!="function")throw Error(te(280));var e=o.stateNode;e&&(e=bf(e),ap(o.stateNode,o.type,e))}}function X0(o){Pi?Di?Di.push(o):Di=[o]:Pi=o}function Y0(){if(Pi){var o=Pi,e=Di;if(Di=Pi=null,LI(o),e)for(o=0;o<e.length;o++)LI(e[o])}}function K0(o,e){return o(e)}function Z0(){}var Ed=!1;function $0(o,e,t){if(Ed)return o(e,t);Ed=!0;try{return K0(o,e,t)}finally{Ed=!1,(Pi!==null||Di!==null)&&(Z0(),Y0())}}function cl(o,e){var t=o.stateNode;if(t===null)return null;var n=bf(t);if(n===null)return null;t=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(o=o.type,n=!(o==="button"||o==="input"||o==="select"||o==="textarea")),o=!n;break e;default:o=!1}if(o)return null;if(t&&typeof t!="function")throw Error(te(231,e,typeof t));return t}var ip=!1;if(cr)try{gi={},Object.defineProperty(gi,"passive",{get:function(){ip=!0}}),window.addEventListener("test",gi,gi),window.removeEventListener("test",gi,gi)}catch{ip=!1}var gi;function vM(o,e,t,n,r,a,i,s,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(f){this.onError(f)}}var Js=!1,jc=null,Qc=!1,sp=null,SM={onError:function(o){Js=!0,jc=o}};function _M(o,e,t,n,r,a,i,s,l){Js=!1,jc=null,vM.apply(SM,arguments)}function MM(o,e,t,n,r,a,i,s,l){if(_M.apply(this,arguments),Js){if(Js){var c=jc;Js=!1,jc=null}else throw Error(te(198));Qc||(Qc=!0,sp=c)}}function Ha(o){var e=o,t=o;if(o.alternate)for(;e.return;)e=e.return;else{o=e;do e=o,e.flags&4098&&(t=e.return),o=e.return;while(o)}return e.tag===3?t:null}function j0(o){if(o.tag===13){var e=o.memoizedState;if(e===null&&(o=o.alternate,o!==null&&(e=o.memoizedState)),e!==null)return e.dehydrated}return null}function BI(o){if(Ha(o)!==o)throw Error(te(188))}function wM(o){var e=o.alternate;if(!e){if(e=Ha(o),e===null)throw Error(te(188));return e!==o?null:o}for(var t=o,n=e;;){var r=t.return;if(r===null)break;var a=r.alternate;if(a===null){if(n=r.return,n!==null){t=n;continue}break}if(r.child===a.child){for(a=r.child;a;){if(a===t)return BI(r),o;if(a===n)return BI(r),e;a=a.sibling}throw Error(te(188))}if(t.return!==n.return)t=r,n=a;else{for(var i=!1,s=r.child;s;){if(s===t){i=!0,t=r,n=a;break}if(s===n){i=!0,n=r,t=a;break}s=s.sibling}if(!i){for(s=a.child;s;){if(s===t){i=!0,t=a,n=r;break}if(s===n){i=!0,n=a,t=r;break}s=s.sibling}if(!i)throw Error(te(189))}}if(t.alternate!==n)throw Error(te(190))}if(t.tag!==3)throw Error(te(188));return t.stateNode.current===t?o:e}function Q0(o){return o=wM(o),o!==null?J0(o):null}function J0(o){if(o.tag===5||o.tag===6)return o;for(o=o.child;o!==null;){var e=J0(o);if(e!==null)return e;o=o.sibling}return null}var ey=Ko.unstable_scheduleCallback,NI=Ko.unstable_cancelCallback,bM=Ko.unstable_shouldYield,CM=Ko.unstable_requestPaint,kt=Ko.unstable_now,EM=Ko.unstable_getCurrentPriorityLevel,qp=Ko.unstable_ImmediatePriority,ty=Ko.unstable_UserBlockingPriority,Jc=Ko.unstable_NormalPriority,TM=Ko.unstable_LowPriority,oy=Ko.unstable_IdlePriority,Sf=null,Vn=null;function AM(o){if(Vn&&typeof Vn.onCommitFiberRoot=="function")try{Vn.onCommitFiberRoot(Sf,o,void 0,(o.current.flags&128)===128)}catch{}}var Sn=Math.clz32?Math.clz32:PM,FM=Math.log,RM=Math.LN2;function PM(o){return o>>>=0,o===0?32:31-(FM(o)/RM|0)|0}var wc=64,bc=4194304;function $s(o){switch(o&-o){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return o&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return o&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return o}}function ef(o,e){var t=o.pendingLanes;if(t===0)return 0;var n=0,r=o.suspendedLanes,a=o.pingedLanes,i=t&268435455;if(i!==0){var s=i&~r;s!==0?n=$s(s):(a&=i,a!==0&&(n=$s(a)))}else i=t&~r,i!==0?n=$s(i):a!==0&&(n=$s(a));if(n===0)return 0;if(e!==0&&e!==n&&!(e&r)&&(r=n&-n,a=e&-e,r>=a||r===16&&(a&4194240)!==0))return e;if(n&4&&(n|=t&16),e=o.entangledLanes,e!==0)for(o=o.entanglements,e&=n;0<e;)t=31-Sn(e),r=1<<t,n|=o[t],e&=~r;return n}function DM(o,e){switch(o){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function kM(o,e){for(var t=o.suspendedLanes,n=o.pingedLanes,r=o.expirationTimes,a=o.pendingLanes;0<a;){var i=31-Sn(a),s=1<<i,l=r[i];l===-1?(!(s&t)||s&n)&&(r[i]=DM(s,e)):l<=e&&(o.expiredLanes|=s),a&=~s}}function lp(o){return o=o.pendingLanes&-1073741825,o!==0?o:o&1073741824?1073741824:0}function ny(){var o=wc;return wc<<=1,!(wc&4194240)&&(wc=64),o}function Td(o){for(var e=[],t=0;31>t;t++)e.push(o);return e}function wl(o,e,t){o.pendingLanes|=e,e!==536870912&&(o.suspendedLanes=0,o.pingedLanes=0),o=o.eventTimes,e=31-Sn(e),o[e]=t}function LM(o,e){var t=o.pendingLanes&~e;o.pendingLanes=e,o.suspendedLanes=0,o.pingedLanes=0,o.expiredLanes&=e,o.mutableReadLanes&=e,o.entangledLanes&=e,e=o.entanglements;var n=o.eventTimes;for(o=o.expirationTimes;0<t;){var r=31-Sn(t),a=1<<r;e[r]=0,n[r]=-1,o[r]=-1,t&=~a}}function Xp(o,e){var t=o.entangledLanes|=e;for(o=o.entanglements;t;){var n=31-Sn(t),r=1<<n;r&e|o[n]&e&&(o[n]|=e),t&=~r}}var st=0;function ry(o){return o&=-o,1<o?4<o?o&268435455?16:536870912:4:1}var ay,Yp,iy,sy,ly,cp=!1,Cc=[],Xr=null,Yr=null,Kr=null,fl=new Map,ul=new Map,Vr=[],BM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function OI(o,e){switch(o){case"focusin":case"focusout":Xr=null;break;case"dragenter":case"dragleave":Yr=null;break;case"mouseover":case"mouseout":Kr=null;break;case"pointerover":case"pointerout":fl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ul.delete(e.pointerId)}}function Hs(o,e,t,n,r,a){return o===null||o.nativeEvent!==a?(o={blockedOn:e,domEventName:t,eventSystemFlags:n,nativeEvent:a,targetContainers:[r]},e!==null&&(e=Cl(e),e!==null&&Yp(e)),o):(o.eventSystemFlags|=n,e=o.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),o)}function NM(o,e,t,n,r){switch(e){case"focusin":return Xr=Hs(Xr,o,e,t,n,r),!0;case"dragenter":return Yr=Hs(Yr,o,e,t,n,r),!0;case"mouseover":return Kr=Hs(Kr,o,e,t,n,r),!0;case"pointerover":var a=r.pointerId;return fl.set(a,Hs(fl.get(a)||null,o,e,t,n,r)),!0;case"gotpointercapture":return a=r.pointerId,ul.set(a,Hs(ul.get(a)||null,o,e,t,n,r)),!0}return!1}function cy(o){var e=Fa(o.target);if(e!==null){var t=Ha(e);if(t!==null){if(e=t.tag,e===13){if(e=j0(t),e!==null){o.blockedOn=e,ly(o.priority,function(){iy(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){o.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}o.blockedOn=null}function zc(o){if(o.blockedOn!==null)return!1;for(var e=o.targetContainers;0<e.length;){var t=fp(o.domEventName,o.eventSystemFlags,e[0],o.nativeEvent);if(t===null){t=o.nativeEvent;var n=new t.constructor(t.type,t);rp=n,t.target.dispatchEvent(n),rp=null}else return e=Cl(t),e!==null&&Yp(e),o.blockedOn=t,!1;e.shift()}return!0}function UI(o,e,t){zc(o)&&t.delete(e)}function OM(){cp=!1,Xr!==null&&zc(Xr)&&(Xr=null),Yr!==null&&zc(Yr)&&(Yr=null),Kr!==null&&zc(Kr)&&(Kr=null),fl.forEach(UI),ul.forEach(UI)}function Vs(o,e){o.blockedOn===e&&(o.blockedOn=null,cp||(cp=!0,Ko.unstable_scheduleCallback(Ko.unstable_NormalPriority,OM)))}function dl(o){function e(r){return Vs(r,o)}if(0<Cc.length){Vs(Cc[0],o);for(var t=1;t<Cc.length;t++){var n=Cc[t];n.blockedOn===o&&(n.blockedOn=null)}}for(Xr!==null&&Vs(Xr,o),Yr!==null&&Vs(Yr,o),Kr!==null&&Vs(Kr,o),fl.forEach(e),ul.forEach(e),t=0;t<Vr.length;t++)n=Vr[t],n.blockedOn===o&&(n.blockedOn=null);for(;0<Vr.length&&(t=Vr[0],t.blockedOn===null);)cy(t),t.blockedOn===null&&Vr.shift()}var ki=pr.ReactCurrentBatchConfig,tf=!0;function UM(o,e,t,n){var r=st,a=ki.transition;ki.transition=null;try{st=1,Kp(o,e,t,n)}finally{st=r,ki.transition=a}}function zM(o,e,t,n){var r=st,a=ki.transition;ki.transition=null;try{st=4,Kp(o,e,t,n)}finally{st=r,ki.transition=a}}function Kp(o,e,t,n){if(tf){var r=fp(o,e,t,n);if(r===null)Ld(o,e,n,of,t),OI(o,n);else if(NM(r,o,e,t,n))n.stopPropagation();else if(OI(o,n),e&4&&-1<BM.indexOf(o)){for(;r!==null;){var a=Cl(r);if(a!==null&&ay(a),a=fp(o,e,t,n),a===null&&Ld(o,e,n,of,t),a===r)break;r=a}r!==null&&n.stopPropagation()}else Ld(o,e,n,null,t)}}var of=null;function fp(o,e,t,n){if(of=null,o=Wp(n),o=Fa(o),o!==null)if(e=Ha(o),e===null)o=null;else if(t=e.tag,t===13){if(o=j0(e),o!==null)return o;o=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;o=null}else e!==o&&(o=null);return of=o,null}function fy(o){switch(o){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(EM()){case qp:return 1;case ty:return 4;case Jc:case TM:return 16;case oy:return 536870912;default:return 16}default:return 16}}var Wr=null,Zp=null,Hc=null;function uy(){if(Hc)return Hc;var o,e=Zp,t=e.length,n,r="value"in Wr?Wr.value:Wr.textContent,a=r.length;for(o=0;o<t&&e[o]===r[o];o++);var i=t-o;for(n=1;n<=i&&e[t-n]===r[a-n];n++);return Hc=r.slice(o,1<n?1-n:void 0)}function Vc(o){var e=o.keyCode;return"charCode"in o?(o=o.charCode,o===0&&e===13&&(o=13)):o=e,o===10&&(o=13),32<=o||o===13?o:0}function Ec(){return!0}function zI(){return!1}function Zo(o){function e(t,n,r,a,i){this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=a,this.target=i,this.currentTarget=null;for(var s in o)o.hasOwnProperty(s)&&(t=o[s],this[s]=t?t(a):a[s]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Ec:zI,this.isPropagationStopped=zI,this}return Et(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ec)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ec)},persist:function(){},isPersistent:Ec}),e}var Wi={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(o){return o.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$p=Zo(Wi),bl=Et({},Wi,{view:0,detail:0}),HM=Zo(bl),Ad,Fd,Gs,_f=Et({},bl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:jp,button:0,buttons:0,relatedTarget:function(o){return o.relatedTarget===void 0?o.fromElement===o.srcElement?o.toElement:o.fromElement:o.relatedTarget},movementX:function(o){return"movementX"in o?o.movementX:(o!==Gs&&(Gs&&o.type==="mousemove"?(Ad=o.screenX-Gs.screenX,Fd=o.screenY-Gs.screenY):Fd=Ad=0,Gs=o),Ad)},movementY:function(o){return"movementY"in o?o.movementY:Fd}}),HI=Zo(_f),VM=Et({},_f,{dataTransfer:0}),GM=Zo(VM),WM=Et({},bl,{relatedTarget:0}),Rd=Zo(WM),qM=Et({},Wi,{animationName:0,elapsedTime:0,pseudoElement:0}),XM=Zo(qM),YM=Et({},Wi,{clipboardData:function(o){return"clipboardData"in o?o.clipboardData:window.clipboardData}}),KM=Zo(YM),ZM=Et({},Wi,{data:0}),VI=Zo(ZM),$M={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},QM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function JM(o){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(o):(o=QM[o])?!!e[o]:!1}function jp(){return JM}var ew=Et({},bl,{key:function(o){if(o.key){var e=$M[o.key]||o.key;if(e!=="Unidentified")return e}return o.type==="keypress"?(o=Vc(o),o===13?"Enter":String.fromCharCode(o)):o.type==="keydown"||o.type==="keyup"?jM[o.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:jp,charCode:function(o){return o.type==="keypress"?Vc(o):0},keyCode:function(o){return o.type==="keydown"||o.type==="keyup"?o.keyCode:0},which:function(o){return o.type==="keypress"?Vc(o):o.type==="keydown"||o.type==="keyup"?o.keyCode:0}}),tw=Zo(ew),ow=Et({},_f,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),GI=Zo(ow),nw=Et({},bl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:jp}),rw=Zo(nw),aw=Et({},Wi,{propertyName:0,elapsedTime:0,pseudoElement:0}),iw=Zo(aw),sw=Et({},_f,{deltaX:function(o){return"deltaX"in o?o.deltaX:"wheelDeltaX"in o?-o.wheelDeltaX:0},deltaY:function(o){return"deltaY"in o?o.deltaY:"wheelDeltaY"in o?-o.wheelDeltaY:"wheelDelta"in o?-o.wheelDelta:0},deltaZ:0,deltaMode:0}),lw=Zo(sw),cw=[9,13,27,32],Qp=cr&&"CompositionEvent"in window,el=null;cr&&"documentMode"in document&&(el=document.documentMode);var fw=cr&&"TextEvent"in window&&!el,dy=cr&&(!Qp||el&&8<el&&11>=el),WI=" ",qI=!1;function py(o,e){switch(o){case"keyup":return cw.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function hy(o){return o=o.detail,typeof o=="object"&&"data"in o?o.data:null}var Si=!1;function uw(o,e){switch(o){case"compositionend":return hy(e);case"keypress":return e.which!==32?null:(qI=!0,WI);case"textInput":return o=e.data,o===WI&&qI?null:o;default:return null}}function dw(o,e){if(Si)return o==="compositionend"||!Qp&&py(o,e)?(o=uy(),Hc=Zp=Wr=null,Si=!1,o):null;switch(o){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return dy&&e.locale!=="ko"?null:e.data;default:return null}}var pw={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function XI(o){var e=o&&o.nodeName&&o.nodeName.toLowerCase();return e==="input"?!!pw[o.type]:e==="textarea"}function my(o,e,t,n){X0(n),e=nf(e,"onChange"),0<e.length&&(t=new $p("onChange","change",null,t,n),o.push({event:t,listeners:e}))}var tl=null,pl=null;function hw(o){Cy(o,0)}function Mf(o){var e=wi(o);if(U0(e))return o}function mw(o,e){if(o==="change")return e}var xy=!1;cr&&(cr?(Ac="oninput"in document,Ac||(Pd=document.createElement("div"),Pd.setAttribute("oninput","return;"),Ac=typeof Pd.oninput=="function"),Tc=Ac):Tc=!1,xy=Tc&&(!document.documentMode||9<document.documentMode));var Tc,Ac,Pd;function YI(){tl&&(tl.detachEvent("onpropertychange",gy),pl=tl=null)}function gy(o){if(o.propertyName==="value"&&Mf(pl)){var e=[];my(e,pl,o,Wp(o)),$0(hw,e)}}function xw(o,e,t){o==="focusin"?(YI(),tl=e,pl=t,tl.attachEvent("onpropertychange",gy)):o==="focusout"&&YI()}function gw(o){if(o==="selectionchange"||o==="keyup"||o==="keydown")return Mf(pl)}function Iw(o,e){if(o==="click")return Mf(e)}function yw(o,e){if(o==="input"||o==="change")return Mf(e)}function vw(o,e){return o===e&&(o!==0||1/o===1/e)||o!==o&&e!==e}var Mn=typeof Object.is=="function"?Object.is:vw;function hl(o,e){if(Mn(o,e))return!0;if(typeof o!="object"||o===null||typeof e!="object"||e===null)return!1;var t=Object.keys(o),n=Object.keys(e);if(t.length!==n.length)return!1;for(n=0;n<t.length;n++){var r=t[n];if(!Xd.call(e,r)||!Mn(o[r],e[r]))return!1}return!0}function KI(o){for(;o&&o.firstChild;)o=o.firstChild;return o}function ZI(o,e){var t=KI(o);o=0;for(var n;t;){if(t.nodeType===3){if(n=o+t.textContent.length,o<=e&&n>=e)return{node:t,offset:e-o};o=n}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=KI(t)}}function Iy(o,e){return o&&e?o===e?!0:o&&o.nodeType===3?!1:e&&e.nodeType===3?Iy(o,e.parentNode):"contains"in o?o.contains(e):o.compareDocumentPosition?!!(o.compareDocumentPosition(e)&16):!1:!1}function yy(){for(var o=window,e=$c();e instanceof o.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)o=e.contentWindow;else break;e=$c(o.document)}return e}function Jp(o){var e=o&&o.nodeName&&o.nodeName.toLowerCase();return e&&(e==="input"&&(o.type==="text"||o.type==="search"||o.type==="tel"||o.type==="url"||o.type==="password")||e==="textarea"||o.contentEditable==="true")}function Sw(o){var e=yy(),t=o.focusedElem,n=o.selectionRange;if(e!==t&&t&&t.ownerDocument&&Iy(t.ownerDocument.documentElement,t)){if(n!==null&&Jp(t)){if(e=n.start,o=n.end,o===void 0&&(o=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(o,t.value.length);else if(o=(e=t.ownerDocument||document)&&e.defaultView||window,o.getSelection){o=o.getSelection();var r=t.textContent.length,a=Math.min(n.start,r);n=n.end===void 0?a:Math.min(n.end,r),!o.extend&&a>n&&(r=n,n=a,a=r),r=ZI(t,a);var i=ZI(t,n);r&&i&&(o.rangeCount!==1||o.anchorNode!==r.node||o.anchorOffset!==r.offset||o.focusNode!==i.node||o.focusOffset!==i.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),o.removeAllRanges(),a>n?(o.addRange(e),o.extend(i.node,i.offset)):(e.setEnd(i.node,i.offset),o.addRange(e)))}}for(e=[],o=t;o=o.parentNode;)o.nodeType===1&&e.push({element:o,left:o.scrollLeft,top:o.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)o=e[t],o.element.scrollLeft=o.left,o.element.scrollTop=o.top}}var _w=cr&&"documentMode"in document&&11>=document.documentMode,_i=null,up=null,ol=null,dp=!1;function $I(o,e,t){var n=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;dp||_i==null||_i!==$c(n)||(n=_i,"selectionStart"in n&&Jp(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),ol&&hl(ol,n)||(ol=n,n=nf(up,"onSelect"),0<n.length&&(e=new $p("onSelect","select",null,e,t),o.push({event:e,listeners:n}),e.target=_i)))}function Fc(o,e){var t={};return t[o.toLowerCase()]=e.toLowerCase(),t["Webkit"+o]="webkit"+e,t["Moz"+o]="moz"+e,t}var Mi={animationend:Fc("Animation","AnimationEnd"),animationiteration:Fc("Animation","AnimationIteration"),animationstart:Fc("Animation","AnimationStart"),transitionend:Fc("Transition","TransitionEnd")},Dd={},vy={};cr&&(vy=document.createElement("div").style,"AnimationEvent"in window||(delete Mi.animationend.animation,delete Mi.animationiteration.animation,delete Mi.animationstart.animation),"TransitionEvent"in window||delete Mi.transitionend.transition);function wf(o){if(Dd[o])return Dd[o];if(!Mi[o])return o;var e=Mi[o],t;for(t in e)if(e.hasOwnProperty(t)&&t in vy)return Dd[o]=e[t];return o}var Sy=wf("animationend"),_y=wf("animationiteration"),My=wf("animationstart"),wy=wf("transitionend"),by=new Map,jI="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function oa(o,e){by.set(o,e),za(e,[o])}for(Rc=0;Rc<jI.length;Rc++)Pc=jI[Rc],QI=Pc.toLowerCase(),JI=Pc[0].toUpperCase()+Pc.slice(1),oa(QI,"on"+JI);var Pc,QI,JI,Rc;oa(Sy,"onAnimationEnd");oa(_y,"onAnimationIteration");oa(My,"onAnimationStart");oa("dblclick","onDoubleClick");oa("focusin","onFocus");oa("focusout","onBlur");oa(wy,"onTransitionEnd");Ni("onMouseEnter",["mouseout","mouseover"]);Ni("onMouseLeave",["mouseout","mouseover"]);Ni("onPointerEnter",["pointerout","pointerover"]);Ni("onPointerLeave",["pointerout","pointerover"]);za("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));za("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));za("onBeforeInput",["compositionend","keypress","textInput","paste"]);za("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));za("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));za("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var js="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Mw=new Set("cancel close invalid load scroll toggle".split(" ").concat(js));function e0(o,e,t){var n=o.type||"unknown-event";o.currentTarget=t,MM(n,e,void 0,o),o.currentTarget=null}function Cy(o,e){e=(e&4)!==0;for(var t=0;t<o.length;t++){var n=o[t],r=n.event;n=n.listeners;e:{var a=void 0;if(e)for(var i=n.length-1;0<=i;i--){var s=n[i],l=s.instance,c=s.currentTarget;if(s=s.listener,l!==a&&r.isPropagationStopped())break e;e0(r,s,c),a=l}else for(i=0;i<n.length;i++){if(s=n[i],l=s.instance,c=s.currentTarget,s=s.listener,l!==a&&r.isPropagationStopped())break e;e0(r,s,c),a=l}}}if(Qc)throw o=sp,Qc=!1,sp=null,o}function vt(o,e){var t=e[gp];t===void 0&&(t=e[gp]=new Set);var n=o+"__bubble";t.has(n)||(Ey(e,o,2,!1),t.add(n))}function kd(o,e,t){var n=0;e&&(n|=4),Ey(t,o,n,e)}var Dc="_reactListening"+Math.random().toString(36).slice(2);function ml(o){if(!o[Dc]){o[Dc]=!0,k0.forEach(function(t){t!=="selectionchange"&&(Mw.has(t)||kd(t,!1,o),kd(t,!0,o))});var e=o.nodeType===9?o:o.ownerDocument;e===null||e[Dc]||(e[Dc]=!0,kd("selectionchange",!1,e))}}function Ey(o,e,t,n){switch(fy(e)){case 1:var r=UM;break;case 4:r=zM;break;default:r=Kp}t=r.bind(null,e,t,o),r=void 0,!ip||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),n?r!==void 0?o.addEventListener(e,t,{capture:!0,passive:r}):o.addEventListener(e,t,!0):r!==void 0?o.addEventListener(e,t,{passive:r}):o.addEventListener(e,t,!1)}function Ld(o,e,t,n,r){var a=n;if(!(e&1)&&!(e&2)&&n!==null)e:for(;;){if(n===null)return;var i=n.tag;if(i===3||i===4){var s=n.stateNode.containerInfo;if(s===r||s.nodeType===8&&s.parentNode===r)break;if(i===4)for(i=n.return;i!==null;){var l=i.tag;if((l===3||l===4)&&(l=i.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;i=i.return}for(;s!==null;){if(i=Fa(s),i===null)return;if(l=i.tag,l===5||l===6){n=a=i;continue e}s=s.parentNode}}n=n.return}$0(function(){var c=a,f=Wp(t),d=[];e:{var p=by.get(o);if(p!==void 0){var h=$p,x=o;switch(o){case"keypress":if(Vc(t)===0)break e;case"keydown":case"keyup":h=tw;break;case"focusin":x="focus",h=Rd;break;case"focusout":x="blur",h=Rd;break;case"beforeblur":case"afterblur":h=Rd;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=HI;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=GM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=rw;break;case Sy:case _y:case My:h=XM;break;case wy:h=iw;break;case"scroll":h=HM;break;case"wheel":h=lw;break;case"copy":case"cut":case"paste":h=KM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=GI}var m=(e&4)!==0,I=!m&&o==="scroll",u=m?p!==null?p+"Capture":null:p;m=[];for(var g=c,y;g!==null;){y=g;var v=y.stateNode;if(y.tag===5&&v!==null&&(y=v,u!==null&&(v=cl(g,u),v!=null&&m.push(xl(g,v,y)))),I)break;g=g.return}0<m.length&&(p=new h(p,x,null,t,f),d.push({event:p,listeners:m}))}}if(!(e&7)){e:{if(p=o==="mouseover"||o==="pointerover",h=o==="mouseout"||o==="pointerout",p&&t!==rp&&(x=t.relatedTarget||t.fromElement)&&(Fa(x)||x[fr]))break e;if((h||p)&&(p=f.window===f?f:(p=f.ownerDocument)?p.defaultView||p.parentWindow:window,h?(x=t.relatedTarget||t.toElement,h=c,x=x?Fa(x):null,x!==null&&(I=Ha(x),x!==I||x.tag!==5&&x.tag!==6)&&(x=null)):(h=null,x=c),h!==x)){if(m=HI,v="onMouseLeave",u="onMouseEnter",g="mouse",(o==="pointerout"||o==="pointerover")&&(m=GI,v="onPointerLeave",u="onPointerEnter",g="pointer"),I=h==null?p:wi(h),y=x==null?p:wi(x),p=new m(v,g+"leave",h,t,f),p.target=I,p.relatedTarget=y,v=null,Fa(f)===c&&(m=new m(u,g+"enter",x,t,f),m.target=y,m.relatedTarget=I,v=m),I=v,h&&x)t:{for(m=h,u=x,g=0,y=m;y;y=Ii(y))g++;for(y=0,v=u;v;v=Ii(v))y++;for(;0<g-y;)m=Ii(m),g--;for(;0<y-g;)u=Ii(u),y--;for(;g--;){if(m===u||u!==null&&m===u.alternate)break t;m=Ii(m),u=Ii(u)}m=null}else m=null;h!==null&&t0(d,p,h,m,!1),x!==null&&I!==null&&t0(d,I,x,m,!0)}}e:{if(p=c?wi(c):window,h=p.nodeName&&p.nodeName.toLowerCase(),h==="select"||h==="input"&&p.type==="file")var S=mw;else if(XI(p))if(xy)S=yw;else{S=gw;var b=xw}else(h=p.nodeName)&&h.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(S=Iw);if(S&&(S=S(o,c))){my(d,S,t,f);break e}b&&b(o,p,c),o==="focusout"&&(b=p._wrapperState)&&b.controlled&&p.type==="number"&&Jd(p,"number",p.value)}switch(b=c?wi(c):window,o){case"focusin":(XI(b)||b.contentEditable==="true")&&(_i=b,up=c,ol=null);break;case"focusout":ol=up=_i=null;break;case"mousedown":dp=!0;break;case"contextmenu":case"mouseup":case"dragend":dp=!1,$I(d,t,f);break;case"selectionchange":if(_w)break;case"keydown":case"keyup":$I(d,t,f)}var E;if(Qp)e:{switch(o){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else Si?py(o,t)&&(T="onCompositionEnd"):o==="keydown"&&t.keyCode===229&&(T="onCompositionStart");T&&(dy&&t.locale!=="ko"&&(Si||T!=="onCompositionStart"?T==="onCompositionEnd"&&Si&&(E=uy()):(Wr=f,Zp="value"in Wr?Wr.value:Wr.textContent,Si=!0)),b=nf(c,T),0<b.length&&(T=new VI(T,o,null,t,f),d.push({event:T,listeners:b}),E?T.data=E:(E=hy(t),E!==null&&(T.data=E)))),(E=fw?uw(o,t):dw(o,t))&&(c=nf(c,"onBeforeInput"),0<c.length&&(f=new VI("onBeforeInput","beforeinput",null,t,f),d.push({event:f,listeners:c}),f.data=E))}Cy(d,e)})}function xl(o,e,t){return{instance:o,listener:e,currentTarget:t}}function nf(o,e){for(var t=e+"Capture",n=[];o!==null;){var r=o,a=r.stateNode;r.tag===5&&a!==null&&(r=a,a=cl(o,t),a!=null&&n.unshift(xl(o,a,r)),a=cl(o,e),a!=null&&n.push(xl(o,a,r))),o=o.return}return n}function Ii(o){if(o===null)return null;do o=o.return;while(o&&o.tag!==5);return o||null}function t0(o,e,t,n,r){for(var a=e._reactName,i=[];t!==null&&t!==n;){var s=t,l=s.alternate,c=s.stateNode;if(l!==null&&l===n)break;s.tag===5&&c!==null&&(s=c,r?(l=cl(t,a),l!=null&&i.unshift(xl(t,l,s))):r||(l=cl(t,a),l!=null&&i.push(xl(t,l,s)))),t=t.return}i.length!==0&&o.push({event:e,listeners:i})}var ww=/\r\n?/g,bw=/\u0000|\uFFFD/g;function o0(o){return(typeof o=="string"?o:""+o).replace(ww,`
`).replace(bw,"")}function kc(o,e,t){if(e=o0(e),o0(o)!==e&&t)throw Error(te(425))}function rf(){}var pp=null,hp=null;function mp(o,e){return o==="textarea"||o==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var xp=typeof setTimeout=="function"?setTimeout:void 0,Cw=typeof clearTimeout=="function"?clearTimeout:void 0,n0=typeof Promise=="function"?Promise:void 0,Ew=typeof queueMicrotask=="function"?queueMicrotask:typeof n0<"u"?function(o){return n0.resolve(null).then(o).catch(Tw)}:xp;function Tw(o){setTimeout(function(){throw o})}function Bd(o,e){var t=e,n=0;do{var r=t.nextSibling;if(o.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(n===0){o.removeChild(r),dl(e);return}n--}else t!=="$"&&t!=="$?"&&t!=="$!"||n++;t=r}while(t);dl(e)}function Zr(o){for(;o!=null;o=o.nextSibling){var e=o.nodeType;if(e===1||e===3)break;if(e===8){if(e=o.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return o}function r0(o){o=o.previousSibling;for(var e=0;o;){if(o.nodeType===8){var t=o.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return o;e--}else t==="/$"&&e++}o=o.previousSibling}return null}var qi=Math.random().toString(36).slice(2),Hn="__reactFiber$"+qi,gl="__reactProps$"+qi,fr="__reactContainer$"+qi,gp="__reactEvents$"+qi,Aw="__reactListeners$"+qi,Fw="__reactHandles$"+qi;function Fa(o){var e=o[Hn];if(e)return e;for(var t=o.parentNode;t;){if(e=t[fr]||t[Hn]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(o=r0(o);o!==null;){if(t=o[Hn])return t;o=r0(o)}return e}o=t,t=o.parentNode}return null}function Cl(o){return o=o[Hn]||o[fr],!o||o.tag!==5&&o.tag!==6&&o.tag!==13&&o.tag!==3?null:o}function wi(o){if(o.tag===5||o.tag===6)return o.stateNode;throw Error(te(33))}function bf(o){return o[gl]||null}var Ip=[],bi=-1;function na(o){return{current:o}}function St(o){0>bi||(o.current=Ip[bi],Ip[bi]=null,bi--)}function mt(o,e){bi++,Ip[bi]=o.current,o.current=e}var ta={},mo=na(ta),Bo=na(!1),La=ta;function Oi(o,e){var t=o.type.contextTypes;if(!t)return ta;var n=o.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===e)return n.__reactInternalMemoizedMaskedChildContext;var r={},a;for(a in t)r[a]=e[a];return n&&(o=o.stateNode,o.__reactInternalMemoizedUnmaskedChildContext=e,o.__reactInternalMemoizedMaskedChildContext=r),r}function No(o){return o=o.childContextTypes,o!=null}function af(){St(Bo),St(mo)}function a0(o,e,t){if(mo.current!==ta)throw Error(te(168));mt(mo,e),mt(Bo,t)}function Ty(o,e,t){var n=o.stateNode;if(e=e.childContextTypes,typeof n.getChildContext!="function")return t;n=n.getChildContext();for(var r in n)if(!(r in e))throw Error(te(108,xM(o)||"Unknown",r));return Et({},t,n)}function sf(o){return o=(o=o.stateNode)&&o.__reactInternalMemoizedMergedChildContext||ta,La=mo.current,mt(mo,o),mt(Bo,Bo.current),!0}function i0(o,e,t){var n=o.stateNode;if(!n)throw Error(te(169));t?(o=Ty(o,e,La),n.__reactInternalMemoizedMergedChildContext=o,St(Bo),St(mo),mt(mo,o)):St(Bo),mt(Bo,t)}var ar=null,Cf=!1,Nd=!1;function Ay(o){ar===null?ar=[o]:ar.push(o)}function Rw(o){Cf=!0,Ay(o)}function ra(){if(!Nd&&ar!==null){Nd=!0;var o=0,e=st;try{var t=ar;for(st=1;o<t.length;o++){var n=t[o];do n=n(!0);while(n!==null)}ar=null,Cf=!1}catch(r){throw ar!==null&&(ar=ar.slice(o+1)),ey(qp,ra),r}finally{st=e,Nd=!1}}return null}var Ci=[],Ei=0,lf=null,cf=0,an=[],sn=0,Ba=null,ir=1,sr="";function Ta(o,e){Ci[Ei++]=cf,Ci[Ei++]=lf,lf=o,cf=e}function Fy(o,e,t){an[sn++]=ir,an[sn++]=sr,an[sn++]=Ba,Ba=o;var n=ir;o=sr;var r=32-Sn(n)-1;n&=~(1<<r),t+=1;var a=32-Sn(e)+r;if(30<a){var i=r-r%5;a=(n&(1<<i)-1).toString(32),n>>=i,r-=i,ir=1<<32-Sn(e)+r|t<<r|n,sr=a+o}else ir=1<<a|t<<r|n,sr=o}function eh(o){o.return!==null&&(Ta(o,1),Fy(o,1,0))}function th(o){for(;o===lf;)lf=Ci[--Ei],Ci[Ei]=null,cf=Ci[--Ei],Ci[Ei]=null;for(;o===Ba;)Ba=an[--sn],an[sn]=null,sr=an[--sn],an[sn]=null,ir=an[--sn],an[sn]=null}var Yo=null,Xo=null,_t=!1,vn=null;function Ry(o,e){var t=ln(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=o,e=o.deletions,e===null?(o.deletions=[t],o.flags|=16):e.push(t)}function s0(o,e){switch(o.tag){case 5:var t=o.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(o.stateNode=e,Yo=o,Xo=Zr(e.firstChild),!0):!1;case 6:return e=o.pendingProps===""||e.nodeType!==3?null:e,e!==null?(o.stateNode=e,Yo=o,Xo=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Ba!==null?{id:ir,overflow:sr}:null,o.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=ln(18,null,null,0),t.stateNode=e,t.return=o,o.child=t,Yo=o,Xo=null,!0):!1;default:return!1}}function yp(o){return(o.mode&1)!==0&&(o.flags&128)===0}function vp(o){if(_t){var e=Xo;if(e){var t=e;if(!s0(o,e)){if(yp(o))throw Error(te(418));e=Zr(t.nextSibling);var n=Yo;e&&s0(o,e)?Ry(n,t):(o.flags=o.flags&-4097|2,_t=!1,Yo=o)}}else{if(yp(o))throw Error(te(418));o.flags=o.flags&-4097|2,_t=!1,Yo=o}}}function l0(o){for(o=o.return;o!==null&&o.tag!==5&&o.tag!==3&&o.tag!==13;)o=o.return;Yo=o}function Lc(o){if(o!==Yo)return!1;if(!_t)return l0(o),_t=!0,!1;var e;if((e=o.tag!==3)&&!(e=o.tag!==5)&&(e=o.type,e=e!=="head"&&e!=="body"&&!mp(o.type,o.memoizedProps)),e&&(e=Xo)){if(yp(o))throw Py(),Error(te(418));for(;e;)Ry(o,e),e=Zr(e.nextSibling)}if(l0(o),o.tag===13){if(o=o.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(te(317));e:{for(o=o.nextSibling,e=0;o;){if(o.nodeType===8){var t=o.data;if(t==="/$"){if(e===0){Xo=Zr(o.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}o=o.nextSibling}Xo=null}}else Xo=Yo?Zr(o.stateNode.nextSibling):null;return!0}function Py(){for(var o=Xo;o;)o=Zr(o.nextSibling)}function Ui(){Xo=Yo=null,_t=!1}function oh(o){vn===null?vn=[o]:vn.push(o)}var Pw=pr.ReactCurrentBatchConfig;function Ws(o,e,t){if(o=t.ref,o!==null&&typeof o!="function"&&typeof o!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(te(309));var n=t.stateNode}if(!n)throw Error(te(147,o));var r=n,a=""+o;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===a?e.ref:(e=function(i){var s=r.refs;i===null?delete s[a]:s[a]=i},e._stringRef=a,e)}if(typeof o!="string")throw Error(te(284));if(!t._owner)throw Error(te(290,o))}return o}function Bc(o,e){throw o=Object.prototype.toString.call(e),Error(te(31,o==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":o))}function c0(o){var e=o._init;return e(o._payload)}function Dy(o){function e(u,g){if(o){var y=u.deletions;y===null?(u.deletions=[g],u.flags|=16):y.push(g)}}function t(u,g){if(!o)return null;for(;g!==null;)e(u,g),g=g.sibling;return null}function n(u,g){for(u=new Map;g!==null;)g.key!==null?u.set(g.key,g):u.set(g.index,g),g=g.sibling;return u}function r(u,g){return u=Jr(u,g),u.index=0,u.sibling=null,u}function a(u,g,y){return u.index=y,o?(y=u.alternate,y!==null?(y=y.index,y<g?(u.flags|=2,g):y):(u.flags|=2,g)):(u.flags|=1048576,g)}function i(u){return o&&u.alternate===null&&(u.flags|=2),u}function s(u,g,y,v){return g===null||g.tag!==6?(g=Wd(y,u.mode,v),g.return=u,g):(g=r(g,y),g.return=u,g)}function l(u,g,y,v){var S=y.type;return S===vi?f(u,g,y.props.children,v,y.key):g!==null&&(g.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===zr&&c0(S)===g.type)?(v=r(g,y.props),v.ref=Ws(u,g,y),v.return=u,v):(v=Zc(y.type,y.key,y.props,null,u.mode,v),v.ref=Ws(u,g,y),v.return=u,v)}function c(u,g,y,v){return g===null||g.tag!==4||g.stateNode.containerInfo!==y.containerInfo||g.stateNode.implementation!==y.implementation?(g=qd(y,u.mode,v),g.return=u,g):(g=r(g,y.children||[]),g.return=u,g)}function f(u,g,y,v,S){return g===null||g.tag!==7?(g=ka(y,u.mode,v,S),g.return=u,g):(g=r(g,y),g.return=u,g)}function d(u,g,y){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Wd(""+g,u.mode,y),g.return=u,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Sc:return y=Zc(g.type,g.key,g.props,null,u.mode,y),y.ref=Ws(u,null,g),y.return=u,y;case yi:return g=qd(g,u.mode,y),g.return=u,g;case zr:var v=g._init;return d(u,v(g._payload),y)}if(Zs(g)||zs(g))return g=ka(g,u.mode,y,null),g.return=u,g;Bc(u,g)}return null}function p(u,g,y,v){var S=g!==null?g.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return S!==null?null:s(u,g,""+y,v);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Sc:return y.key===S?l(u,g,y,v):null;case yi:return y.key===S?c(u,g,y,v):null;case zr:return S=y._init,p(u,g,S(y._payload),v)}if(Zs(y)||zs(y))return S!==null?null:f(u,g,y,v,null);Bc(u,y)}return null}function h(u,g,y,v,S){if(typeof v=="string"&&v!==""||typeof v=="number")return u=u.get(y)||null,s(g,u,""+v,S);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Sc:return u=u.get(v.key===null?y:v.key)||null,l(g,u,v,S);case yi:return u=u.get(v.key===null?y:v.key)||null,c(g,u,v,S);case zr:var b=v._init;return h(u,g,y,b(v._payload),S)}if(Zs(v)||zs(v))return u=u.get(y)||null,f(g,u,v,S,null);Bc(g,v)}return null}function x(u,g,y,v){for(var S=null,b=null,E=g,T=g=0,w=null;E!==null&&T<y.length;T++){E.index>T?(w=E,E=null):w=E.sibling;var _=p(u,E,y[T],v);if(_===null){E===null&&(E=w);break}o&&E&&_.alternate===null&&e(u,E),g=a(_,g,T),b===null?S=_:b.sibling=_,b=_,E=w}if(T===y.length)return t(u,E),_t&&Ta(u,T),S;if(E===null){for(;T<y.length;T++)E=d(u,y[T],v),E!==null&&(g=a(E,g,T),b===null?S=E:b.sibling=E,b=E);return _t&&Ta(u,T),S}for(E=n(u,E);T<y.length;T++)w=h(E,u,T,y[T],v),w!==null&&(o&&w.alternate!==null&&E.delete(w.key===null?T:w.key),g=a(w,g,T),b===null?S=w:b.sibling=w,b=w);return o&&E.forEach(function(R){return e(u,R)}),_t&&Ta(u,T),S}function m(u,g,y,v){var S=zs(y);if(typeof S!="function")throw Error(te(150));if(y=S.call(y),y==null)throw Error(te(151));for(var b=S=null,E=g,T=g=0,w=null,_=y.next();E!==null&&!_.done;T++,_=y.next()){E.index>T?(w=E,E=null):w=E.sibling;var R=p(u,E,_.value,v);if(R===null){E===null&&(E=w);break}o&&E&&R.alternate===null&&e(u,E),g=a(R,g,T),b===null?S=R:b.sibling=R,b=R,E=w}if(_.done)return t(u,E),_t&&Ta(u,T),S;if(E===null){for(;!_.done;T++,_=y.next())_=d(u,_.value,v),_!==null&&(g=a(_,g,T),b===null?S=_:b.sibling=_,b=_);return _t&&Ta(u,T),S}for(E=n(u,E);!_.done;T++,_=y.next())_=h(E,u,T,_.value,v),_!==null&&(o&&_.alternate!==null&&E.delete(_.key===null?T:_.key),g=a(_,g,T),b===null?S=_:b.sibling=_,b=_);return o&&E.forEach(function(P){return e(u,P)}),_t&&Ta(u,T),S}function I(u,g,y,v){if(typeof y=="object"&&y!==null&&y.type===vi&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Sc:e:{for(var S=y.key,b=g;b!==null;){if(b.key===S){if(S=y.type,S===vi){if(b.tag===7){t(u,b.sibling),g=r(b,y.props.children),g.return=u,u=g;break e}}else if(b.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===zr&&c0(S)===b.type){t(u,b.sibling),g=r(b,y.props),g.ref=Ws(u,b,y),g.return=u,u=g;break e}t(u,b);break}else e(u,b);b=b.sibling}y.type===vi?(g=ka(y.props.children,u.mode,v,y.key),g.return=u,u=g):(v=Zc(y.type,y.key,y.props,null,u.mode,v),v.ref=Ws(u,g,y),v.return=u,u=v)}return i(u);case yi:e:{for(b=y.key;g!==null;){if(g.key===b)if(g.tag===4&&g.stateNode.containerInfo===y.containerInfo&&g.stateNode.implementation===y.implementation){t(u,g.sibling),g=r(g,y.children||[]),g.return=u,u=g;break e}else{t(u,g);break}else e(u,g);g=g.sibling}g=qd(y,u.mode,v),g.return=u,u=g}return i(u);case zr:return b=y._init,I(u,g,b(y._payload),v)}if(Zs(y))return x(u,g,y,v);if(zs(y))return m(u,g,y,v);Bc(u,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,g!==null&&g.tag===6?(t(u,g.sibling),g=r(g,y),g.return=u,u=g):(t(u,g),g=Wd(y,u.mode,v),g.return=u,u=g),i(u)):t(u,g)}return I}var zi=Dy(!0),ky=Dy(!1),ff=na(null),uf=null,Ti=null,nh=null;function rh(){nh=Ti=uf=null}function ah(o){var e=ff.current;St(ff),o._currentValue=e}function Sp(o,e,t){for(;o!==null;){var n=o.alternate;if((o.childLanes&e)!==e?(o.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),o===t)break;o=o.return}}function Li(o,e){uf=o,nh=Ti=null,o=o.dependencies,o!==null&&o.firstContext!==null&&(o.lanes&e&&(Lo=!0),o.firstContext=null)}function fn(o){var e=o._currentValue;if(nh!==o)if(o={context:o,memoizedValue:e,next:null},Ti===null){if(uf===null)throw Error(te(308));Ti=o,uf.dependencies={lanes:0,firstContext:o}}else Ti=Ti.next=o;return e}var Ra=null;function ih(o){Ra===null?Ra=[o]:Ra.push(o)}function Ly(o,e,t,n){var r=e.interleaved;return r===null?(t.next=t,ih(e)):(t.next=r.next,r.next=t),e.interleaved=t,ur(o,n)}function ur(o,e){o.lanes|=e;var t=o.alternate;for(t!==null&&(t.lanes|=e),t=o,o=o.return;o!==null;)o.childLanes|=e,t=o.alternate,t!==null&&(t.childLanes|=e),t=o,o=o.return;return t.tag===3?t.stateNode:null}var Hr=!1;function sh(o){o.updateQueue={baseState:o.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function By(o,e){o=o.updateQueue,e.updateQueue===o&&(e.updateQueue={baseState:o.baseState,firstBaseUpdate:o.firstBaseUpdate,lastBaseUpdate:o.lastBaseUpdate,shared:o.shared,effects:o.effects})}function lr(o,e){return{eventTime:o,lane:e,tag:0,payload:null,callback:null,next:null}}function $r(o,e,t){var n=o.updateQueue;if(n===null)return null;if(n=n.shared,Qe&2){var r=n.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),n.pending=e,ur(o,t)}return r=n.interleaved,r===null?(e.next=e,ih(n)):(e.next=r.next,r.next=e),n.interleaved=e,ur(o,t)}function Gc(o,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var n=e.lanes;n&=o.pendingLanes,t|=n,e.lanes=t,Xp(o,t)}}function f0(o,e){var t=o.updateQueue,n=o.alternate;if(n!==null&&(n=n.updateQueue,t===n)){var r=null,a=null;if(t=t.firstBaseUpdate,t!==null){do{var i={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};a===null?r=a=i:a=a.next=i,t=t.next}while(t!==null);a===null?r=a=e:a=a.next=e}else r=a=e;t={baseState:n.baseState,firstBaseUpdate:r,lastBaseUpdate:a,shared:n.shared,effects:n.effects},o.updateQueue=t;return}o=t.lastBaseUpdate,o===null?t.firstBaseUpdate=e:o.next=e,t.lastBaseUpdate=e}function df(o,e,t,n){var r=o.updateQueue;Hr=!1;var a=r.firstBaseUpdate,i=r.lastBaseUpdate,s=r.shared.pending;if(s!==null){r.shared.pending=null;var l=s,c=l.next;l.next=null,i===null?a=c:i.next=c,i=l;var f=o.alternate;f!==null&&(f=f.updateQueue,s=f.lastBaseUpdate,s!==i&&(s===null?f.firstBaseUpdate=c:s.next=c,f.lastBaseUpdate=l))}if(a!==null){var d=r.baseState;i=0,f=c=l=null,s=a;do{var p=s.lane,h=s.eventTime;if((n&p)===p){f!==null&&(f=f.next={eventTime:h,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var x=o,m=s;switch(p=e,h=t,m.tag){case 1:if(x=m.payload,typeof x=="function"){d=x.call(h,d,p);break e}d=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=m.payload,p=typeof x=="function"?x.call(h,d,p):x,p==null)break e;d=Et({},d,p);break e;case 2:Hr=!0}}s.callback!==null&&s.lane!==0&&(o.flags|=64,p=r.effects,p===null?r.effects=[s]:p.push(s))}else h={eventTime:h,lane:p,tag:s.tag,payload:s.payload,callback:s.callback,next:null},f===null?(c=f=h,l=d):f=f.next=h,i|=p;if(s=s.next,s===null){if(s=r.shared.pending,s===null)break;p=s,s=p.next,p.next=null,r.lastBaseUpdate=p,r.shared.pending=null}}while(!0);if(f===null&&(l=d),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do i|=r.lane,r=r.next;while(r!==e)}else a===null&&(r.shared.lanes=0);Oa|=i,o.lanes=i,o.memoizedState=d}}function u0(o,e,t){if(o=e.effects,e.effects=null,o!==null)for(e=0;e<o.length;e++){var n=o[e],r=n.callback;if(r!==null){if(n.callback=null,n=t,typeof r!="function")throw Error(te(191,r));r.call(n)}}}var El={},Gn=na(El),Il=na(El),yl=na(El);function Pa(o){if(o===El)throw Error(te(174));return o}function lh(o,e){switch(mt(yl,e),mt(Il,o),mt(Gn,El),o=e.nodeType,o){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:tp(null,"");break;default:o=o===8?e.parentNode:e,e=o.namespaceURI||null,o=o.tagName,e=tp(e,o)}St(Gn),mt(Gn,e)}function Hi(){St(Gn),St(Il),St(yl)}function Ny(o){Pa(yl.current);var e=Pa(Gn.current),t=tp(e,o.type);e!==t&&(mt(Il,o),mt(Gn,t))}function ch(o){Il.current===o&&(St(Gn),St(Il))}var bt=na(0);function pf(o){for(var e=o;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===o)break;for(;e.sibling===null;){if(e.return===null||e.return===o)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Od=[];function fh(){for(var o=0;o<Od.length;o++)Od[o]._workInProgressVersionPrimary=null;Od.length=0}var Wc=pr.ReactCurrentDispatcher,Ud=pr.ReactCurrentBatchConfig,Na=0,Ct=null,zt=null,Yt=null,hf=!1,nl=!1,vl=0,Dw=0;function uo(){throw Error(te(321))}function uh(o,e){if(e===null)return!1;for(var t=0;t<e.length&&t<o.length;t++)if(!Mn(o[t],e[t]))return!1;return!0}function dh(o,e,t,n,r,a){if(Na=a,Ct=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Wc.current=o===null||o.memoizedState===null?Nw:Ow,o=t(n,r),nl){a=0;do{if(nl=!1,vl=0,25<=a)throw Error(te(301));a+=1,Yt=zt=null,e.updateQueue=null,Wc.current=Uw,o=t(n,r)}while(nl)}if(Wc.current=mf,e=zt!==null&&zt.next!==null,Na=0,Yt=zt=Ct=null,hf=!1,e)throw Error(te(300));return o}function ph(){var o=vl!==0;return vl=0,o}function zn(){var o={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Yt===null?Ct.memoizedState=Yt=o:Yt=Yt.next=o,Yt}function un(){if(zt===null){var o=Ct.alternate;o=o!==null?o.memoizedState:null}else o=zt.next;var e=Yt===null?Ct.memoizedState:Yt.next;if(e!==null)Yt=e,zt=o;else{if(o===null)throw Error(te(310));zt=o,o={memoizedState:zt.memoizedState,baseState:zt.baseState,baseQueue:zt.baseQueue,queue:zt.queue,next:null},Yt===null?Ct.memoizedState=Yt=o:Yt=Yt.next=o}return Yt}function Sl(o,e){return typeof e=="function"?e(o):e}function zd(o){var e=un(),t=e.queue;if(t===null)throw Error(te(311));t.lastRenderedReducer=o;var n=zt,r=n.baseQueue,a=t.pending;if(a!==null){if(r!==null){var i=r.next;r.next=a.next,a.next=i}n.baseQueue=r=a,t.pending=null}if(r!==null){a=r.next,n=n.baseState;var s=i=null,l=null,c=a;do{var f=c.lane;if((Na&f)===f)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),n=c.hasEagerState?c.eagerState:o(n,c.action);else{var d={lane:f,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(s=l=d,i=n):l=l.next=d,Ct.lanes|=f,Oa|=f}c=c.next}while(c!==null&&c!==a);l===null?i=n:l.next=s,Mn(n,e.memoizedState)||(Lo=!0),e.memoizedState=n,e.baseState=i,e.baseQueue=l,t.lastRenderedState=n}if(o=t.interleaved,o!==null){r=o;do a=r.lane,Ct.lanes|=a,Oa|=a,r=r.next;while(r!==o)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Hd(o){var e=un(),t=e.queue;if(t===null)throw Error(te(311));t.lastRenderedReducer=o;var n=t.dispatch,r=t.pending,a=e.memoizedState;if(r!==null){t.pending=null;var i=r=r.next;do a=o(a,i.action),i=i.next;while(i!==r);Mn(a,e.memoizedState)||(Lo=!0),e.memoizedState=a,e.baseQueue===null&&(e.baseState=a),t.lastRenderedState=a}return[a,n]}function Oy(){}function Uy(o,e){var t=Ct,n=un(),r=e(),a=!Mn(n.memoizedState,r);if(a&&(n.memoizedState=r,Lo=!0),n=n.queue,hh(Vy.bind(null,t,n,o),[o]),n.getSnapshot!==e||a||Yt!==null&&Yt.memoizedState.tag&1){if(t.flags|=2048,_l(9,Hy.bind(null,t,n,r,e),void 0,null),Kt===null)throw Error(te(349));Na&30||zy(t,e,r)}return r}function zy(o,e,t){o.flags|=16384,o={getSnapshot:e,value:t},e=Ct.updateQueue,e===null?(e={lastEffect:null,stores:null},Ct.updateQueue=e,e.stores=[o]):(t=e.stores,t===null?e.stores=[o]:t.push(o))}function Hy(o,e,t,n){e.value=t,e.getSnapshot=n,Gy(e)&&Wy(o)}function Vy(o,e,t){return t(function(){Gy(e)&&Wy(o)})}function Gy(o){var e=o.getSnapshot;o=o.value;try{var t=e();return!Mn(o,t)}catch{return!0}}function Wy(o){var e=ur(o,1);e!==null&&_n(e,o,1,-1)}function d0(o){var e=zn();return typeof o=="function"&&(o=o()),e.memoizedState=e.baseState=o,o={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Sl,lastRenderedState:o},e.queue=o,o=o.dispatch=Bw.bind(null,Ct,o),[e.memoizedState,o]}function _l(o,e,t,n){return o={tag:o,create:e,destroy:t,deps:n,next:null},e=Ct.updateQueue,e===null?(e={lastEffect:null,stores:null},Ct.updateQueue=e,e.lastEffect=o.next=o):(t=e.lastEffect,t===null?e.lastEffect=o.next=o:(n=t.next,t.next=o,o.next=n,e.lastEffect=o)),o}function qy(){return un().memoizedState}function qc(o,e,t,n){var r=zn();Ct.flags|=o,r.memoizedState=_l(1|e,t,void 0,n===void 0?null:n)}function Ef(o,e,t,n){var r=un();n=n===void 0?null:n;var a=void 0;if(zt!==null){var i=zt.memoizedState;if(a=i.destroy,n!==null&&uh(n,i.deps)){r.memoizedState=_l(e,t,a,n);return}}Ct.flags|=o,r.memoizedState=_l(1|e,t,a,n)}function p0(o,e){return qc(8390656,8,o,e)}function hh(o,e){return Ef(2048,8,o,e)}function Xy(o,e){return Ef(4,2,o,e)}function Yy(o,e){return Ef(4,4,o,e)}function Ky(o,e){if(typeof e=="function")return o=o(),e(o),function(){e(null)};if(e!=null)return o=o(),e.current=o,function(){e.current=null}}function Zy(o,e,t){return t=t!=null?t.concat([o]):null,Ef(4,4,Ky.bind(null,e,o),t)}function mh(){}function $y(o,e){var t=un();e=e===void 0?null:e;var n=t.memoizedState;return n!==null&&e!==null&&uh(e,n[1])?n[0]:(t.memoizedState=[o,e],o)}function jy(o,e){var t=un();e=e===void 0?null:e;var n=t.memoizedState;return n!==null&&e!==null&&uh(e,n[1])?n[0]:(o=o(),t.memoizedState=[o,e],o)}function Qy(o,e,t){return Na&21?(Mn(t,e)||(t=ny(),Ct.lanes|=t,Oa|=t,o.baseState=!0),e):(o.baseState&&(o.baseState=!1,Lo=!0),o.memoizedState=t)}function kw(o,e){var t=st;st=t!==0&&4>t?t:4,o(!0);var n=Ud.transition;Ud.transition={};try{o(!1),e()}finally{st=t,Ud.transition=n}}function Jy(){return un().memoizedState}function Lw(o,e,t){var n=Qr(o);if(t={lane:n,action:t,hasEagerState:!1,eagerState:null,next:null},ev(o))tv(e,t);else if(t=Ly(o,e,t,n),t!==null){var r=wo();_n(t,o,n,r),ov(t,e,n)}}function Bw(o,e,t){var n=Qr(o),r={lane:n,action:t,hasEagerState:!1,eagerState:null,next:null};if(ev(o))tv(e,r);else{var a=o.alternate;if(o.lanes===0&&(a===null||a.lanes===0)&&(a=e.lastRenderedReducer,a!==null))try{var i=e.lastRenderedState,s=a(i,t);if(r.hasEagerState=!0,r.eagerState=s,Mn(s,i)){var l=e.interleaved;l===null?(r.next=r,ih(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=Ly(o,e,r,n),t!==null&&(r=wo(),_n(t,o,n,r),ov(t,e,n))}}function ev(o){var e=o.alternate;return o===Ct||e!==null&&e===Ct}function tv(o,e){nl=hf=!0;var t=o.pending;t===null?e.next=e:(e.next=t.next,t.next=e),o.pending=e}function ov(o,e,t){if(t&4194240){var n=e.lanes;n&=o.pendingLanes,t|=n,e.lanes=t,Xp(o,t)}}var mf={readContext:fn,useCallback:uo,useContext:uo,useEffect:uo,useImperativeHandle:uo,useInsertionEffect:uo,useLayoutEffect:uo,useMemo:uo,useReducer:uo,useRef:uo,useState:uo,useDebugValue:uo,useDeferredValue:uo,useTransition:uo,useMutableSource:uo,useSyncExternalStore:uo,useId:uo,unstable_isNewReconciler:!1},Nw={readContext:fn,useCallback:function(o,e){return zn().memoizedState=[o,e===void 0?null:e],o},useContext:fn,useEffect:p0,useImperativeHandle:function(o,e,t){return t=t!=null?t.concat([o]):null,qc(4194308,4,Ky.bind(null,e,o),t)},useLayoutEffect:function(o,e){return qc(4194308,4,o,e)},useInsertionEffect:function(o,e){return qc(4,2,o,e)},useMemo:function(o,e){var t=zn();return e=e===void 0?null:e,o=o(),t.memoizedState=[o,e],o},useReducer:function(o,e,t){var n=zn();return e=t!==void 0?t(e):e,n.memoizedState=n.baseState=e,o={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:o,lastRenderedState:e},n.queue=o,o=o.dispatch=Lw.bind(null,Ct,o),[n.memoizedState,o]},useRef:function(o){var e=zn();return o={current:o},e.memoizedState=o},useState:d0,useDebugValue:mh,useDeferredValue:function(o){return zn().memoizedState=o},useTransition:function(){var o=d0(!1),e=o[0];return o=kw.bind(null,o[1]),zn().memoizedState=o,[e,o]},useMutableSource:function(){},useSyncExternalStore:function(o,e,t){var n=Ct,r=zn();if(_t){if(t===void 0)throw Error(te(407));t=t()}else{if(t=e(),Kt===null)throw Error(te(349));Na&30||zy(n,e,t)}r.memoizedState=t;var a={value:t,getSnapshot:e};return r.queue=a,p0(Vy.bind(null,n,a,o),[o]),n.flags|=2048,_l(9,Hy.bind(null,n,a,t,e),void 0,null),t},useId:function(){var o=zn(),e=Kt.identifierPrefix;if(_t){var t=sr,n=ir;t=(n&~(1<<32-Sn(n)-1)).toString(32)+t,e=":"+e+"R"+t,t=vl++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=Dw++,e=":"+e+"r"+t.toString(32)+":";return o.memoizedState=e},unstable_isNewReconciler:!1},Ow={readContext:fn,useCallback:$y,useContext:fn,useEffect:hh,useImperativeHandle:Zy,useInsertionEffect:Xy,useLayoutEffect:Yy,useMemo:jy,useReducer:zd,useRef:qy,useState:function(){return zd(Sl)},useDebugValue:mh,useDeferredValue:function(o){var e=un();return Qy(e,zt.memoizedState,o)},useTransition:function(){var o=zd(Sl)[0],e=un().memoizedState;return[o,e]},useMutableSource:Oy,useSyncExternalStore:Uy,useId:Jy,unstable_isNewReconciler:!1},Uw={readContext:fn,useCallback:$y,useContext:fn,useEffect:hh,useImperativeHandle:Zy,useInsertionEffect:Xy,useLayoutEffect:Yy,useMemo:jy,useReducer:Hd,useRef:qy,useState:function(){return Hd(Sl)},useDebugValue:mh,useDeferredValue:function(o){var e=un();return zt===null?e.memoizedState=o:Qy(e,zt.memoizedState,o)},useTransition:function(){var o=Hd(Sl)[0],e=un().memoizedState;return[o,e]},useMutableSource:Oy,useSyncExternalStore:Uy,useId:Jy,unstable_isNewReconciler:!1};function In(o,e){if(o&&o.defaultProps){e=Et({},e),o=o.defaultProps;for(var t in o)e[t]===void 0&&(e[t]=o[t]);return e}return e}function _p(o,e,t,n){e=o.memoizedState,t=t(n,e),t=t==null?e:Et({},e,t),o.memoizedState=t,o.lanes===0&&(o.updateQueue.baseState=t)}var Tf={isMounted:function(o){return(o=o._reactInternals)?Ha(o)===o:!1},enqueueSetState:function(o,e,t){o=o._reactInternals;var n=wo(),r=Qr(o),a=lr(n,r);a.payload=e,t!=null&&(a.callback=t),e=$r(o,a,r),e!==null&&(_n(e,o,r,n),Gc(e,o,r))},enqueueReplaceState:function(o,e,t){o=o._reactInternals;var n=wo(),r=Qr(o),a=lr(n,r);a.tag=1,a.payload=e,t!=null&&(a.callback=t),e=$r(o,a,r),e!==null&&(_n(e,o,r,n),Gc(e,o,r))},enqueueForceUpdate:function(o,e){o=o._reactInternals;var t=wo(),n=Qr(o),r=lr(t,n);r.tag=2,e!=null&&(r.callback=e),e=$r(o,r,n),e!==null&&(_n(e,o,n,t),Gc(e,o,n))}};function h0(o,e,t,n,r,a,i){return o=o.stateNode,typeof o.shouldComponentUpdate=="function"?o.shouldComponentUpdate(n,a,i):e.prototype&&e.prototype.isPureReactComponent?!hl(t,n)||!hl(r,a):!0}function nv(o,e,t){var n=!1,r=ta,a=e.contextType;return typeof a=="object"&&a!==null?a=fn(a):(r=No(e)?La:mo.current,n=e.contextTypes,a=(n=n!=null)?Oi(o,r):ta),e=new e(t,a),o.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Tf,o.stateNode=e,e._reactInternals=o,n&&(o=o.stateNode,o.__reactInternalMemoizedUnmaskedChildContext=r,o.__reactInternalMemoizedMaskedChildContext=a),e}function m0(o,e,t,n){o=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,n),e.state!==o&&Tf.enqueueReplaceState(e,e.state,null)}function Mp(o,e,t,n){var r=o.stateNode;r.props=t,r.state=o.memoizedState,r.refs={},sh(o);var a=e.contextType;typeof a=="object"&&a!==null?r.context=fn(a):(a=No(e)?La:mo.current,r.context=Oi(o,a)),r.state=o.memoizedState,a=e.getDerivedStateFromProps,typeof a=="function"&&(_p(o,e,a,t),r.state=o.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Tf.enqueueReplaceState(r,r.state,null),df(o,t,r,n),r.state=o.memoizedState),typeof r.componentDidMount=="function"&&(o.flags|=4194308)}function Vi(o,e){try{var t="",n=e;do t+=mM(n),n=n.return;while(n);var r=t}catch(a){r=`
Error generating stack: `+a.message+`
`+a.stack}return{value:o,source:e,stack:r,digest:null}}function Vd(o,e,t){return{value:o,source:null,stack:t??null,digest:e??null}}function wp(o,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var zw=typeof WeakMap=="function"?WeakMap:Map;function rv(o,e,t){t=lr(-1,t),t.tag=3,t.payload={element:null};var n=e.value;return t.callback=function(){gf||(gf=!0,kp=n),wp(o,e)},t}function av(o,e,t){t=lr(-1,t),t.tag=3;var n=o.type.getDerivedStateFromError;if(typeof n=="function"){var r=e.value;t.payload=function(){return n(r)},t.callback=function(){wp(o,e)}}var a=o.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(t.callback=function(){wp(o,e),typeof n!="function"&&(jr===null?jr=new Set([this]):jr.add(this));var i=e.stack;this.componentDidCatch(e.value,{componentStack:i!==null?i:""})}),t}function x0(o,e,t){var n=o.pingCache;if(n===null){n=o.pingCache=new zw;var r=new Set;n.set(e,r)}else r=n.get(e),r===void 0&&(r=new Set,n.set(e,r));r.has(t)||(r.add(t),o=eb.bind(null,o,e,t),e.then(o,o))}function g0(o){do{var e;if((e=o.tag===13)&&(e=o.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return o;o=o.return}while(o!==null);return null}function I0(o,e,t,n,r){return o.mode&1?(o.flags|=65536,o.lanes=r,o):(o===e?o.flags|=65536:(o.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=lr(-1,1),e.tag=2,$r(t,e,1))),t.lanes|=1),o)}var Hw=pr.ReactCurrentOwner,Lo=!1;function Mo(o,e,t,n){e.child=o===null?ky(e,null,t,n):zi(e,o.child,t,n)}function y0(o,e,t,n,r){t=t.render;var a=e.ref;return Li(e,r),n=dh(o,e,t,n,a,r),t=ph(),o!==null&&!Lo?(e.updateQueue=o.updateQueue,e.flags&=-2053,o.lanes&=~r,dr(o,e,r)):(_t&&t&&eh(e),e.flags|=1,Mo(o,e,n,r),e.child)}function v0(o,e,t,n,r){if(o===null){var a=t.type;return typeof a=="function"&&!Mh(a)&&a.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=a,iv(o,e,a,n,r)):(o=Zc(t.type,null,n,e,e.mode,r),o.ref=e.ref,o.return=e,e.child=o)}if(a=o.child,!(o.lanes&r)){var i=a.memoizedProps;if(t=t.compare,t=t!==null?t:hl,t(i,n)&&o.ref===e.ref)return dr(o,e,r)}return e.flags|=1,o=Jr(a,n),o.ref=e.ref,o.return=e,e.child=o}function iv(o,e,t,n,r){if(o!==null){var a=o.memoizedProps;if(hl(a,n)&&o.ref===e.ref)if(Lo=!1,e.pendingProps=n=a,(o.lanes&r)!==0)o.flags&131072&&(Lo=!0);else return e.lanes=o.lanes,dr(o,e,r)}return bp(o,e,t,n,r)}function sv(o,e,t){var n=e.pendingProps,r=n.children,a=o!==null?o.memoizedState:null;if(n.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},mt(Fi,qo),qo|=t;else{if(!(t&1073741824))return o=a!==null?a.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:o,cachePool:null,transitions:null},e.updateQueue=null,mt(Fi,qo),qo|=o,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=a!==null?a.baseLanes:t,mt(Fi,qo),qo|=n}else a!==null?(n=a.baseLanes|t,e.memoizedState=null):n=t,mt(Fi,qo),qo|=n;return Mo(o,e,r,t),e.child}function lv(o,e){var t=e.ref;(o===null&&t!==null||o!==null&&o.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function bp(o,e,t,n,r){var a=No(t)?La:mo.current;return a=Oi(e,a),Li(e,r),t=dh(o,e,t,n,a,r),n=ph(),o!==null&&!Lo?(e.updateQueue=o.updateQueue,e.flags&=-2053,o.lanes&=~r,dr(o,e,r)):(_t&&n&&eh(e),e.flags|=1,Mo(o,e,t,r),e.child)}function S0(o,e,t,n,r){if(No(t)){var a=!0;sf(e)}else a=!1;if(Li(e,r),e.stateNode===null)Xc(o,e),nv(e,t,n),Mp(e,t,n,r),n=!0;else if(o===null){var i=e.stateNode,s=e.memoizedProps;i.props=s;var l=i.context,c=t.contextType;typeof c=="object"&&c!==null?c=fn(c):(c=No(t)?La:mo.current,c=Oi(e,c));var f=t.getDerivedStateFromProps,d=typeof f=="function"||typeof i.getSnapshotBeforeUpdate=="function";d||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==n||l!==c)&&m0(e,i,n,c),Hr=!1;var p=e.memoizedState;i.state=p,df(e,n,i,r),l=e.memoizedState,s!==n||p!==l||Bo.current||Hr?(typeof f=="function"&&(_p(e,t,f,n),l=e.memoizedState),(s=Hr||h0(e,t,s,n,p,l,c))?(d||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(e.flags|=4194308)):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=l),i.props=n,i.state=l,i.context=c,n=s):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{i=e.stateNode,By(o,e),s=e.memoizedProps,c=e.type===e.elementType?s:In(e.type,s),i.props=c,d=e.pendingProps,p=i.context,l=t.contextType,typeof l=="object"&&l!==null?l=fn(l):(l=No(t)?La:mo.current,l=Oi(e,l));var h=t.getDerivedStateFromProps;(f=typeof h=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==d||p!==l)&&m0(e,i,n,l),Hr=!1,p=e.memoizedState,i.state=p,df(e,n,i,r);var x=e.memoizedState;s!==d||p!==x||Bo.current||Hr?(typeof h=="function"&&(_p(e,t,h,n),x=e.memoizedState),(c=Hr||h0(e,t,c,n,p,x,l)||!1)?(f||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(n,x,l),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(n,x,l)),typeof i.componentDidUpdate=="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===o.memoizedProps&&p===o.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===o.memoizedProps&&p===o.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=x),i.props=n,i.state=x,i.context=l,n=c):(typeof i.componentDidUpdate!="function"||s===o.memoizedProps&&p===o.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===o.memoizedProps&&p===o.memoizedState||(e.flags|=1024),n=!1)}return Cp(o,e,t,n,a,r)}function Cp(o,e,t,n,r,a){lv(o,e);var i=(e.flags&128)!==0;if(!n&&!i)return r&&i0(e,t,!1),dr(o,e,a);n=e.stateNode,Hw.current=e;var s=i&&typeof t.getDerivedStateFromError!="function"?null:n.render();return e.flags|=1,o!==null&&i?(e.child=zi(e,o.child,null,a),e.child=zi(e,null,s,a)):Mo(o,e,s,a),e.memoizedState=n.state,r&&i0(e,t,!0),e.child}function cv(o){var e=o.stateNode;e.pendingContext?a0(o,e.pendingContext,e.pendingContext!==e.context):e.context&&a0(o,e.context,!1),lh(o,e.containerInfo)}function _0(o,e,t,n,r){return Ui(),oh(r),e.flags|=256,Mo(o,e,t,n),e.child}var Ep={dehydrated:null,treeContext:null,retryLane:0};function Tp(o){return{baseLanes:o,cachePool:null,transitions:null}}function fv(o,e,t){var n=e.pendingProps,r=bt.current,a=!1,i=(e.flags&128)!==0,s;if((s=i)||(s=o!==null&&o.memoizedState===null?!1:(r&2)!==0),s?(a=!0,e.flags&=-129):(o===null||o.memoizedState!==null)&&(r|=1),mt(bt,r&1),o===null)return vp(e),o=e.memoizedState,o!==null&&(o=o.dehydrated,o!==null)?(e.mode&1?o.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(i=n.children,o=n.fallback,a?(n=e.mode,a=e.child,i={mode:"hidden",children:i},!(n&1)&&a!==null?(a.childLanes=0,a.pendingProps=i):a=Rf(i,n,0,null),o=ka(o,n,t,null),a.return=e,o.return=e,a.sibling=o,e.child=a,e.child.memoizedState=Tp(t),e.memoizedState=Ep,o):xh(e,i));if(r=o.memoizedState,r!==null&&(s=r.dehydrated,s!==null))return Vw(o,e,i,n,s,r,t);if(a){a=n.fallback,i=e.mode,r=o.child,s=r.sibling;var l={mode:"hidden",children:n.children};return!(i&1)&&e.child!==r?(n=e.child,n.childLanes=0,n.pendingProps=l,e.deletions=null):(n=Jr(r,l),n.subtreeFlags=r.subtreeFlags&14680064),s!==null?a=Jr(s,a):(a=ka(a,i,t,null),a.flags|=2),a.return=e,n.return=e,n.sibling=a,e.child=n,n=a,a=e.child,i=o.child.memoizedState,i=i===null?Tp(t):{baseLanes:i.baseLanes|t,cachePool:null,transitions:i.transitions},a.memoizedState=i,a.childLanes=o.childLanes&~t,e.memoizedState=Ep,n}return a=o.child,o=a.sibling,n=Jr(a,{mode:"visible",children:n.children}),!(e.mode&1)&&(n.lanes=t),n.return=e,n.sibling=null,o!==null&&(t=e.deletions,t===null?(e.deletions=[o],e.flags|=16):t.push(o)),e.child=n,e.memoizedState=null,n}function xh(o,e){return e=Rf({mode:"visible",children:e},o.mode,0,null),e.return=o,o.child=e}function Nc(o,e,t,n){return n!==null&&oh(n),zi(e,o.child,null,t),o=xh(e,e.pendingProps.children),o.flags|=2,e.memoizedState=null,o}function Vw(o,e,t,n,r,a,i){if(t)return e.flags&256?(e.flags&=-257,n=Vd(Error(te(422))),Nc(o,e,i,n)):e.memoizedState!==null?(e.child=o.child,e.flags|=128,null):(a=n.fallback,r=e.mode,n=Rf({mode:"visible",children:n.children},r,0,null),a=ka(a,r,i,null),a.flags|=2,n.return=e,a.return=e,n.sibling=a,e.child=n,e.mode&1&&zi(e,o.child,null,i),e.child.memoizedState=Tp(i),e.memoizedState=Ep,a);if(!(e.mode&1))return Nc(o,e,i,null);if(r.data==="$!"){if(n=r.nextSibling&&r.nextSibling.dataset,n)var s=n.dgst;return n=s,a=Error(te(419)),n=Vd(a,n,void 0),Nc(o,e,i,n)}if(s=(i&o.childLanes)!==0,Lo||s){if(n=Kt,n!==null){switch(i&-i){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(n.suspendedLanes|i)?0:r,r!==0&&r!==a.retryLane&&(a.retryLane=r,ur(o,r),_n(n,o,r,-1))}return _h(),n=Vd(Error(te(421))),Nc(o,e,i,n)}return r.data==="$?"?(e.flags|=128,e.child=o.child,e=tb.bind(null,o),r._reactRetry=e,null):(o=a.treeContext,Xo=Zr(r.nextSibling),Yo=e,_t=!0,vn=null,o!==null&&(an[sn++]=ir,an[sn++]=sr,an[sn++]=Ba,ir=o.id,sr=o.overflow,Ba=e),e=xh(e,n.children),e.flags|=4096,e)}function M0(o,e,t){o.lanes|=e;var n=o.alternate;n!==null&&(n.lanes|=e),Sp(o.return,e,t)}function Gd(o,e,t,n,r){var a=o.memoizedState;a===null?o.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:t,tailMode:r}:(a.isBackwards=e,a.rendering=null,a.renderingStartTime=0,a.last=n,a.tail=t,a.tailMode=r)}function uv(o,e,t){var n=e.pendingProps,r=n.revealOrder,a=n.tail;if(Mo(o,e,n.children,t),n=bt.current,n&2)n=n&1|2,e.flags|=128;else{if(o!==null&&o.flags&128)e:for(o=e.child;o!==null;){if(o.tag===13)o.memoizedState!==null&&M0(o,t,e);else if(o.tag===19)M0(o,t,e);else if(o.child!==null){o.child.return=o,o=o.child;continue}if(o===e)break e;for(;o.sibling===null;){if(o.return===null||o.return===e)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}n&=1}if(mt(bt,n),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)o=t.alternate,o!==null&&pf(o)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Gd(e,!1,r,t,a);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(o=r.alternate,o!==null&&pf(o)===null){e.child=r;break}o=r.sibling,r.sibling=t,t=r,r=o}Gd(e,!0,t,null,a);break;case"together":Gd(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Xc(o,e){!(e.mode&1)&&o!==null&&(o.alternate=null,e.alternate=null,e.flags|=2)}function dr(o,e,t){if(o!==null&&(e.dependencies=o.dependencies),Oa|=e.lanes,!(t&e.childLanes))return null;if(o!==null&&e.child!==o.child)throw Error(te(153));if(e.child!==null){for(o=e.child,t=Jr(o,o.pendingProps),e.child=t,t.return=e;o.sibling!==null;)o=o.sibling,t=t.sibling=Jr(o,o.pendingProps),t.return=e;t.sibling=null}return e.child}function Gw(o,e,t){switch(e.tag){case 3:cv(e),Ui();break;case 5:Ny(e);break;case 1:No(e.type)&&sf(e);break;case 4:lh(e,e.stateNode.containerInfo);break;case 10:var n=e.type._context,r=e.memoizedProps.value;mt(ff,n._currentValue),n._currentValue=r;break;case 13:if(n=e.memoizedState,n!==null)return n.dehydrated!==null?(mt(bt,bt.current&1),e.flags|=128,null):t&e.child.childLanes?fv(o,e,t):(mt(bt,bt.current&1),o=dr(o,e,t),o!==null?o.sibling:null);mt(bt,bt.current&1);break;case 19:if(n=(t&e.childLanes)!==0,o.flags&128){if(n)return uv(o,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),mt(bt,bt.current),n)break;return null;case 22:case 23:return e.lanes=0,sv(o,e,t)}return dr(o,e,t)}var dv,Ap,pv,hv;dv=function(o,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)o.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Ap=function(){};pv=function(o,e,t,n){var r=o.memoizedProps;if(r!==n){o=e.stateNode,Pa(Gn.current);var a=null;switch(t){case"input":r=jd(o,r),n=jd(o,n),a=[];break;case"select":r=Et({},r,{value:void 0}),n=Et({},n,{value:void 0}),a=[];break;case"textarea":r=ep(o,r),n=ep(o,n),a=[];break;default:typeof r.onClick!="function"&&typeof n.onClick=="function"&&(o.onclick=rf)}op(t,n);var i;t=null;for(c in r)if(!n.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var s=r[c];for(i in s)s.hasOwnProperty(i)&&(t||(t={}),t[i]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(sl.hasOwnProperty(c)?a||(a=[]):(a=a||[]).push(c,null));for(c in n){var l=n[c];if(s=r?.[c],n.hasOwnProperty(c)&&l!==s&&(l!=null||s!=null))if(c==="style")if(s){for(i in s)!s.hasOwnProperty(i)||l&&l.hasOwnProperty(i)||(t||(t={}),t[i]="");for(i in l)l.hasOwnProperty(i)&&s[i]!==l[i]&&(t||(t={}),t[i]=l[i])}else t||(a||(a=[]),a.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,s=s?s.__html:void 0,l!=null&&s!==l&&(a=a||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(a=a||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(sl.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&vt("scroll",o),a||s===l||(a=[])):(a=a||[]).push(c,l))}t&&(a=a||[]).push("style",t);var c=a;(e.updateQueue=c)&&(e.flags|=4)}};hv=function(o,e,t,n){t!==n&&(e.flags|=4)};function qs(o,e){if(!_t)switch(o.tailMode){case"hidden":e=o.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?o.tail=null:t.sibling=null;break;case"collapsed":t=o.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e||o.tail===null?o.tail=null:o.tail.sibling=null:n.sibling=null}}function po(o){var e=o.alternate!==null&&o.alternate.child===o.child,t=0,n=0;if(e)for(var r=o.child;r!==null;)t|=r.lanes|r.childLanes,n|=r.subtreeFlags&14680064,n|=r.flags&14680064,r.return=o,r=r.sibling;else for(r=o.child;r!==null;)t|=r.lanes|r.childLanes,n|=r.subtreeFlags,n|=r.flags,r.return=o,r=r.sibling;return o.subtreeFlags|=n,o.childLanes=t,e}function Ww(o,e,t){var n=e.pendingProps;switch(th(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return po(e),null;case 1:return No(e.type)&&af(),po(e),null;case 3:return n=e.stateNode,Hi(),St(Bo),St(mo),fh(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(o===null||o.child===null)&&(Lc(e)?e.flags|=4:o===null||o.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,vn!==null&&(Np(vn),vn=null))),Ap(o,e),po(e),null;case 5:ch(e);var r=Pa(yl.current);if(t=e.type,o!==null&&e.stateNode!=null)pv(o,e,t,n,r),o.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!n){if(e.stateNode===null)throw Error(te(166));return po(e),null}if(o=Pa(Gn.current),Lc(e)){n=e.stateNode,t=e.type;var a=e.memoizedProps;switch(n[Hn]=e,n[gl]=a,o=(e.mode&1)!==0,t){case"dialog":vt("cancel",n),vt("close",n);break;case"iframe":case"object":case"embed":vt("load",n);break;case"video":case"audio":for(r=0;r<js.length;r++)vt(js[r],n);break;case"source":vt("error",n);break;case"img":case"image":case"link":vt("error",n),vt("load",n);break;case"details":vt("toggle",n);break;case"input":RI(n,a),vt("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!a.multiple},vt("invalid",n);break;case"textarea":DI(n,a),vt("invalid",n)}op(t,a),r=null;for(var i in a)if(a.hasOwnProperty(i)){var s=a[i];i==="children"?typeof s=="string"?n.textContent!==s&&(a.suppressHydrationWarning!==!0&&kc(n.textContent,s,o),r=["children",s]):typeof s=="number"&&n.textContent!==""+s&&(a.suppressHydrationWarning!==!0&&kc(n.textContent,s,o),r=["children",""+s]):sl.hasOwnProperty(i)&&s!=null&&i==="onScroll"&&vt("scroll",n)}switch(t){case"input":_c(n),PI(n,a,!0);break;case"textarea":_c(n),kI(n);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(n.onclick=rf)}n=r,e.updateQueue=n,n!==null&&(e.flags|=4)}else{i=r.nodeType===9?r:r.ownerDocument,o==="http://www.w3.org/1999/xhtml"&&(o=V0(t)),o==="http://www.w3.org/1999/xhtml"?t==="script"?(o=i.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild)):typeof n.is=="string"?o=i.createElement(t,{is:n.is}):(o=i.createElement(t),t==="select"&&(i=o,n.multiple?i.multiple=!0:n.size&&(i.size=n.size))):o=i.createElementNS(o,t),o[Hn]=e,o[gl]=n,dv(o,e,!1,!1),e.stateNode=o;e:{switch(i=np(t,n),t){case"dialog":vt("cancel",o),vt("close",o),r=n;break;case"iframe":case"object":case"embed":vt("load",o),r=n;break;case"video":case"audio":for(r=0;r<js.length;r++)vt(js[r],o);r=n;break;case"source":vt("error",o),r=n;break;case"img":case"image":case"link":vt("error",o),vt("load",o),r=n;break;case"details":vt("toggle",o),r=n;break;case"input":RI(o,n),r=jd(o,n),vt("invalid",o);break;case"option":r=n;break;case"select":o._wrapperState={wasMultiple:!!n.multiple},r=Et({},n,{value:void 0}),vt("invalid",o);break;case"textarea":DI(o,n),r=ep(o,n),vt("invalid",o);break;default:r=n}op(t,r),s=r;for(a in s)if(s.hasOwnProperty(a)){var l=s[a];a==="style"?q0(o,l):a==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&G0(o,l)):a==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&ll(o,l):typeof l=="number"&&ll(o,""+l):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(sl.hasOwnProperty(a)?l!=null&&a==="onScroll"&&vt("scroll",o):l!=null&&zp(o,a,l,i))}switch(t){case"input":_c(o),PI(o,n,!1);break;case"textarea":_c(o),kI(o);break;case"option":n.value!=null&&o.setAttribute("value",""+ea(n.value));break;case"select":o.multiple=!!n.multiple,a=n.value,a!=null?Ri(o,!!n.multiple,a,!1):n.defaultValue!=null&&Ri(o,!!n.multiple,n.defaultValue,!0);break;default:typeof r.onClick=="function"&&(o.onclick=rf)}switch(t){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return po(e),null;case 6:if(o&&e.stateNode!=null)hv(o,e,o.memoizedProps,n);else{if(typeof n!="string"&&e.stateNode===null)throw Error(te(166));if(t=Pa(yl.current),Pa(Gn.current),Lc(e)){if(n=e.stateNode,t=e.memoizedProps,n[Hn]=e,(a=n.nodeValue!==t)&&(o=Yo,o!==null))switch(o.tag){case 3:kc(n.nodeValue,t,(o.mode&1)!==0);break;case 5:o.memoizedProps.suppressHydrationWarning!==!0&&kc(n.nodeValue,t,(o.mode&1)!==0)}a&&(e.flags|=4)}else n=(t.nodeType===9?t:t.ownerDocument).createTextNode(n),n[Hn]=e,e.stateNode=n}return po(e),null;case 13:if(St(bt),n=e.memoizedState,o===null||o.memoizedState!==null&&o.memoizedState.dehydrated!==null){if(_t&&Xo!==null&&e.mode&1&&!(e.flags&128))Py(),Ui(),e.flags|=98560,a=!1;else if(a=Lc(e),n!==null&&n.dehydrated!==null){if(o===null){if(!a)throw Error(te(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(te(317));a[Hn]=e}else Ui(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;po(e),a=!1}else vn!==null&&(Np(vn),vn=null),a=!0;if(!a)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(n=n!==null,n!==(o!==null&&o.memoizedState!==null)&&n&&(e.child.flags|=8192,e.mode&1&&(o===null||bt.current&1?Ht===0&&(Ht=3):_h())),e.updateQueue!==null&&(e.flags|=4),po(e),null);case 4:return Hi(),Ap(o,e),o===null&&ml(e.stateNode.containerInfo),po(e),null;case 10:return ah(e.type._context),po(e),null;case 17:return No(e.type)&&af(),po(e),null;case 19:if(St(bt),a=e.memoizedState,a===null)return po(e),null;if(n=(e.flags&128)!==0,i=a.rendering,i===null)if(n)qs(a,!1);else{if(Ht!==0||o!==null&&o.flags&128)for(o=e.child;o!==null;){if(i=pf(o),i!==null){for(e.flags|=128,qs(a,!1),n=i.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),e.subtreeFlags=0,n=t,t=e.child;t!==null;)a=t,o=n,a.flags&=14680066,i=a.alternate,i===null?(a.childLanes=0,a.lanes=o,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=i.childLanes,a.lanes=i.lanes,a.child=i.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=i.memoizedProps,a.memoizedState=i.memoizedState,a.updateQueue=i.updateQueue,a.type=i.type,o=i.dependencies,a.dependencies=o===null?null:{lanes:o.lanes,firstContext:o.firstContext}),t=t.sibling;return mt(bt,bt.current&1|2),e.child}o=o.sibling}a.tail!==null&&kt()>Gi&&(e.flags|=128,n=!0,qs(a,!1),e.lanes=4194304)}else{if(!n)if(o=pf(i),o!==null){if(e.flags|=128,n=!0,t=o.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),qs(a,!0),a.tail===null&&a.tailMode==="hidden"&&!i.alternate&&!_t)return po(e),null}else 2*kt()-a.renderingStartTime>Gi&&t!==1073741824&&(e.flags|=128,n=!0,qs(a,!1),e.lanes=4194304);a.isBackwards?(i.sibling=e.child,e.child=i):(t=a.last,t!==null?t.sibling=i:e.child=i,a.last=i)}return a.tail!==null?(e=a.tail,a.rendering=e,a.tail=e.sibling,a.renderingStartTime=kt(),e.sibling=null,t=bt.current,mt(bt,n?t&1|2:t&1),e):(po(e),null);case 22:case 23:return Sh(),n=e.memoizedState!==null,o!==null&&o.memoizedState!==null!==n&&(e.flags|=8192),n&&e.mode&1?qo&1073741824&&(po(e),e.subtreeFlags&6&&(e.flags|=8192)):po(e),null;case 24:return null;case 25:return null}throw Error(te(156,e.tag))}function qw(o,e){switch(th(e),e.tag){case 1:return No(e.type)&&af(),o=e.flags,o&65536?(e.flags=o&-65537|128,e):null;case 3:return Hi(),St(Bo),St(mo),fh(),o=e.flags,o&65536&&!(o&128)?(e.flags=o&-65537|128,e):null;case 5:return ch(e),null;case 13:if(St(bt),o=e.memoizedState,o!==null&&o.dehydrated!==null){if(e.alternate===null)throw Error(te(340));Ui()}return o=e.flags,o&65536?(e.flags=o&-65537|128,e):null;case 19:return St(bt),null;case 4:return Hi(),null;case 10:return ah(e.type._context),null;case 22:case 23:return Sh(),null;case 24:return null;default:return null}}var Oc=!1,ho=!1,Xw=typeof WeakSet=="function"?WeakSet:Set,he=null;function Ai(o,e){var t=o.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(n){Ft(o,e,n)}else t.current=null}function Fp(o,e,t){try{t()}catch(n){Ft(o,e,n)}}var w0=!1;function Yw(o,e){if(pp=tf,o=yy(),Jp(o)){if("selectionStart"in o)var t={start:o.selectionStart,end:o.selectionEnd};else e:{t=(t=o.ownerDocument)&&t.defaultView||window;var n=t.getSelection&&t.getSelection();if(n&&n.rangeCount!==0){t=n.anchorNode;var r=n.anchorOffset,a=n.focusNode;n=n.focusOffset;try{t.nodeType,a.nodeType}catch{t=null;break e}var i=0,s=-1,l=-1,c=0,f=0,d=o,p=null;t:for(;;){for(var h;d!==t||r!==0&&d.nodeType!==3||(s=i+r),d!==a||n!==0&&d.nodeType!==3||(l=i+n),d.nodeType===3&&(i+=d.nodeValue.length),(h=d.firstChild)!==null;)p=d,d=h;for(;;){if(d===o)break t;if(p===t&&++c===r&&(s=i),p===a&&++f===n&&(l=i),(h=d.nextSibling)!==null)break;d=p,p=d.parentNode}d=h}t=s===-1||l===-1?null:{start:s,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(hp={focusedElem:o,selectionRange:t},tf=!1,he=e;he!==null;)if(e=he,o=e.child,(e.subtreeFlags&1028)!==0&&o!==null)o.return=e,he=o;else for(;he!==null;){e=he;try{var x=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var m=x.memoizedProps,I=x.memoizedState,u=e.stateNode,g=u.getSnapshotBeforeUpdate(e.elementType===e.type?m:In(e.type,m),I);u.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(te(163))}}catch(v){Ft(e,e.return,v)}if(o=e.sibling,o!==null){o.return=e.return,he=o;break}he=e.return}return x=w0,w0=!1,x}function rl(o,e,t){var n=e.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var r=n=n.next;do{if((r.tag&o)===o){var a=r.destroy;r.destroy=void 0,a!==void 0&&Fp(e,t,a)}r=r.next}while(r!==n)}}function Af(o,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&o)===o){var n=t.create;t.destroy=n()}t=t.next}while(t!==e)}}function Rp(o){var e=o.ref;if(e!==null){var t=o.stateNode;switch(o.tag){case 5:o=t;break;default:o=t}typeof e=="function"?e(o):e.current=o}}function mv(o){var e=o.alternate;e!==null&&(o.alternate=null,mv(e)),o.child=null,o.deletions=null,o.sibling=null,o.tag===5&&(e=o.stateNode,e!==null&&(delete e[Hn],delete e[gl],delete e[gp],delete e[Aw],delete e[Fw])),o.stateNode=null,o.return=null,o.dependencies=null,o.memoizedProps=null,o.memoizedState=null,o.pendingProps=null,o.stateNode=null,o.updateQueue=null}function xv(o){return o.tag===5||o.tag===3||o.tag===4}function b0(o){e:for(;;){for(;o.sibling===null;){if(o.return===null||xv(o.return))return null;o=o.return}for(o.sibling.return=o.return,o=o.sibling;o.tag!==5&&o.tag!==6&&o.tag!==18;){if(o.flags&2||o.child===null||o.tag===4)continue e;o.child.return=o,o=o.child}if(!(o.flags&2))return o.stateNode}}function Pp(o,e,t){var n=o.tag;if(n===5||n===6)o=o.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(o,e):t.insertBefore(o,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(o,t)):(e=t,e.appendChild(o)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=rf));else if(n!==4&&(o=o.child,o!==null))for(Pp(o,e,t),o=o.sibling;o!==null;)Pp(o,e,t),o=o.sibling}function Dp(o,e,t){var n=o.tag;if(n===5||n===6)o=o.stateNode,e?t.insertBefore(o,e):t.appendChild(o);else if(n!==4&&(o=o.child,o!==null))for(Dp(o,e,t),o=o.sibling;o!==null;)Dp(o,e,t),o=o.sibling}var Jt=null,yn=!1;function Ur(o,e,t){for(t=t.child;t!==null;)gv(o,e,t),t=t.sibling}function gv(o,e,t){if(Vn&&typeof Vn.onCommitFiberUnmount=="function")try{Vn.onCommitFiberUnmount(Sf,t)}catch{}switch(t.tag){case 5:ho||Ai(t,e);case 6:var n=Jt,r=yn;Jt=null,Ur(o,e,t),Jt=n,yn=r,Jt!==null&&(yn?(o=Jt,t=t.stateNode,o.nodeType===8?o.parentNode.removeChild(t):o.removeChild(t)):Jt.removeChild(t.stateNode));break;case 18:Jt!==null&&(yn?(o=Jt,t=t.stateNode,o.nodeType===8?Bd(o.parentNode,t):o.nodeType===1&&Bd(o,t),dl(o)):Bd(Jt,t.stateNode));break;case 4:n=Jt,r=yn,Jt=t.stateNode.containerInfo,yn=!0,Ur(o,e,t),Jt=n,yn=r;break;case 0:case 11:case 14:case 15:if(!ho&&(n=t.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){r=n=n.next;do{var a=r,i=a.destroy;a=a.tag,i!==void 0&&(a&2||a&4)&&Fp(t,e,i),r=r.next}while(r!==n)}Ur(o,e,t);break;case 1:if(!ho&&(Ai(t,e),n=t.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=t.memoizedProps,n.state=t.memoizedState,n.componentWillUnmount()}catch(s){Ft(t,e,s)}Ur(o,e,t);break;case 21:Ur(o,e,t);break;case 22:t.mode&1?(ho=(n=ho)||t.memoizedState!==null,Ur(o,e,t),ho=n):Ur(o,e,t);break;default:Ur(o,e,t)}}function C0(o){var e=o.updateQueue;if(e!==null){o.updateQueue=null;var t=o.stateNode;t===null&&(t=o.stateNode=new Xw),e.forEach(function(n){var r=ob.bind(null,o,n);t.has(n)||(t.add(n),n.then(r,r))})}}function gn(o,e){var t=e.deletions;if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];try{var a=o,i=e,s=i;e:for(;s!==null;){switch(s.tag){case 5:Jt=s.stateNode,yn=!1;break e;case 3:Jt=s.stateNode.containerInfo,yn=!0;break e;case 4:Jt=s.stateNode.containerInfo,yn=!0;break e}s=s.return}if(Jt===null)throw Error(te(160));gv(a,i,r),Jt=null,yn=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Ft(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Iv(e,o),e=e.sibling}function Iv(o,e){var t=o.alternate,n=o.flags;switch(o.tag){case 0:case 11:case 14:case 15:if(gn(e,o),Un(o),n&4){try{rl(3,o,o.return),Af(3,o)}catch(m){Ft(o,o.return,m)}try{rl(5,o,o.return)}catch(m){Ft(o,o.return,m)}}break;case 1:gn(e,o),Un(o),n&512&&t!==null&&Ai(t,t.return);break;case 5:if(gn(e,o),Un(o),n&512&&t!==null&&Ai(t,t.return),o.flags&32){var r=o.stateNode;try{ll(r,"")}catch(m){Ft(o,o.return,m)}}if(n&4&&(r=o.stateNode,r!=null)){var a=o.memoizedProps,i=t!==null?t.memoizedProps:a,s=o.type,l=o.updateQueue;if(o.updateQueue=null,l!==null)try{s==="input"&&a.type==="radio"&&a.name!=null&&z0(r,a),np(s,i);var c=np(s,a);for(i=0;i<l.length;i+=2){var f=l[i],d=l[i+1];f==="style"?q0(r,d):f==="dangerouslySetInnerHTML"?G0(r,d):f==="children"?ll(r,d):zp(r,f,d,c)}switch(s){case"input":Qd(r,a);break;case"textarea":H0(r,a);break;case"select":var p=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!a.multiple;var h=a.value;h!=null?Ri(r,!!a.multiple,h,!1):p!==!!a.multiple&&(a.defaultValue!=null?Ri(r,!!a.multiple,a.defaultValue,!0):Ri(r,!!a.multiple,a.multiple?[]:"",!1))}r[gl]=a}catch(m){Ft(o,o.return,m)}}break;case 6:if(gn(e,o),Un(o),n&4){if(o.stateNode===null)throw Error(te(162));r=o.stateNode,a=o.memoizedProps;try{r.nodeValue=a}catch(m){Ft(o,o.return,m)}}break;case 3:if(gn(e,o),Un(o),n&4&&t!==null&&t.memoizedState.isDehydrated)try{dl(e.containerInfo)}catch(m){Ft(o,o.return,m)}break;case 4:gn(e,o),Un(o);break;case 13:gn(e,o),Un(o),r=o.child,r.flags&8192&&(a=r.memoizedState!==null,r.stateNode.isHidden=a,!a||r.alternate!==null&&r.alternate.memoizedState!==null||(yh=kt())),n&4&&C0(o);break;case 22:if(f=t!==null&&t.memoizedState!==null,o.mode&1?(ho=(c=ho)||f,gn(e,o),ho=c):gn(e,o),Un(o),n&8192){if(c=o.memoizedState!==null,(o.stateNode.isHidden=c)&&!f&&o.mode&1)for(he=o,f=o.child;f!==null;){for(d=he=f;he!==null;){switch(p=he,h=p.child,p.tag){case 0:case 11:case 14:case 15:rl(4,p,p.return);break;case 1:Ai(p,p.return);var x=p.stateNode;if(typeof x.componentWillUnmount=="function"){n=p,t=p.return;try{e=n,x.props=e.memoizedProps,x.state=e.memoizedState,x.componentWillUnmount()}catch(m){Ft(n,t,m)}}break;case 5:Ai(p,p.return);break;case 22:if(p.memoizedState!==null){T0(d);continue}}h!==null?(h.return=p,he=h):T0(d)}f=f.sibling}e:for(f=null,d=o;;){if(d.tag===5){if(f===null){f=d;try{r=d.stateNode,c?(a=r.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(s=d.stateNode,l=d.memoizedProps.style,i=l!=null&&l.hasOwnProperty("display")?l.display:null,s.style.display=W0("display",i))}catch(m){Ft(o,o.return,m)}}}else if(d.tag===6){if(f===null)try{d.stateNode.nodeValue=c?"":d.memoizedProps}catch(m){Ft(o,o.return,m)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===o)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===o)break e;for(;d.sibling===null;){if(d.return===null||d.return===o)break e;f===d&&(f=null),d=d.return}f===d&&(f=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:gn(e,o),Un(o),n&4&&C0(o);break;case 21:break;default:gn(e,o),Un(o)}}function Un(o){var e=o.flags;if(e&2){try{e:{for(var t=o.return;t!==null;){if(xv(t)){var n=t;break e}t=t.return}throw Error(te(160))}switch(n.tag){case 5:var r=n.stateNode;n.flags&32&&(ll(r,""),n.flags&=-33);var a=b0(o);Dp(o,a,r);break;case 3:case 4:var i=n.stateNode.containerInfo,s=b0(o);Pp(o,s,i);break;default:throw Error(te(161))}}catch(l){Ft(o,o.return,l)}o.flags&=-3}e&4096&&(o.flags&=-4097)}function Kw(o,e,t){he=o,yv(o,e,t)}function yv(o,e,t){for(var n=(o.mode&1)!==0;he!==null;){var r=he,a=r.child;if(r.tag===22&&n){var i=r.memoizedState!==null||Oc;if(!i){var s=r.alternate,l=s!==null&&s.memoizedState!==null||ho;s=Oc;var c=ho;if(Oc=i,(ho=l)&&!c)for(he=r;he!==null;)i=he,l=i.child,i.tag===22&&i.memoizedState!==null?A0(r):l!==null?(l.return=i,he=l):A0(r);for(;a!==null;)he=a,yv(a,e,t),a=a.sibling;he=r,Oc=s,ho=c}E0(o,e,t)}else r.subtreeFlags&8772&&a!==null?(a.return=r,he=a):E0(o,e,t)}}function E0(o){for(;he!==null;){var e=he;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:ho||Af(5,e);break;case 1:var n=e.stateNode;if(e.flags&4&&!ho)if(t===null)n.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:In(e.type,t.memoizedProps);n.componentDidUpdate(r,t.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var a=e.updateQueue;a!==null&&u0(e,a,n);break;case 3:var i=e.updateQueue;if(i!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}u0(e,i,t)}break;case 5:var s=e.stateNode;if(t===null&&e.flags&4){t=s;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var f=c.memoizedState;if(f!==null){var d=f.dehydrated;d!==null&&dl(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(te(163))}ho||e.flags&512&&Rp(e)}catch(p){Ft(e,e.return,p)}}if(e===o){he=null;break}if(t=e.sibling,t!==null){t.return=e.return,he=t;break}he=e.return}}function T0(o){for(;he!==null;){var e=he;if(e===o){he=null;break}var t=e.sibling;if(t!==null){t.return=e.return,he=t;break}he=e.return}}function A0(o){for(;he!==null;){var e=he;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Af(4,e)}catch(l){Ft(e,t,l)}break;case 1:var n=e.stateNode;if(typeof n.componentDidMount=="function"){var r=e.return;try{n.componentDidMount()}catch(l){Ft(e,r,l)}}var a=e.return;try{Rp(e)}catch(l){Ft(e,a,l)}break;case 5:var i=e.return;try{Rp(e)}catch(l){Ft(e,i,l)}}}catch(l){Ft(e,e.return,l)}if(e===o){he=null;break}var s=e.sibling;if(s!==null){s.return=e.return,he=s;break}he=e.return}}var Zw=Math.ceil,xf=pr.ReactCurrentDispatcher,gh=pr.ReactCurrentOwner,cn=pr.ReactCurrentBatchConfig,Qe=0,Kt=null,Ot=null,eo=0,qo=0,Fi=na(0),Ht=0,Ml=null,Oa=0,Ff=0,Ih=0,al=null,ko=null,yh=0,Gi=1/0,rr=null,gf=!1,kp=null,jr=null,Uc=!1,qr=null,If=0,il=0,Lp=null,Yc=-1,Kc=0;function wo(){return Qe&6?kt():Yc!==-1?Yc:Yc=kt()}function Qr(o){return o.mode&1?Qe&2&&eo!==0?eo&-eo:Pw.transition!==null?(Kc===0&&(Kc=ny()),Kc):(o=st,o!==0||(o=window.event,o=o===void 0?16:fy(o.type)),o):1}function _n(o,e,t,n){if(50<il)throw il=0,Lp=null,Error(te(185));wl(o,t,n),(!(Qe&2)||o!==Kt)&&(o===Kt&&(!(Qe&2)&&(Ff|=t),Ht===4&&Gr(o,eo)),Oo(o,n),t===1&&Qe===0&&!(e.mode&1)&&(Gi=kt()+500,Cf&&ra()))}function Oo(o,e){var t=o.callbackNode;kM(o,e);var n=ef(o,o===Kt?eo:0);if(n===0)t!==null&&NI(t),o.callbackNode=null,o.callbackPriority=0;else if(e=n&-n,o.callbackPriority!==e){if(t!=null&&NI(t),e===1)o.tag===0?Rw(F0.bind(null,o)):Ay(F0.bind(null,o)),Ew(function(){!(Qe&6)&&ra()}),t=null;else{switch(ry(n)){case 1:t=qp;break;case 4:t=ty;break;case 16:t=Jc;break;case 536870912:t=oy;break;default:t=Jc}t=Ev(t,vv.bind(null,o))}o.callbackPriority=e,o.callbackNode=t}}function vv(o,e){if(Yc=-1,Kc=0,Qe&6)throw Error(te(327));var t=o.callbackNode;if(Bi()&&o.callbackNode!==t)return null;var n=ef(o,o===Kt?eo:0);if(n===0)return null;if(n&30||n&o.expiredLanes||e)e=yf(o,n);else{e=n;var r=Qe;Qe|=2;var a=_v();(Kt!==o||eo!==e)&&(rr=null,Gi=kt()+500,Da(o,e));do try{Qw();break}catch(s){Sv(o,s)}while(!0);rh(),xf.current=a,Qe=r,Ot!==null?e=0:(Kt=null,eo=0,e=Ht)}if(e!==0){if(e===2&&(r=lp(o),r!==0&&(n=r,e=Bp(o,r))),e===1)throw t=Ml,Da(o,0),Gr(o,n),Oo(o,kt()),t;if(e===6)Gr(o,n);else{if(r=o.current.alternate,!(n&30)&&!$w(r)&&(e=yf(o,n),e===2&&(a=lp(o),a!==0&&(n=a,e=Bp(o,a))),e===1))throw t=Ml,Da(o,0),Gr(o,n),Oo(o,kt()),t;switch(o.finishedWork=r,o.finishedLanes=n,e){case 0:case 1:throw Error(te(345));case 2:Aa(o,ko,rr);break;case 3:if(Gr(o,n),(n&130023424)===n&&(e=yh+500-kt(),10<e)){if(ef(o,0)!==0)break;if(r=o.suspendedLanes,(r&n)!==n){wo(),o.pingedLanes|=o.suspendedLanes&r;break}o.timeoutHandle=xp(Aa.bind(null,o,ko,rr),e);break}Aa(o,ko,rr);break;case 4:if(Gr(o,n),(n&4194240)===n)break;for(e=o.eventTimes,r=-1;0<n;){var i=31-Sn(n);a=1<<i,i=e[i],i>r&&(r=i),n&=~a}if(n=r,n=kt()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*Zw(n/1960))-n,10<n){o.timeoutHandle=xp(Aa.bind(null,o,ko,rr),n);break}Aa(o,ko,rr);break;case 5:Aa(o,ko,rr);break;default:throw Error(te(329))}}}return Oo(o,kt()),o.callbackNode===t?vv.bind(null,o):null}function Bp(o,e){var t=al;return o.current.memoizedState.isDehydrated&&(Da(o,e).flags|=256),o=yf(o,e),o!==2&&(e=ko,ko=t,e!==null&&Np(e)),o}function Np(o){ko===null?ko=o:ko.push.apply(ko,o)}function $w(o){for(var e=o;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var n=0;n<t.length;n++){var r=t[n],a=r.getSnapshot;r=r.value;try{if(!Mn(a(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===o)break;for(;e.sibling===null;){if(e.return===null||e.return===o)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Gr(o,e){for(e&=~Ih,e&=~Ff,o.suspendedLanes|=e,o.pingedLanes&=~e,o=o.expirationTimes;0<e;){var t=31-Sn(e),n=1<<t;o[t]=-1,e&=~n}}function F0(o){if(Qe&6)throw Error(te(327));Bi();var e=ef(o,0);if(!(e&1))return Oo(o,kt()),null;var t=yf(o,e);if(o.tag!==0&&t===2){var n=lp(o);n!==0&&(e=n,t=Bp(o,n))}if(t===1)throw t=Ml,Da(o,0),Gr(o,e),Oo(o,kt()),t;if(t===6)throw Error(te(345));return o.finishedWork=o.current.alternate,o.finishedLanes=e,Aa(o,ko,rr),Oo(o,kt()),null}function vh(o,e){var t=Qe;Qe|=1;try{return o(e)}finally{Qe=t,Qe===0&&(Gi=kt()+500,Cf&&ra())}}function Ua(o){qr!==null&&qr.tag===0&&!(Qe&6)&&Bi();var e=Qe;Qe|=1;var t=cn.transition,n=st;try{if(cn.transition=null,st=1,o)return o()}finally{st=n,cn.transition=t,Qe=e,!(Qe&6)&&ra()}}function Sh(){qo=Fi.current,St(Fi)}function Da(o,e){o.finishedWork=null,o.finishedLanes=0;var t=o.timeoutHandle;if(t!==-1&&(o.timeoutHandle=-1,Cw(t)),Ot!==null)for(t=Ot.return;t!==null;){var n=t;switch(th(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&af();break;case 3:Hi(),St(Bo),St(mo),fh();break;case 5:ch(n);break;case 4:Hi();break;case 13:St(bt);break;case 19:St(bt);break;case 10:ah(n.type._context);break;case 22:case 23:Sh()}t=t.return}if(Kt=o,Ot=o=Jr(o.current,null),eo=qo=e,Ht=0,Ml=null,Ih=Ff=Oa=0,ko=al=null,Ra!==null){for(e=0;e<Ra.length;e++)if(t=Ra[e],n=t.interleaved,n!==null){t.interleaved=null;var r=n.next,a=t.pending;if(a!==null){var i=a.next;a.next=r,n.next=i}t.pending=n}Ra=null}return o}function Sv(o,e){do{var t=Ot;try{if(rh(),Wc.current=mf,hf){for(var n=Ct.memoizedState;n!==null;){var r=n.queue;r!==null&&(r.pending=null),n=n.next}hf=!1}if(Na=0,Yt=zt=Ct=null,nl=!1,vl=0,gh.current=null,t===null||t.return===null){Ht=1,Ml=e,Ot=null;break}e:{var a=o,i=t.return,s=t,l=e;if(e=eo,s.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,f=s,d=f.tag;if(!(f.mode&1)&&(d===0||d===11||d===15)){var p=f.alternate;p?(f.updateQueue=p.updateQueue,f.memoizedState=p.memoizedState,f.lanes=p.lanes):(f.updateQueue=null,f.memoizedState=null)}var h=g0(i);if(h!==null){h.flags&=-257,I0(h,i,s,a,e),h.mode&1&&x0(a,c,e),e=h,l=c;var x=e.updateQueue;if(x===null){var m=new Set;m.add(l),e.updateQueue=m}else x.add(l);break e}else{if(!(e&1)){x0(a,c,e),_h();break e}l=Error(te(426))}}else if(_t&&s.mode&1){var I=g0(i);if(I!==null){!(I.flags&65536)&&(I.flags|=256),I0(I,i,s,a,e),oh(Vi(l,s));break e}}a=l=Vi(l,s),Ht!==4&&(Ht=2),al===null?al=[a]:al.push(a),a=i;do{switch(a.tag){case 3:a.flags|=65536,e&=-e,a.lanes|=e;var u=rv(a,l,e);f0(a,u);break e;case 1:s=l;var g=a.type,y=a.stateNode;if(!(a.flags&128)&&(typeof g.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(jr===null||!jr.has(y)))){a.flags|=65536,e&=-e,a.lanes|=e;var v=av(a,s,e);f0(a,v);break e}}a=a.return}while(a!==null)}wv(t)}catch(S){e=S,Ot===t&&t!==null&&(Ot=t=t.return);continue}break}while(!0)}function _v(){var o=xf.current;return xf.current=mf,o===null?mf:o}function _h(){(Ht===0||Ht===3||Ht===2)&&(Ht=4),Kt===null||!(Oa&268435455)&&!(Ff&268435455)||Gr(Kt,eo)}function yf(o,e){var t=Qe;Qe|=2;var n=_v();(Kt!==o||eo!==e)&&(rr=null,Da(o,e));do try{jw();break}catch(r){Sv(o,r)}while(!0);if(rh(),Qe=t,xf.current=n,Ot!==null)throw Error(te(261));return Kt=null,eo=0,Ht}function jw(){for(;Ot!==null;)Mv(Ot)}function Qw(){for(;Ot!==null&&!bM();)Mv(Ot)}function Mv(o){var e=Cv(o.alternate,o,qo);o.memoizedProps=o.pendingProps,e===null?wv(o):Ot=e,gh.current=null}function wv(o){var e=o;do{var t=e.alternate;if(o=e.return,e.flags&32768){if(t=qw(t,e),t!==null){t.flags&=32767,Ot=t;return}if(o!==null)o.flags|=32768,o.subtreeFlags=0,o.deletions=null;else{Ht=6,Ot=null;return}}else if(t=Ww(t,e,qo),t!==null){Ot=t;return}if(e=e.sibling,e!==null){Ot=e;return}Ot=e=o}while(e!==null);Ht===0&&(Ht=5)}function Aa(o,e,t){var n=st,r=cn.transition;try{cn.transition=null,st=1,Jw(o,e,t,n)}finally{cn.transition=r,st=n}return null}function Jw(o,e,t,n){do Bi();while(qr!==null);if(Qe&6)throw Error(te(327));t=o.finishedWork;var r=o.finishedLanes;if(t===null)return null;if(o.finishedWork=null,o.finishedLanes=0,t===o.current)throw Error(te(177));o.callbackNode=null,o.callbackPriority=0;var a=t.lanes|t.childLanes;if(LM(o,a),o===Kt&&(Ot=Kt=null,eo=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Uc||(Uc=!0,Ev(Jc,function(){return Bi(),null})),a=(t.flags&15990)!==0,t.subtreeFlags&15990||a){a=cn.transition,cn.transition=null;var i=st;st=1;var s=Qe;Qe|=4,gh.current=null,Yw(o,t),Iv(t,o),Sw(hp),tf=!!pp,hp=pp=null,o.current=t,Kw(t,o,r),CM(),Qe=s,st=i,cn.transition=a}else o.current=t;if(Uc&&(Uc=!1,qr=o,If=r),a=o.pendingLanes,a===0&&(jr=null),AM(t.stateNode,n),Oo(o,kt()),e!==null)for(n=o.onRecoverableError,t=0;t<e.length;t++)r=e[t],n(r.value,{componentStack:r.stack,digest:r.digest});if(gf)throw gf=!1,o=kp,kp=null,o;return If&1&&o.tag!==0&&Bi(),a=o.pendingLanes,a&1?o===Lp?il++:(il=0,Lp=o):il=0,ra(),null}function Bi(){if(qr!==null){var o=ry(If),e=cn.transition,t=st;try{if(cn.transition=null,st=16>o?16:o,qr===null)var n=!1;else{if(o=qr,qr=null,If=0,Qe&6)throw Error(te(331));var r=Qe;for(Qe|=4,he=o.current;he!==null;){var a=he,i=a.child;if(he.flags&16){var s=a.deletions;if(s!==null){for(var l=0;l<s.length;l++){var c=s[l];for(he=c;he!==null;){var f=he;switch(f.tag){case 0:case 11:case 15:rl(8,f,a)}var d=f.child;if(d!==null)d.return=f,he=d;else for(;he!==null;){f=he;var p=f.sibling,h=f.return;if(mv(f),f===c){he=null;break}if(p!==null){p.return=h,he=p;break}he=h}}}var x=a.alternate;if(x!==null){var m=x.child;if(m!==null){x.child=null;do{var I=m.sibling;m.sibling=null,m=I}while(m!==null)}}he=a}}if(a.subtreeFlags&2064&&i!==null)i.return=a,he=i;else e:for(;he!==null;){if(a=he,a.flags&2048)switch(a.tag){case 0:case 11:case 15:rl(9,a,a.return)}var u=a.sibling;if(u!==null){u.return=a.return,he=u;break e}he=a.return}}var g=o.current;for(he=g;he!==null;){i=he;var y=i.child;if(i.subtreeFlags&2064&&y!==null)y.return=i,he=y;else e:for(i=g;he!==null;){if(s=he,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:Af(9,s)}}catch(S){Ft(s,s.return,S)}if(s===i){he=null;break e}var v=s.sibling;if(v!==null){v.return=s.return,he=v;break e}he=s.return}}if(Qe=r,ra(),Vn&&typeof Vn.onPostCommitFiberRoot=="function")try{Vn.onPostCommitFiberRoot(Sf,o)}catch{}n=!0}return n}finally{st=t,cn.transition=e}}return!1}function R0(o,e,t){e=Vi(t,e),e=rv(o,e,1),o=$r(o,e,1),e=wo(),o!==null&&(wl(o,1,e),Oo(o,e))}function Ft(o,e,t){if(o.tag===3)R0(o,o,t);else for(;e!==null;){if(e.tag===3){R0(e,o,t);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(jr===null||!jr.has(n))){o=Vi(t,o),o=av(e,o,1),e=$r(e,o,1),o=wo(),e!==null&&(wl(e,1,o),Oo(e,o));break}}e=e.return}}function eb(o,e,t){var n=o.pingCache;n!==null&&n.delete(e),e=wo(),o.pingedLanes|=o.suspendedLanes&t,Kt===o&&(eo&t)===t&&(Ht===4||Ht===3&&(eo&130023424)===eo&&500>kt()-yh?Da(o,0):Ih|=t),Oo(o,e)}function bv(o,e){e===0&&(o.mode&1?(e=bc,bc<<=1,!(bc&130023424)&&(bc=4194304)):e=1);var t=wo();o=ur(o,e),o!==null&&(wl(o,e,t),Oo(o,t))}function tb(o){var e=o.memoizedState,t=0;e!==null&&(t=e.retryLane),bv(o,t)}function ob(o,e){var t=0;switch(o.tag){case 13:var n=o.stateNode,r=o.memoizedState;r!==null&&(t=r.retryLane);break;case 19:n=o.stateNode;break;default:throw Error(te(314))}n!==null&&n.delete(e),bv(o,t)}var Cv;Cv=function(o,e,t){if(o!==null)if(o.memoizedProps!==e.pendingProps||Bo.current)Lo=!0;else{if(!(o.lanes&t)&&!(e.flags&128))return Lo=!1,Gw(o,e,t);Lo=!!(o.flags&131072)}else Lo=!1,_t&&e.flags&1048576&&Fy(e,cf,e.index);switch(e.lanes=0,e.tag){case 2:var n=e.type;Xc(o,e),o=e.pendingProps;var r=Oi(e,mo.current);Li(e,t),r=dh(null,e,n,o,r,t);var a=ph();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,No(n)?(a=!0,sf(e)):a=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,sh(e),r.updater=Tf,e.stateNode=r,r._reactInternals=e,Mp(e,n,o,t),e=Cp(null,e,n,!0,a,t)):(e.tag=0,_t&&a&&eh(e),Mo(null,e,r,t),e=e.child),e;case 16:n=e.elementType;e:{switch(Xc(o,e),o=e.pendingProps,r=n._init,n=r(n._payload),e.type=n,r=e.tag=rb(n),o=In(n,o),r){case 0:e=bp(null,e,n,o,t);break e;case 1:e=S0(null,e,n,o,t);break e;case 11:e=y0(null,e,n,o,t);break e;case 14:e=v0(null,e,n,In(n.type,o),t);break e}throw Error(te(306,n,""))}return e;case 0:return n=e.type,r=e.pendingProps,r=e.elementType===n?r:In(n,r),bp(o,e,n,r,t);case 1:return n=e.type,r=e.pendingProps,r=e.elementType===n?r:In(n,r),S0(o,e,n,r,t);case 3:e:{if(cv(e),o===null)throw Error(te(387));n=e.pendingProps,a=e.memoizedState,r=a.element,By(o,e),df(e,n,null,t);var i=e.memoizedState;if(n=i.element,a.isDehydrated)if(a={element:n,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},e.updateQueue.baseState=a,e.memoizedState=a,e.flags&256){r=Vi(Error(te(423)),e),e=_0(o,e,n,t,r);break e}else if(n!==r){r=Vi(Error(te(424)),e),e=_0(o,e,n,t,r);break e}else for(Xo=Zr(e.stateNode.containerInfo.firstChild),Yo=e,_t=!0,vn=null,t=ky(e,null,n,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Ui(),n===r){e=dr(o,e,t);break e}Mo(o,e,n,t)}e=e.child}return e;case 5:return Ny(e),o===null&&vp(e),n=e.type,r=e.pendingProps,a=o!==null?o.memoizedProps:null,i=r.children,mp(n,r)?i=null:a!==null&&mp(n,a)&&(e.flags|=32),lv(o,e),Mo(o,e,i,t),e.child;case 6:return o===null&&vp(e),null;case 13:return fv(o,e,t);case 4:return lh(e,e.stateNode.containerInfo),n=e.pendingProps,o===null?e.child=zi(e,null,n,t):Mo(o,e,n,t),e.child;case 11:return n=e.type,r=e.pendingProps,r=e.elementType===n?r:In(n,r),y0(o,e,n,r,t);case 7:return Mo(o,e,e.pendingProps,t),e.child;case 8:return Mo(o,e,e.pendingProps.children,t),e.child;case 12:return Mo(o,e,e.pendingProps.children,t),e.child;case 10:e:{if(n=e.type._context,r=e.pendingProps,a=e.memoizedProps,i=r.value,mt(ff,n._currentValue),n._currentValue=i,a!==null)if(Mn(a.value,i)){if(a.children===r.children&&!Bo.current){e=dr(o,e,t);break e}}else for(a=e.child,a!==null&&(a.return=e);a!==null;){var s=a.dependencies;if(s!==null){i=a.child;for(var l=s.firstContext;l!==null;){if(l.context===n){if(a.tag===1){l=lr(-1,t&-t),l.tag=2;var c=a.updateQueue;if(c!==null){c=c.shared;var f=c.pending;f===null?l.next=l:(l.next=f.next,f.next=l),c.pending=l}}a.lanes|=t,l=a.alternate,l!==null&&(l.lanes|=t),Sp(a.return,t,e),s.lanes|=t;break}l=l.next}}else if(a.tag===10)i=a.type===e.type?null:a.child;else if(a.tag===18){if(i=a.return,i===null)throw Error(te(341));i.lanes|=t,s=i.alternate,s!==null&&(s.lanes|=t),Sp(i,t,e),i=a.sibling}else i=a.child;if(i!==null)i.return=a;else for(i=a;i!==null;){if(i===e){i=null;break}if(a=i.sibling,a!==null){a.return=i.return,i=a;break}i=i.return}a=i}Mo(o,e,r.children,t),e=e.child}return e;case 9:return r=e.type,n=e.pendingProps.children,Li(e,t),r=fn(r),n=n(r),e.flags|=1,Mo(o,e,n,t),e.child;case 14:return n=e.type,r=In(n,e.pendingProps),r=In(n.type,r),v0(o,e,n,r,t);case 15:return iv(o,e,e.type,e.pendingProps,t);case 17:return n=e.type,r=e.pendingProps,r=e.elementType===n?r:In(n,r),Xc(o,e),e.tag=1,No(n)?(o=!0,sf(e)):o=!1,Li(e,t),nv(e,n,r),Mp(e,n,r,t),Cp(null,e,n,!0,o,t);case 19:return uv(o,e,t);case 22:return sv(o,e,t)}throw Error(te(156,e.tag))};function Ev(o,e){return ey(o,e)}function nb(o,e,t,n){this.tag=o,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ln(o,e,t,n){return new nb(o,e,t,n)}function Mh(o){return o=o.prototype,!(!o||!o.isReactComponent)}function rb(o){if(typeof o=="function")return Mh(o)?1:0;if(o!=null){if(o=o.$$typeof,o===Vp)return 11;if(o===Gp)return 14}return 2}function Jr(o,e){var t=o.alternate;return t===null?(t=ln(o.tag,e,o.key,o.mode),t.elementType=o.elementType,t.type=o.type,t.stateNode=o.stateNode,t.alternate=o,o.alternate=t):(t.pendingProps=e,t.type=o.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=o.flags&14680064,t.childLanes=o.childLanes,t.lanes=o.lanes,t.child=o.child,t.memoizedProps=o.memoizedProps,t.memoizedState=o.memoizedState,t.updateQueue=o.updateQueue,e=o.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=o.sibling,t.index=o.index,t.ref=o.ref,t}function Zc(o,e,t,n,r,a){var i=2;if(n=o,typeof o=="function")Mh(o)&&(i=1);else if(typeof o=="string")i=5;else e:switch(o){case vi:return ka(t.children,r,a,e);case Hp:i=8,r|=8;break;case Yd:return o=ln(12,t,e,r|2),o.elementType=Yd,o.lanes=a,o;case Kd:return o=ln(13,t,e,r),o.elementType=Kd,o.lanes=a,o;case Zd:return o=ln(19,t,e,r),o.elementType=Zd,o.lanes=a,o;case N0:return Rf(t,r,a,e);default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case L0:i=10;break e;case B0:i=9;break e;case Vp:i=11;break e;case Gp:i=14;break e;case zr:i=16,n=null;break e}throw Error(te(130,o==null?o:typeof o,""))}return e=ln(i,t,e,r),e.elementType=o,e.type=n,e.lanes=a,e}function ka(o,e,t,n){return o=ln(7,o,n,e),o.lanes=t,o}function Rf(o,e,t,n){return o=ln(22,o,n,e),o.elementType=N0,o.lanes=t,o.stateNode={isHidden:!1},o}function Wd(o,e,t){return o=ln(6,o,null,e),o.lanes=t,o}function qd(o,e,t){return e=ln(4,o.children!==null?o.children:[],o.key,e),e.lanes=t,e.stateNode={containerInfo:o.containerInfo,pendingChildren:null,implementation:o.implementation},e}function ab(o,e,t,n,r){this.tag=e,this.containerInfo=o,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Td(0),this.expirationTimes=Td(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Td(0),this.identifierPrefix=n,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function wh(o,e,t,n,r,a,i,s,l){return o=new ab(o,e,t,s,l),e===1?(e=1,a===!0&&(e|=8)):e=0,a=ln(3,null,null,e),o.current=a,a.stateNode=o,a.memoizedState={element:n,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},sh(a),o}function ib(o,e,t){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:yi,key:n==null?null:""+n,children:o,containerInfo:e,implementation:t}}function Tv(o){if(!o)return ta;o=o._reactInternals;e:{if(Ha(o)!==o||o.tag!==1)throw Error(te(170));var e=o;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(No(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(te(171))}if(o.tag===1){var t=o.type;if(No(t))return Ty(o,t,e)}return e}function Av(o,e,t,n,r,a,i,s,l){return o=wh(t,n,!0,o,r,a,i,s,l),o.context=Tv(null),t=o.current,n=wo(),r=Qr(t),a=lr(n,r),a.callback=e??null,$r(t,a,r),o.current.lanes=r,wl(o,r,n),Oo(o,n),o}function Pf(o,e,t,n){var r=e.current,a=wo(),i=Qr(r);return t=Tv(t),e.context===null?e.context=t:e.pendingContext=t,e=lr(a,i),e.payload={element:o},n=n===void 0?null:n,n!==null&&(e.callback=n),o=$r(r,e,i),o!==null&&(_n(o,r,i,a),Gc(o,r,i)),i}function vf(o){if(o=o.current,!o.child)return null;switch(o.child.tag){case 5:return o.child.stateNode;default:return o.child.stateNode}}function P0(o,e){if(o=o.memoizedState,o!==null&&o.dehydrated!==null){var t=o.retryLane;o.retryLane=t!==0&&t<e?t:e}}function bh(o,e){P0(o,e),(o=o.alternate)&&P0(o,e)}function sb(){return null}var Fv=typeof reportError=="function"?reportError:function(o){console.error(o)};function Ch(o){this._internalRoot=o}Df.prototype.render=Ch.prototype.render=function(o){var e=this._internalRoot;if(e===null)throw Error(te(409));Pf(o,e,null,null)};Df.prototype.unmount=Ch.prototype.unmount=function(){var o=this._internalRoot;if(o!==null){this._internalRoot=null;var e=o.containerInfo;Ua(function(){Pf(null,o,null,null)}),e[fr]=null}};function Df(o){this._internalRoot=o}Df.prototype.unstable_scheduleHydration=function(o){if(o){var e=sy();o={blockedOn:null,target:o,priority:e};for(var t=0;t<Vr.length&&e!==0&&e<Vr[t].priority;t++);Vr.splice(t,0,o),t===0&&cy(o)}};function Eh(o){return!(!o||o.nodeType!==1&&o.nodeType!==9&&o.nodeType!==11)}function kf(o){return!(!o||o.nodeType!==1&&o.nodeType!==9&&o.nodeType!==11&&(o.nodeType!==8||o.nodeValue!==" react-mount-point-unstable "))}function D0(){}function lb(o,e,t,n,r){if(r){if(typeof n=="function"){var a=n;n=function(){var c=vf(i);a.call(c)}}var i=Av(e,n,o,0,null,!1,!1,"",D0);return o._reactRootContainer=i,o[fr]=i.current,ml(o.nodeType===8?o.parentNode:o),Ua(),i}for(;r=o.lastChild;)o.removeChild(r);if(typeof n=="function"){var s=n;n=function(){var c=vf(l);s.call(c)}}var l=wh(o,0,!1,null,null,!1,!1,"",D0);return o._reactRootContainer=l,o[fr]=l.current,ml(o.nodeType===8?o.parentNode:o),Ua(function(){Pf(e,l,t,n)}),l}function Lf(o,e,t,n,r){var a=t._reactRootContainer;if(a){var i=a;if(typeof r=="function"){var s=r;r=function(){var l=vf(i);s.call(l)}}Pf(e,i,o,r)}else i=lb(t,e,o,r,n);return vf(i)}ay=function(o){switch(o.tag){case 3:var e=o.stateNode;if(e.current.memoizedState.isDehydrated){var t=$s(e.pendingLanes);t!==0&&(Xp(e,t|1),Oo(e,kt()),!(Qe&6)&&(Gi=kt()+500,ra()))}break;case 13:Ua(function(){var n=ur(o,1);if(n!==null){var r=wo();_n(n,o,1,r)}}),bh(o,1)}};Yp=function(o){if(o.tag===13){var e=ur(o,134217728);if(e!==null){var t=wo();_n(e,o,134217728,t)}bh(o,134217728)}};iy=function(o){if(o.tag===13){var e=Qr(o),t=ur(o,e);if(t!==null){var n=wo();_n(t,o,e,n)}bh(o,e)}};sy=function(){return st};ly=function(o,e){var t=st;try{return st=o,e()}finally{st=t}};ap=function(o,e,t){switch(e){case"input":if(Qd(o,t),e=t.name,t.type==="radio"&&e!=null){for(t=o;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var n=t[e];if(n!==o&&n.form===o.form){var r=bf(n);if(!r)throw Error(te(90));U0(n),Qd(n,r)}}}break;case"textarea":H0(o,t);break;case"select":e=t.value,e!=null&&Ri(o,!!t.multiple,e,!1)}};K0=vh;Z0=Ua;var cb={usingClientEntryPoint:!1,Events:[Cl,wi,bf,X0,Y0,vh]},Xs={findFiberByHostInstance:Fa,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},fb={bundleType:Xs.bundleType,version:Xs.version,rendererPackageName:Xs.rendererPackageName,rendererConfig:Xs.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:pr.ReactCurrentDispatcher,findHostInstanceByFiber:function(o){return o=Q0(o),o===null?null:o.stateNode},findFiberByHostInstance:Xs.findFiberByHostInstance||sb,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ys=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ys.isDisabled&&Ys.supportsFiber))try{Sf=Ys.inject(fb),Vn=Ys}catch{}var Ys;$o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=cb;$o.createPortal=function(o,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Eh(e))throw Error(te(200));return ib(o,e,null,t)};$o.createRoot=function(o,e){if(!Eh(o))throw Error(te(299));var t=!1,n="",r=Fv;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=wh(o,1,!1,null,null,t,!1,n,r),o[fr]=e.current,ml(o.nodeType===8?o.parentNode:o),new Ch(e)};$o.findDOMNode=function(o){if(o==null)return null;if(o.nodeType===1)return o;var e=o._reactInternals;if(e===void 0)throw typeof o.render=="function"?Error(te(188)):(o=Object.keys(o).join(","),Error(te(268,o)));return o=Q0(e),o=o===null?null:o.stateNode,o};$o.flushSync=function(o){return Ua(o)};$o.hydrate=function(o,e,t){if(!kf(e))throw Error(te(200));return Lf(null,o,e,!0,t)};$o.hydrateRoot=function(o,e,t){if(!Eh(o))throw Error(te(405));var n=t!=null&&t.hydratedSources||null,r=!1,a="",i=Fv;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),e=Av(e,null,o,1,t??null,r,!1,a,i),o[fr]=e.current,ml(o),n)for(o=0;o<n.length;o++)t=n[o],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Df(e)};$o.render=function(o,e,t){if(!kf(e))throw Error(te(200));return Lf(null,o,e,!1,t)};$o.unmountComponentAtNode=function(o){if(!kf(o))throw Error(te(40));return o._reactRootContainer?(Ua(function(){Lf(null,null,o,!1,function(){o._reactRootContainer=null,o[fr]=null})}),!0):!1};$o.unstable_batchedUpdates=vh;$o.unstable_renderSubtreeIntoContainer=function(o,e,t,n){if(!kf(t))throw Error(te(200));if(o==null||o._reactInternals===void 0)throw Error(te(38));return Lf(o,e,t,!1,n)};$o.version="18.3.1-next-f1338f8080-20240426"});var kv=nr((kP,Dv)=>{"use strict";function Pv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Pv)}catch(o){console.error(o)}}Pv(),Dv.exports=Rv()});var Bv=nr(Th=>{"use strict";var Lv=kv();Th.createRoot=Lv.createRoot,Th.hydrateRoot=Lv.hydrateRoot;var LP});var m_=nr(id=>{"use strict";var iP=Nn(),sP=Symbol.for("react.element"),lP=Symbol.for("react.fragment"),cP=Object.prototype.hasOwnProperty,fP=iP.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,uP={key:!0,ref:!0,__self:!0,__source:!0};function h_(o,e,t){var n,r={},a=null,i=null;t!==void 0&&(a=""+t),e.key!==void 0&&(a=""+e.key),e.ref!==void 0&&(i=e.ref);for(n in e)cP.call(e,n)&&!uP.hasOwnProperty(n)&&(r[n]=e[n]);if(o&&o.defaultProps)for(n in e=o.defaultProps,e)r[n]===void 0&&(r[n]=e[n]);return{$$typeof:sP,type:o,key:a,ref:i,props:r,_owner:fP.current}}id.Fragment=lP;id.jsx=h_;id.jsxs=h_});var Po=nr((RB,x_)=>{"use strict";x_.exports=m_()});var B_=At(Bv(),1);var gx="170";var ub=0,Nv=1,db=2;var HS=1,pb=2,yr=3,ha=0,Uo=1,no=2,da=0,ss=1,Ov=2,Uv=3,zv=4,Ix=5,Za=100,hb=101,mb=102,xb=103,gb=104,Ib=200,yx=201,yb=202,vb=203,Nl=204,us=205,Sb=206,_b=207,Mb=208,wb=209,bb=210,Cb=211,Eb=212,Tb=213,Ab=214,nm=0,rm=1,am=2,ds=3,im=4,sm=5,lm=6,cm=7,VS=0,Fb=1,Rb=2,pa=0,Pb=1,Db=2,kb=3,Lb=4,Bb=5,Nb=6,Ob=7;var GS=300,ps=301,hs=302,fm=303,um=304,Ru=306,dm=1e3,Qa=1001,pm=1002,An=1003,Ub=1004;var Bf=1005;var Wn=1006,Ah=1007;var Ja=1008;var br=1009,WS=1010,qS=1011,Ol=1012,vx=1013,ei=1014,Sr=1015,Wl=1016,Sx=1017,_x=1018,ms=1020,XS=35902,YS=1021,KS=1022,Tn=1023,ZS=1024,$S=1025,ls=1026,xs=1027,jS=1028,Mx=1029,QS=1030,wx=1031;var bx=1033,au=33776,iu=33777,su=33778,lu=33779,hm=35840,mm=35841,xm=35842,gm=35843,Im=36196,ym=37492,vm=37496,Sm=37808,_m=37809,Mm=37810,wm=37811,bm=37812,Cm=37813,Em=37814,Tm=37815,Am=37816,Fm=37817,Rm=37818,Pm=37819,Dm=37820,km=37821,cu=36492,Lm=36494,Bm=36495,JS=36283,Nm=36284,Om=36285,Um=36286;var fu=2300,zm=2301,Fh=2302,Hv=2400,Vv=2401,Gv=2402;var zb=3200,Hb=3201;var Vb=0,Gb=1,ua="",Io="srgb",vs="srgb-linear",Pu="linear",ct="srgb";var Xi=7680;var Wv=519,Wb=512,qb=513,Xb=514,e1=515,Yb=516,Kb=517,Zb=518,$b=519,Hm=35044;var qv="300 es",_r=2e3,uu=2001,ma=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,i=r.length;a<i;a++)r[a].call(this,e);e.target=null}}},xo=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xv=1234567,kl=Math.PI/180,Ul=180/Math.PI;function Mr(){let o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xo[o&255]+xo[o>>8&255]+xo[o>>16&255]+xo[o>>24&255]+"-"+xo[e&255]+xo[e>>8&255]+"-"+xo[e>>16&15|64]+xo[e>>24&255]+"-"+xo[t&63|128]+xo[t>>8&255]+"-"+xo[t>>16&255]+xo[t>>24&255]+xo[n&255]+xo[n>>8&255]+xo[n>>16&255]+xo[n>>24&255]).toLowerCase()}function yo(o,e,t){return Math.max(e,Math.min(t,o))}function Cx(o,e){return(o%e+e)%e}function jb(o,e,t,n,r){return n+(o-e)*(r-n)/(t-e)}function Qb(o,e,t){return o!==e?(t-o)/(e-o):0}function Ll(o,e,t){return(1-t)*o+t*e}function Jb(o,e,t,n){return Ll(o,e,1-Math.exp(-t*n))}function eC(o,e=1){return e-Math.abs(Cx(o,e*2)-e)}function tC(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function oC(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function nC(o,e){return o+Math.floor(Math.random()*(e-o+1))}function rC(o,e){return o+Math.random()*(e-o)}function aC(o){return o*(.5-Math.random())}function iC(o){o!==void 0&&(Xv=o);let e=Xv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sC(o){return o*kl}function lC(o){return o*Ul}function cC(o){return(o&o-1)===0&&o!==0}function fC(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function uC(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function dC(o,e,t,n,r){let a=Math.cos,i=Math.sin,s=a(t/2),l=i(t/2),c=a((e+n)/2),f=i((e+n)/2),d=a((e-n)/2),p=i((e-n)/2),h=a((n-e)/2),x=i((n-e)/2);switch(r){case"XYX":o.set(s*f,l*d,l*p,s*c);break;case"YZY":o.set(l*p,s*f,l*d,s*c);break;case"ZXZ":o.set(l*d,l*p,s*f,s*c);break;case"XZX":o.set(s*f,l*x,l*h,s*c);break;case"YXY":o.set(l*h,s*f,l*x,s*c);break;case"ZYZ":o.set(l*x,l*h,s*f,s*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function En(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function lt(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}var t1={DEG2RAD:kl,RAD2DEG:Ul,generateUUID:Mr,clamp:yo,euclideanModulo:Cx,mapLinear:jb,inverseLerp:Qb,lerp:Ll,damp:Jb,pingpong:eC,smoothstep:tC,smootherstep:oC,randInt:nC,randFloat:rC,randFloatSpread:aC,seededRandom:iC,degToRad:sC,radToDeg:lC,isPowerOfTwo:cC,ceilPowerOfTwo:fC,floorPowerOfTwo:uC,setQuaternionFromProperEuler:dC,normalize:lt,denormalize:En},tt=class o{constructor(e=0,t=0){o.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yo(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,i=this.y-e.y;return this.x=a*n-i*r+e.x,this.y=a*r+i*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class o{constructor(e,t,n,r,a,i,s,l,c){o.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,i,s,l,c)}set(e,t,n,r,a,i,s,l,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=s,f[3]=t,f[4]=a,f[5]=l,f[6]=n,f[7]=i,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,i=n[0],s=n[3],l=n[6],c=n[1],f=n[4],d=n[7],p=n[2],h=n[5],x=n[8],m=r[0],I=r[3],u=r[6],g=r[1],y=r[4],v=r[7],S=r[2],b=r[5],E=r[8];return a[0]=i*m+s*g+l*S,a[3]=i*I+s*y+l*b,a[6]=i*u+s*v+l*E,a[1]=c*m+f*g+d*S,a[4]=c*I+f*y+d*b,a[7]=c*u+f*v+d*E,a[2]=p*m+h*g+x*S,a[5]=p*I+h*y+x*b,a[8]=p*u+h*v+x*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],i=e[4],s=e[5],l=e[6],c=e[7],f=e[8];return t*i*f-t*s*c-n*a*f+n*s*l+r*a*c-r*i*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],i=e[4],s=e[5],l=e[6],c=e[7],f=e[8],d=f*i-s*c,p=s*l-f*a,h=c*a-i*l,x=t*d+n*p+r*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/x;return e[0]=d*m,e[1]=(r*c-f*n)*m,e[2]=(s*n-r*i)*m,e[3]=p*m,e[4]=(f*t-r*l)*m,e[5]=(r*a-s*t)*m,e[6]=h*m,e[7]=(n*l-c*t)*m,e[8]=(i*t-n*a)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,i,s){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*i+c*s)+i+e,-r*c,r*l,-r*(-c*i+l*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(Rh.makeScale(e,t)),this}rotate(e){return this.premultiply(Rh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rh=new ze;function o1(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function du(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function pC(){let o=du("canvas");return o.style.display="block",o}var Yv={};function Pl(o){o in Yv||(Yv[o]=!0,console.warn(o))}function hC(o,e,t){return new Promise(function(n,r){function a(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:r();break;case o.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function mC(o){let e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function xC(o){let e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Je={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(o,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ct&&(o.r=wr(o.r),o.g=wr(o.g),o.b=wr(o.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ct&&(o.r=cs(o.r),o.g=cs(o.g),o.b=cs(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ua?Pu:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,t){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function wr(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function cs(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var Kv=[.64,.33,.3,.6,.15,.06],Zv=[.2126,.7152,.0722],$v=[.3127,.329],jv=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qv=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Je.define({[vs]:{primaries:Kv,whitePoint:$v,transfer:Pu,toXYZ:jv,fromXYZ:Qv,luminanceCoefficients:Zv,workingColorSpaceConfig:{unpackColorSpace:Io},outputColorSpaceConfig:{drawingBufferColorSpace:Io}},[Io]:{primaries:Kv,whitePoint:$v,transfer:ct,toXYZ:jv,fromXYZ:Qv,luminanceCoefficients:Zv,outputColorSpaceConfig:{drawingBufferColorSpace:Io}}});var Yi,Vm=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Yi===void 0&&(Yi=du("canvas")),Yi.width=e.width,Yi.height=e.height;let n=Yi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Yi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=du("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let i=0;i<a.length;i++)a[i]=wr(a[i]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wr(t[n]/255)*255):t[n]=wr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gC=0,pu=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gC++}),this.uuid=Mr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let i=0,s=r.length;i<s;i++)r[i].isDataTexture?a.push(Ph(r[i].image)):a.push(Ph(r[i]))}else a=Ph(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function Ph(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Vm.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var IC=0,Fo=class o extends ma{constructor(e=o.DEFAULT_IMAGE,t=o.DEFAULT_MAPPING,n=Qa,r=Qa,a=Wn,i=Ja,s=Tn,l=br,c=o.DEFAULT_ANISOTROPY,f=ua){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:IC++}),this.uuid=Mr(),this.name="",this.source=new pu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=i,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==GS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dm:e.x=e.x-Math.floor(e.x);break;case Qa:e.x=e.x<0?0:1;break;case pm:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dm:e.y=e.y-Math.floor(e.y);break;case Qa:e.y=e.y<0?0:1;break;case pm:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fo.DEFAULT_IMAGE=null;Fo.DEFAULT_MAPPING=GS;Fo.DEFAULT_ANISOTROPY=1;var ot=class o{constructor(e=0,t=0,n=0,r=1){o.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r+i[12]*a,this.y=i[1]*t+i[5]*n+i[9]*r+i[13]*a,this.z=i[2]*t+i[6]*n+i[10]*r+i[14]*a,this.w=i[3]*t+i[7]*n+i[11]*r+i[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,l=e.elements,c=l[0],f=l[4],d=l[8],p=l[1],h=l[5],x=l[9],m=l[2],I=l[6],u=l[10];if(Math.abs(f-p)<.01&&Math.abs(d-m)<.01&&Math.abs(x-I)<.01){if(Math.abs(f+p)<.1&&Math.abs(d+m)<.1&&Math.abs(x+I)<.1&&Math.abs(c+h+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(h+1)/2,S=(u+1)/2,b=(f+p)/4,E=(d+m)/4,T=(x+I)/4;return y>v&&y>S?y<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(y),r=b/n,a=E/n):v>S?v<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(v),n=b/r,a=T/r):S<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(S),n=E/a,r=T/a),this.set(n,r,a,t),this}let g=Math.sqrt((I-x)*(I-x)+(d-m)*(d-m)+(p-f)*(p-f));return Math.abs(g)<.001&&(g=1),this.x=(I-x)/g,this.y=(d-m)/g,this.z=(p-f)/g,this.w=Math.acos((c+h+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gm=class extends ma{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let a=new Fo(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new pu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cr=class extends Gm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hu=class extends Fo{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Qa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wm=class extends Fo{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Qa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,i,s){let l=n[r+0],c=n[r+1],f=n[r+2],d=n[r+3],p=a[i+0],h=a[i+1],x=a[i+2],m=a[i+3];if(s===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d;return}if(s===1){e[t+0]=p,e[t+1]=h,e[t+2]=x,e[t+3]=m;return}if(d!==m||l!==p||c!==h||f!==x){let I=1-s,u=l*p+c*h+f*x+d*m,g=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){let S=Math.sqrt(y),b=Math.atan2(S,u*g);I=Math.sin(I*b)/S,s=Math.sin(s*b)/S}let v=s*g;if(l=l*I+p*v,c=c*I+h*v,f=f*I+x*v,d=d*I+m*v,I===1-s){let S=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=S,c*=S,f*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,a,i){let s=n[r],l=n[r+1],c=n[r+2],f=n[r+3],d=a[i],p=a[i+1],h=a[i+2],x=a[i+3];return e[t]=s*x+f*d+l*h-c*p,e[t+1]=l*x+f*p+c*d-s*h,e[t+2]=c*x+f*h+s*p-l*d,e[t+3]=f*x-s*d-l*p-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,i=e._order,s=Math.cos,l=Math.sin,c=s(n/2),f=s(r/2),d=s(a/2),p=l(n/2),h=l(r/2),x=l(a/2);switch(i){case"XYZ":this._x=p*f*d+c*h*x,this._y=c*h*d-p*f*x,this._z=c*f*x+p*h*d,this._w=c*f*d-p*h*x;break;case"YXZ":this._x=p*f*d+c*h*x,this._y=c*h*d-p*f*x,this._z=c*f*x-p*h*d,this._w=c*f*d+p*h*x;break;case"ZXY":this._x=p*f*d-c*h*x,this._y=c*h*d+p*f*x,this._z=c*f*x+p*h*d,this._w=c*f*d-p*h*x;break;case"ZYX":this._x=p*f*d-c*h*x,this._y=c*h*d+p*f*x,this._z=c*f*x-p*h*d,this._w=c*f*d+p*h*x;break;case"YZX":this._x=p*f*d+c*h*x,this._y=c*h*d+p*f*x,this._z=c*f*x-p*h*d,this._w=c*f*d-p*h*x;break;case"XZY":this._x=p*f*d-c*h*x,this._y=c*h*d-p*f*x,this._z=c*f*x+p*h*d,this._w=c*f*d+p*h*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+i)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],i=t[1],s=t[5],l=t[9],c=t[2],f=t[6],d=t[10],p=n+s+d;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(f-l)*h,this._y=(a-c)*h,this._z=(i-r)*h}else if(n>s&&n>d){let h=2*Math.sqrt(1+n-s-d);this._w=(f-l)/h,this._x=.25*h,this._y=(r+i)/h,this._z=(a+c)/h}else if(s>d){let h=2*Math.sqrt(1+s-n-d);this._w=(a-c)/h,this._x=(r+i)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+d-n-s);this._w=(i-r)/h,this._x=(a+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yo(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,i=e._w,s=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+i*s+r*c-a*l,this._y=r*f+i*l+a*s-n*c,this._z=a*f+i*c+n*l-r*s,this._w=i*f-n*s-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,a=this._z,i=this._w,s=i*e._w+n*e._x+r*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=i,this._x=n,this._y=r,this._z=a,this;let l=1-s*s;if(l<=Number.EPSILON){let h=1-t;return this._w=h*i+t*this._w,this._x=h*n+t*this._x,this._y=h*r+t*this._y,this._z=h*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,s),d=Math.sin((1-t)*f)/c,p=Math.sin(t*f)/c;return this._w=i*d+this._w*p,this._x=n*d+this._x*p,this._y=r*d+this._y*p,this._z=a*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class o{constructor(e=0,t=0,n=0){o.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jv.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,i=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*i,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*i,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*i,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,i=e.y,s=e.z,l=e.w,c=2*(i*r-s*n),f=2*(s*t-a*r),d=2*(a*n-i*t);return this.x=t+l*c+i*d-s*f,this.y=n+l*f+s*c-a*d,this.z=r+l*d+a*f-i*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,i=t.x,s=t.y,l=t.z;return this.x=r*l-a*s,this.y=a*i-n*l,this.z=n*s-r*i,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dh.copy(this).projectOnVector(e),this.sub(Dh)}reflect(e){return this.sub(Dh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yo(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dh=new A,Jv=new Pt,zo=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let i=0,s=a.count;i<s;i++)e.isMesh===!0?e.getVertexPosition(i,wn):wn.fromBufferAttribute(a,i),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nf.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nf.copy(n.boundingBox)),Nf.applyMatrix4(e.matrixWorld),this.union(Nf)}let r=e.children;for(let a=0,i=r.length;a<i;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tl),Of.subVectors(this.max,Tl),Ki.subVectors(e.a,Tl),Zi.subVectors(e.b,Tl),$i.subVectors(e.c,Tl),aa.subVectors(Zi,Ki),ia.subVectors($i,Zi),Va.subVectors(Ki,$i);let t=[0,-aa.z,aa.y,0,-ia.z,ia.y,0,-Va.z,Va.y,aa.z,0,-aa.x,ia.z,0,-ia.x,Va.z,0,-Va.x,-aa.y,aa.x,0,-ia.y,ia.x,0,-Va.y,Va.x,0];return!kh(t,Ki,Zi,$i,Of)||(t=[1,0,0,0,1,0,0,0,1],!kh(t,Ki,Zi,$i,Of))?!1:(Uf.crossVectors(aa,ia),t=[Uf.x,Uf.y,Uf.z],kh(t,Ki,Zi,$i,Of))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},hr=[new A,new A,new A,new A,new A,new A,new A,new A],wn=new A,Nf=new zo,Ki=new A,Zi=new A,$i=new A,aa=new A,ia=new A,Va=new A,Tl=new A,Of=new A,Uf=new A,Ga=new A;function kh(o,e,t,n,r){for(let a=0,i=o.length-3;a<=i;a+=3){Ga.fromArray(o,a);let s=r.x*Math.abs(Ga.x)+r.y*Math.abs(Ga.y)+r.z*Math.abs(Ga.z),l=e.dot(Ga),c=t.dot(Ga),f=n.dot(Ga);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>s)return!1}return!0}var yC=new zo,Al=new A,Lh=new A,Fn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yC.setFromPoints(e).getCenter(n);let r=0;for(let a=0,i=e.length;a<i;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Al.subVectors(e,this.center);let t=Al.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Al,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Al.copy(e.center).add(Lh)),this.expandByPoint(Al.copy(e.center).sub(Lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mr=new A,Bh=new A,zf=new A,sa=new A,Nh=new A,Hf=new A,Oh=new A,mu=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mr.copy(this.origin).addScaledVector(this.direction,t),mr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Bh.copy(e).add(t).multiplyScalar(.5),zf.copy(t).sub(e).normalize(),sa.copy(this.origin).sub(Bh);let a=e.distanceTo(t)*.5,i=-this.direction.dot(zf),s=sa.dot(this.direction),l=-sa.dot(zf),c=sa.lengthSq(),f=Math.abs(1-i*i),d,p,h,x;if(f>0)if(d=i*l-s,p=i*s-l,x=a*f,d>=0)if(p>=-x)if(p<=x){let m=1/f;d*=m,p*=m,h=d*(d+i*p+2*s)+p*(i*d+p+2*l)+c}else p=a,d=Math.max(0,-(i*p+s)),h=-d*d+p*(p+2*l)+c;else p=-a,d=Math.max(0,-(i*p+s)),h=-d*d+p*(p+2*l)+c;else p<=-x?(d=Math.max(0,-(-i*a+s)),p=d>0?-a:Math.min(Math.max(-a,-l),a),h=-d*d+p*(p+2*l)+c):p<=x?(d=0,p=Math.min(Math.max(-a,-l),a),h=p*(p+2*l)+c):(d=Math.max(0,-(i*a+s)),p=d>0?a:Math.min(Math.max(-a,-l),a),h=-d*d+p*(p+2*l)+c);else p=i>0?-a:a,d=Math.max(0,-(i*p+s)),h=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Bh).addScaledVector(zf,p),h}intersectSphere(e,t){mr.subVectors(e.center,this.origin);let n=mr.dot(this.direction),r=mr.dot(mr)-n*n,a=e.radius*e.radius;if(r>a)return null;let i=Math.sqrt(a-r),s=n-i,l=n+i;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,i,s,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),f>=0?(a=(e.min.y-p.y)*f,i=(e.max.y-p.y)*f):(a=(e.max.y-p.y)*f,i=(e.min.y-p.y)*f),n>i||a>r||((a>n||isNaN(n))&&(n=a),(i<r||isNaN(r))&&(r=i),d>=0?(s=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(s=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),n>l||s>r)||((s>n||n!==n)&&(n=s),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,mr)!==null}intersectTriangle(e,t,n,r,a){Nh.subVectors(t,e),Hf.subVectors(n,e),Oh.crossVectors(Nh,Hf);let i=this.direction.dot(Oh),s;if(i>0){if(r)return null;s=1}else if(i<0)s=-1,i=-i;else return null;sa.subVectors(this.origin,e);let l=s*this.direction.dot(Hf.crossVectors(sa,Hf));if(l<0)return null;let c=s*this.direction.dot(Nh.cross(sa));if(c<0||l+c>i)return null;let f=-s*sa.dot(Oh);return f<0?null:this.at(f/i,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class o{constructor(e,t,n,r,a,i,s,l,c,f,d,p,h,x,m,I){o.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,i,s,l,c,f,d,p,h,x,m,I)}set(e,t,n,r,a,i,s,l,c,f,d,p,h,x,m,I){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=r,u[1]=a,u[5]=i,u[9]=s,u[13]=l,u[2]=c,u[6]=f,u[10]=d,u[14]=p,u[3]=h,u[7]=x,u[11]=m,u[15]=I,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ji.setFromMatrixColumn(e,0).length(),a=1/ji.setFromMatrixColumn(e,1).length(),i=1/ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*i,t[9]=n[9]*i,t[10]=n[10]*i,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,i=Math.cos(n),s=Math.sin(n),l=Math.cos(r),c=Math.sin(r),f=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let p=i*f,h=i*d,x=s*f,m=s*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=h+x*c,t[5]=p-m*c,t[9]=-s*l,t[2]=m-p*c,t[6]=x+h*c,t[10]=i*l}else if(e.order==="YXZ"){let p=l*f,h=l*d,x=c*f,m=c*d;t[0]=p+m*s,t[4]=x*s-h,t[8]=i*c,t[1]=i*d,t[5]=i*f,t[9]=-s,t[2]=h*s-x,t[6]=m+p*s,t[10]=i*l}else if(e.order==="ZXY"){let p=l*f,h=l*d,x=c*f,m=c*d;t[0]=p-m*s,t[4]=-i*d,t[8]=x+h*s,t[1]=h+x*s,t[5]=i*f,t[9]=m-p*s,t[2]=-i*c,t[6]=s,t[10]=i*l}else if(e.order==="ZYX"){let p=i*f,h=i*d,x=s*f,m=s*d;t[0]=l*f,t[4]=x*c-h,t[8]=p*c+m,t[1]=l*d,t[5]=m*c+p,t[9]=h*c-x,t[2]=-c,t[6]=s*l,t[10]=i*l}else if(e.order==="YZX"){let p=i*l,h=i*c,x=s*l,m=s*c;t[0]=l*f,t[4]=m-p*d,t[8]=x*d+h,t[1]=d,t[5]=i*f,t[9]=-s*f,t[2]=-c*f,t[6]=h*d+x,t[10]=p-m*d}else if(e.order==="XZY"){let p=i*l,h=i*c,x=s*l,m=s*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=p*d+m,t[5]=i*f,t[9]=h*d-x,t[2]=x*d-h,t[6]=s*f,t[10]=m*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vC,e,SC)}lookAt(e,t,n){let r=this.elements;return jo.subVectors(e,t),jo.lengthSq()===0&&(jo.z=1),jo.normalize(),la.crossVectors(n,jo),la.lengthSq()===0&&(Math.abs(n.z)===1?jo.x+=1e-4:jo.z+=1e-4,jo.normalize(),la.crossVectors(n,jo)),la.normalize(),Vf.crossVectors(jo,la),r[0]=la.x,r[4]=Vf.x,r[8]=jo.x,r[1]=la.y,r[5]=Vf.y,r[9]=jo.y,r[2]=la.z,r[6]=Vf.z,r[10]=jo.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,i=n[0],s=n[4],l=n[8],c=n[12],f=n[1],d=n[5],p=n[9],h=n[13],x=n[2],m=n[6],I=n[10],u=n[14],g=n[3],y=n[7],v=n[11],S=n[15],b=r[0],E=r[4],T=r[8],w=r[12],_=r[1],R=r[5],P=r[9],N=r[13],O=r[2],Z=r[6],W=r[10],j=r[14],H=r[3],re=r[7],se=r[11],Se=r[15];return a[0]=i*b+s*_+l*O+c*H,a[4]=i*E+s*R+l*Z+c*re,a[8]=i*T+s*P+l*W+c*se,a[12]=i*w+s*N+l*j+c*Se,a[1]=f*b+d*_+p*O+h*H,a[5]=f*E+d*R+p*Z+h*re,a[9]=f*T+d*P+p*W+h*se,a[13]=f*w+d*N+p*j+h*Se,a[2]=x*b+m*_+I*O+u*H,a[6]=x*E+m*R+I*Z+u*re,a[10]=x*T+m*P+I*W+u*se,a[14]=x*w+m*N+I*j+u*Se,a[3]=g*b+y*_+v*O+S*H,a[7]=g*E+y*R+v*Z+S*re,a[11]=g*T+y*P+v*W+S*se,a[15]=g*w+y*N+v*j+S*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],i=e[1],s=e[5],l=e[9],c=e[13],f=e[2],d=e[6],p=e[10],h=e[14],x=e[3],m=e[7],I=e[11],u=e[15];return x*(+a*l*d-r*c*d-a*s*p+n*c*p+r*s*h-n*l*h)+m*(+t*l*h-t*c*p+a*i*p-r*i*h+r*c*f-a*l*f)+I*(+t*c*d-t*s*h-a*i*d+n*i*h+a*s*f-n*c*f)+u*(-r*s*f-t*l*d+t*s*p+r*i*d-n*i*p+n*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],i=e[4],s=e[5],l=e[6],c=e[7],f=e[8],d=e[9],p=e[10],h=e[11],x=e[12],m=e[13],I=e[14],u=e[15],g=d*I*c-m*p*c+m*l*h-s*I*h-d*l*u+s*p*u,y=x*p*c-f*I*c-x*l*h+i*I*h+f*l*u-i*p*u,v=f*m*c-x*d*c+x*s*h-i*m*h-f*s*u+i*d*u,S=x*d*l-f*m*l-x*s*p+i*m*p+f*s*I-i*d*I,b=t*g+n*y+r*v+a*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return e[0]=g*E,e[1]=(m*p*a-d*I*a-m*r*h+n*I*h+d*r*u-n*p*u)*E,e[2]=(s*I*a-m*l*a+m*r*c-n*I*c-s*r*u+n*l*u)*E,e[3]=(d*l*a-s*p*a-d*r*c+n*p*c+s*r*h-n*l*h)*E,e[4]=y*E,e[5]=(f*I*a-x*p*a+x*r*h-t*I*h-f*r*u+t*p*u)*E,e[6]=(x*l*a-i*I*a-x*r*c+t*I*c+i*r*u-t*l*u)*E,e[7]=(i*p*a-f*l*a+f*r*c-t*p*c-i*r*h+t*l*h)*E,e[8]=v*E,e[9]=(x*d*a-f*m*a-x*n*h+t*m*h+f*n*u-t*d*u)*E,e[10]=(i*m*a-x*s*a+x*n*c-t*m*c-i*n*u+t*s*u)*E,e[11]=(f*s*a-i*d*a-f*n*c+t*d*c+i*n*h-t*s*h)*E,e[12]=S*E,e[13]=(f*m*r-x*d*r+x*n*p-t*m*p-f*n*I+t*d*I)*E,e[14]=(x*s*r-i*m*r-x*n*l+t*m*l+i*n*I-t*s*I)*E,e[15]=(i*d*r-f*s*r+f*n*l-t*d*l-i*n*p+t*s*p)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,i=e.x,s=e.y,l=e.z,c=a*i,f=a*s;return this.set(c*i+n,c*s-r*l,c*l+r*s,0,c*s+r*l,f*s+n,f*l-r*i,0,c*l-r*s,f*l+r*i,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,i){return this.set(1,n,a,0,e,1,i,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,i=t._y,s=t._z,l=t._w,c=a+a,f=i+i,d=s+s,p=a*c,h=a*f,x=a*d,m=i*f,I=i*d,u=s*d,g=l*c,y=l*f,v=l*d,S=n.x,b=n.y,E=n.z;return r[0]=(1-(m+u))*S,r[1]=(h+v)*S,r[2]=(x-y)*S,r[3]=0,r[4]=(h-v)*b,r[5]=(1-(p+u))*b,r[6]=(I+g)*b,r[7]=0,r[8]=(x+y)*E,r[9]=(I-g)*E,r[10]=(1-(p+m))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,a=ji.set(r[0],r[1],r[2]).length(),i=ji.set(r[4],r[5],r[6]).length(),s=ji.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],bn.copy(this);let c=1/a,f=1/i,d=1/s;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=f,bn.elements[5]*=f,bn.elements[6]*=f,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,t.setFromRotationMatrix(bn),n.x=a,n.y=i,n.z=s,this}makePerspective(e,t,n,r,a,i,s=_r){let l=this.elements,c=2*a/(t-e),f=2*a/(n-r),d=(t+e)/(t-e),p=(n+r)/(n-r),h,x;if(s===_r)h=-(i+a)/(i-a),x=-2*i*a/(i-a);else if(s===uu)h=-i/(i-a),x=-i*a/(i-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,a,i,s=_r){let l=this.elements,c=1/(t-e),f=1/(n-r),d=1/(i-a),p=(t+e)*c,h=(n+r)*f,x,m;if(s===_r)x=(i+a)*d,m=-2*d;else if(s===uu)x=a*d,m=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=m,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ji=new A,bn=new ft,vC=new A(0,0,0),SC=new A(1,1,1),la=new A,Vf=new A,jo=new A,eS=new ft,tS=new Pt,Ho=class o{constructor(e=0,t=0,n=0,r=o.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],i=r[4],s=r[8],l=r[1],c=r[5],f=r[9],d=r[2],p=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(yo(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-i,a)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yo(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(s,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(yo(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-i,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-yo(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-i,c));break;case"YZX":this._z=Math.asin(yo(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(s,h));break;case"XZY":this._z=Math.asin(-yo(i,-1,1)),Math.abs(i)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(s,a)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return eS.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eS,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tS.setFromEuler(this),this.setFromQuaternion(tS,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ho.DEFAULT_ORDER="XYZ";var zl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_C=0,oS=new A,Qi=new Pt,xr=new ft,Gf=new A,Fl=new A,MC=new A,wC=new Pt,nS=new A(1,0,0),rS=new A(0,1,0),aS=new A(0,0,1),iS={type:"added"},bC={type:"removed"},Ji={type:"childadded",child:null},Uh={type:"childremoved",child:null},Rn=class o extends ma{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_C++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let e=new A,t=new Ho,n=new Pt,r=new A(1,1,1);function a(){n.setFromEuler(t,!1)}function i(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(i),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new ze}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=o.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=o.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.premultiply(Qi),this}rotateX(e){return this.rotateOnAxis(nS,e)}rotateY(e){return this.rotateOnAxis(rS,e)}rotateZ(e){return this.rotateOnAxis(aS,e)}translateOnAxis(e,t){return oS.copy(e).applyQuaternion(this.quaternion),this.position.add(oS.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nS,e)}translateY(e){return this.translateOnAxis(rS,e)}translateZ(e){return this.translateOnAxis(aS,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gf.copy(e):Gf.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(Fl,Gf,this.up):xr.lookAt(Gf,Fl,this.up),this.quaternion.setFromRotationMatrix(xr),r&&(xr.extractRotation(r.matrixWorld),Qi.setFromRotationMatrix(xr),this.quaternion.premultiply(Qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(iS),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bC),Uh.child=e,this.dispatchEvent(Uh),Uh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(iS),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let i=this.children[n].getObjectByProperty(e,t);if(i!==void 0)return i}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,i=r.length;a<i;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fl,e,MC),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fl,wC,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,i=r.length;a<i;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(s=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(a(e.materials,this.material[l]));r.material=s}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let s=0;s<this.children.length;s++)r.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];r.animations.push(a(e.animations,l))}}if(t){let s=i(e.geometries),l=i(e.materials),c=i(e.textures),f=i(e.images),d=i(e.shapes),p=i(e.skeletons),h=i(e.animations),x=i(e.nodes);s.length>0&&(n.geometries=s),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),h.length>0&&(n.animations=h),x.length>0&&(n.nodes=x)}return n.object=r,n;function i(s){let l=[];for(let c in s){let f=s[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Rn.DEFAULT_UP=new A(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new A,gr=new A,zh=new A,Ir=new A,es=new A,ts=new A,sS=new A,Hh=new A,Vh=new A,Gh=new A,Wh=new ot,qh=new ot,Xh=new ot,$a=class o{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Cn.subVectors(e,t),r.cross(Cn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){Cn.subVectors(r,t),gr.subVectors(n,t),zh.subVectors(e,t);let i=Cn.dot(Cn),s=Cn.dot(gr),l=Cn.dot(zh),c=gr.dot(gr),f=gr.dot(zh),d=i*c-s*s;if(d===0)return a.set(0,0,0),null;let p=1/d,h=(c*l-s*f)*p,x=(i*f-s*l)*p;return a.set(1-h-x,x,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ir)===null?!1:Ir.x>=0&&Ir.y>=0&&Ir.x+Ir.y<=1}static getInterpolation(e,t,n,r,a,i,s,l){return this.getBarycoord(e,t,n,r,Ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ir.x),l.addScaledVector(i,Ir.y),l.addScaledVector(s,Ir.z),l)}static getInterpolatedAttribute(e,t,n,r,a,i){return Wh.setScalar(0),qh.setScalar(0),Xh.setScalar(0),Wh.fromBufferAttribute(e,t),qh.fromBufferAttribute(e,n),Xh.fromBufferAttribute(e,r),i.setScalar(0),i.addScaledVector(Wh,a.x),i.addScaledVector(qh,a.y),i.addScaledVector(Xh,a.z),i}static isFrontFacing(e,t,n,r){return Cn.subVectors(n,t),gr.subVectors(e,t),Cn.cross(gr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),gr.subVectors(this.a,this.b),Cn.cross(gr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return o.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return o.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return o.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return o.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return o.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,i,s;es.subVectors(r,n),ts.subVectors(a,n),Hh.subVectors(e,n);let l=es.dot(Hh),c=ts.dot(Hh);if(l<=0&&c<=0)return t.copy(n);Vh.subVectors(e,r);let f=es.dot(Vh),d=ts.dot(Vh);if(f>=0&&d<=f)return t.copy(r);let p=l*d-f*c;if(p<=0&&l>=0&&f<=0)return i=l/(l-f),t.copy(n).addScaledVector(es,i);Gh.subVectors(e,a);let h=es.dot(Gh),x=ts.dot(Gh);if(x>=0&&h<=x)return t.copy(a);let m=h*c-l*x;if(m<=0&&c>=0&&x<=0)return s=c/(c-x),t.copy(n).addScaledVector(ts,s);let I=f*x-h*d;if(I<=0&&d-f>=0&&h-x>=0)return sS.subVectors(a,r),s=(d-f)/(d-f+(h-x)),t.copy(r).addScaledVector(sS,s);let u=1/(I+m+p);return i=m*u,s=p*u,t.copy(n).addScaledVector(es,i).addScaledVector(ts,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},n1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ca={h:0,s:0,l:0},Wf={h:0,s:0,l:0};function Yh(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Io){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Je.workingColorSpace){if(e=Cx(e,1),t=yo(t,0,1),n=yo(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,i=2*n-a;this.r=Yh(i,a,e+1/3),this.g=Yh(i,a,e),this.b=Yh(i,a,e-1/3)}return Je.toWorkingColorSpace(this,r),this}setStyle(e,t=Io){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,i=r[1],s=r[2];switch(i){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],i=a.length;if(i===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Io){let n=n1[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Io){return Je.fromWorkingColorSpace(go.copy(this),e),Math.round(yo(go.r*255,0,255))*65536+Math.round(yo(go.g*255,0,255))*256+Math.round(yo(go.b*255,0,255))}getHexString(e=Io){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(go.copy(this),t);let n=go.r,r=go.g,a=go.b,i=Math.max(n,r,a),s=Math.min(n,r,a),l,c,f=(s+i)/2;if(s===i)l=0,c=0;else{let d=i-s;switch(c=f<=.5?d/(i+s):d/(2-i-s),i){case n:l=(r-a)/d+(r<a?6:0);break;case r:l=(a-n)/d+2;break;case a:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(go.copy(this),t),e.r=go.r,e.g=go.g,e.b=go.b,e}getStyle(e=Io){Je.fromWorkingColorSpace(go.copy(this),e);let t=go.r,n=go.g,r=go.b;return e!==Io?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ca),this.setHSL(ca.h+e,ca.s+t,ca.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ca),e.getHSL(Wf);let n=Ll(ca.h,Wf.h,t),r=Ll(ca.s,Wf.s,t),a=Ll(ca.l,Wf.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},go=new He;He.NAMES=n1;var CC=0,gs=class extends ma{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:CC++}),this.uuid=Mr(),this.name="",this.blending=ss,this.side=ha,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=us,this.blendEquation=Za,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(n.blending=this.blending),this.side!==ha&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nl&&(n.blendSrc=this.blendSrc),this.blendDst!==us&&(n.blendDst=this.blendDst),this.blendEquation!==Za&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wv&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){let i=[];for(let s in a){let l=a[s];delete l.metadata,i.push(l)}return i}if(t){let a=r(e.textures),i=r(e.images);a.length>0&&(n.textures=a),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pn=class extends gs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ho,this.combine=VS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new A,qf=new tt,Ao=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hm,this.updateRanges=[],this.gpuType=Sr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qf.fromBufferAttribute(this,t),qf.applyMatrix3(e),this.setXY(t,qf.x,qf.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=En(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=En(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=En(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=En(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array),a=lt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hm&&(e.usage=this.usage),e}};var xu=class extends Ao{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gu=class extends Ao{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Rt=class extends Ao{constructor(e,t,n){super(new Float32Array(e),t,n)}},EC=0,dn=new ft,Kh=new Rn,os=new A,Qo=new zo,Rl=new zo,Zt=new A,Vo=class o extends ma{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:EC++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(o1(e)?gu:xu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new ze().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return Kh.lookAt(e),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let i=e[r];n.push(i.x,i.y,i.z||0)}this.setAttribute("position",new Rt(n,3))}else{for(let n=0,r=t.count;n<r;n++){let a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];Qo.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Qo.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Qo.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Qo.min),this.boundingBox.expandByPoint(Qo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(Qo.setFromBufferAttribute(e),t)for(let a=0,i=t.length;a<i;a++){let s=t[a];Rl.setFromBufferAttribute(s),this.morphTargetsRelative?(Zt.addVectors(Qo.min,Rl.min),Qo.expandByPoint(Zt),Zt.addVectors(Qo.max,Rl.max),Qo.expandByPoint(Zt)):(Qo.expandByPoint(Rl.min),Qo.expandByPoint(Rl.max))}Qo.getCenter(n);let r=0;for(let a=0,i=e.count;a<i;a++)Zt.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Zt));if(t)for(let a=0,i=t.length;a<i;a++){let s=t[a],l=this.morphTargetsRelative;for(let c=0,f=s.count;c<f;c++)Zt.fromBufferAttribute(s,c),l&&(os.fromBufferAttribute(e,c),Zt.add(os)),r=Math.max(r,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ao(new Float32Array(4*n.count),4));let i=this.getAttribute("tangent"),s=[],l=[];for(let T=0;T<n.count;T++)s[T]=new A,l[T]=new A;let c=new A,f=new A,d=new A,p=new tt,h=new tt,x=new tt,m=new A,I=new A;function u(T,w,_){c.fromBufferAttribute(n,T),f.fromBufferAttribute(n,w),d.fromBufferAttribute(n,_),p.fromBufferAttribute(a,T),h.fromBufferAttribute(a,w),x.fromBufferAttribute(a,_),f.sub(c),d.sub(c),h.sub(p),x.sub(p);let R=1/(h.x*x.y-x.x*h.y);isFinite(R)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(d,-h.y).multiplyScalar(R),I.copy(d).multiplyScalar(h.x).addScaledVector(f,-x.x).multiplyScalar(R),s[T].add(m),s[w].add(m),s[_].add(m),l[T].add(I),l[w].add(I),l[_].add(I))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let T=0,w=g.length;T<w;++T){let _=g[T],R=_.start,P=_.count;for(let N=R,O=R+P;N<O;N+=3)u(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let y=new A,v=new A,S=new A,b=new A;function E(T){S.fromBufferAttribute(r,T),b.copy(S);let w=s[T];y.copy(w),y.sub(S.multiplyScalar(S.dot(w))).normalize(),v.crossVectors(b,w);let R=v.dot(l[T])<0?-1:1;i.setXYZW(T,y.x,y.y,y.z,R)}for(let T=0,w=g.length;T<w;++T){let _=g[T],R=_.start,P=_.count;for(let N=R,O=R+P;N<O;N+=3)E(e.getX(N+0)),E(e.getX(N+1)),E(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ao(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);let r=new A,a=new A,i=new A,s=new A,l=new A,c=new A,f=new A,d=new A;if(e)for(let p=0,h=e.count;p<h;p+=3){let x=e.getX(p+0),m=e.getX(p+1),I=e.getX(p+2);r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),i.fromBufferAttribute(t,I),f.subVectors(i,a),d.subVectors(r,a),f.cross(d),s.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,I),s.add(f),l.add(f),c.add(f),n.setXYZ(x,s.x,s.y,s.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(I,c.x,c.y,c.z)}else for(let p=0,h=t.count;p<h;p+=3)r.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),i.fromBufferAttribute(t,p+2),f.subVectors(i,a),d.subVectors(r,a),f.cross(d),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(s,l){let c=s.array,f=s.itemSize,d=s.normalized,p=new c.constructor(l.length*f),h=0,x=0;for(let m=0,I=l.length;m<I;m++){s.isInterleavedBufferAttribute?h=l[m]*s.data.stride+s.offset:h=l[m]*f;for(let u=0;u<f;u++)p[x++]=c[h++]}return new Ao(p,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new o,n=this.index.array,r=this.attributes;for(let s in r){let l=r[s],c=e(l,n);t.setAttribute(s,c)}let a=this.morphAttributes;for(let s in a){let l=[],c=a[s];for(let f=0,d=c.length;f<d;f++){let p=c[f],h=e(p,n);l.push(h)}t.morphAttributes[s]=l}t.morphTargetsRelative=this.morphTargetsRelative;let i=this.groups;for(let s=0,l=i.length;s<l;s++){let c=i[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,p=c.length;d<p;d++){let h=c[d];f.push(h.toJSON(e.data))}f.length>0&&(r[l]=f,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let i=this.groups;i.length>0&&(e.data.groups=JSON.parse(JSON.stringify(i)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let a=e.morphAttributes;for(let c in a){let f=[],d=a[c];for(let p=0,h=d.length;p<h;p++)f.push(d[p].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let i=e.groups;for(let c=0,f=i.length;c<f;c++){let d=i[c];this.addGroup(d.start,d.count,d.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lS=new ft,Wa=new mu,Xf=new Fn,cS=new A,Yf=new A,Kf=new A,Zf=new A,Zh=new A,$f=new A,fS=new A,jf=new A,Lt=class extends Rn{constructor(e=new Vo,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,i=r.length;a<i;a++){let s=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,i=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){$f.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let f=s[l],d=a[l];f!==0&&(Zh.fromBufferAttribute(d,e),i?$f.addScaledVector(Zh,f):$f.addScaledVector(Zh.sub(t),f))}t.add($f)}return t}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xf.copy(n.boundingSphere),Xf.applyMatrix4(a),Wa.copy(e.ray).recast(e.near),!(Xf.containsPoint(Wa.origin)===!1&&(Wa.intersectSphere(Xf,cS)===null||Wa.origin.distanceToSquared(cS)>(e.far-e.near)**2))&&(lS.copy(a).invert(),Wa.copy(e.ray).applyMatrix4(lS),!(n.boundingBox!==null&&Wa.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wa)))}_computeIntersections(e,t,n){let r,a=this.geometry,i=this.material,s=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,d=a.attributes.normal,p=a.groups,h=a.drawRange;if(s!==null)if(Array.isArray(i))for(let x=0,m=p.length;x<m;x++){let I=p[x],u=i[I.materialIndex],g=Math.max(I.start,h.start),y=Math.min(s.count,Math.min(I.start+I.count,h.start+h.count));for(let v=g,S=y;v<S;v+=3){let b=s.getX(v),E=s.getX(v+1),T=s.getX(v+2);r=Qf(this,u,e,n,c,f,d,b,E,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=I.materialIndex,t.push(r))}}else{let x=Math.max(0,h.start),m=Math.min(s.count,h.start+h.count);for(let I=x,u=m;I<u;I+=3){let g=s.getX(I),y=s.getX(I+1),v=s.getX(I+2);r=Qf(this,i,e,n,c,f,d,g,y,v),r&&(r.faceIndex=Math.floor(I/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(i))for(let x=0,m=p.length;x<m;x++){let I=p[x],u=i[I.materialIndex],g=Math.max(I.start,h.start),y=Math.min(l.count,Math.min(I.start+I.count,h.start+h.count));for(let v=g,S=y;v<S;v+=3){let b=v,E=v+1,T=v+2;r=Qf(this,u,e,n,c,f,d,b,E,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=I.materialIndex,t.push(r))}}else{let x=Math.max(0,h.start),m=Math.min(l.count,h.start+h.count);for(let I=x,u=m;I<u;I+=3){let g=I,y=I+1,v=I+2;r=Qf(this,i,e,n,c,f,d,g,y,v),r&&(r.faceIndex=Math.floor(I/3),t.push(r))}}}};function TC(o,e,t,n,r,a,i,s){let l;if(e.side===Uo?l=n.intersectTriangle(i,a,r,!0,s):l=n.intersectTriangle(r,a,i,e.side===ha,s),l===null)return null;jf.copy(s),jf.applyMatrix4(o.matrixWorld);let c=t.ray.origin.distanceTo(jf);return c<t.near||c>t.far?null:{distance:c,point:jf.clone(),object:o}}function Qf(o,e,t,n,r,a,i,s,l,c){o.getVertexPosition(s,Yf),o.getVertexPosition(l,Kf),o.getVertexPosition(c,Zf);let f=TC(o,e,t,n,Yf,Kf,Zf,fS);if(f){let d=new A;$a.getBarycoord(fS,Yf,Kf,Zf,d),r&&(f.uv=$a.getInterpolatedAttribute(r,s,l,c,d,new tt)),a&&(f.uv1=$a.getInterpolatedAttribute(a,s,l,c,d,new tt)),i&&(f.normal=$a.getInterpolatedAttribute(i,s,l,c,d,new A),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a:s,b:l,c,normal:new A,materialIndex:0};$a.getNormal(Yf,Kf,Zf,p.normal),f.face=p,f.barycoord=d}return f}var Hl=class o extends Vo{constructor(e=1,t=1,n=1,r=1,a=1,i=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:i};let s=this;r=Math.floor(r),a=Math.floor(a),i=Math.floor(i);let l=[],c=[],f=[],d=[],p=0,h=0;x("z","y","x",-1,-1,n,t,e,i,a,0),x("z","y","x",1,-1,n,t,-e,i,a,1),x("x","z","y",1,1,e,n,t,r,i,2),x("x","z","y",1,-1,e,n,-t,r,i,3),x("x","y","z",1,-1,e,t,n,r,a,4),x("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(f,3)),this.setAttribute("uv",new Rt(d,2));function x(m,I,u,g,y,v,S,b,E,T,w){let _=v/E,R=S/T,P=v/2,N=S/2,O=b/2,Z=E+1,W=T+1,j=0,H=0,re=new A;for(let se=0;se<W;se++){let Se=se*R-N;for(let Fe=0;Fe<Z;Fe++){let Ke=Fe*_-P;re[m]=Ke*g,re[I]=Se*y,re[u]=O,c.push(re.x,re.y,re.z),re[m]=0,re[I]=0,re[u]=b>0?1:-1,f.push(re.x,re.y,re.z),d.push(Fe/E),d.push(1-se/T),j+=1}}for(let se=0;se<T;se++)for(let Se=0;Se<E;Se++){let Fe=p+Se+Z*se,Ke=p+Se+Z*(se+1),K=p+(Se+1)+Z*(se+1),oe=p+(Se+1)+Z*se;l.push(Fe,Ke,oe),l.push(Ke,K,oe),H+=6}s.addGroup(h,H,w),h+=H,p+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Is(o){let e={};for(let t in o){e[t]={};for(let n in o[t]){let r=o[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Eo(o){let e={};for(let t=0;t<o.length;t++){let n=Is(o[t]);for(let r in n)e[r]=n[r]}return e}function AC(o){let e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function r1(o){let e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var Du={clone:Is,merge:Eo},FC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,RC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ro=class extends gs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=FC,this.fragmentShader=RC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=AC(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let i=this.uniforms[r].value;i&&i.isTexture?t.uniforms[r]={type:"t",value:i.toJSON(e).uuid}:i&&i.isColor?t.uniforms[r]={type:"c",value:i.getHex()}:i&&i.isVector2?t.uniforms[r]={type:"v2",value:i.toArray()}:i&&i.isVector3?t.uniforms[r]={type:"v3",value:i.toArray()}:i&&i.isVector4?t.uniforms[r]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?t.uniforms[r]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?t.uniforms[r]={type:"m4",value:i.toArray()}:t.uniforms[r]={value:i}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Iu=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=_r}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fa=new A,uS=new tt,dS=new tt,To=class extends Iu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ul*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ul*2*Math.atan(Math.tan(kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fa.x,fa.y).multiplyScalar(-e/fa.z),fa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fa.x,fa.y).multiplyScalar(-e/fa.z)}getViewSize(e,t){return this.getViewBounds(e,uS,dS),t.subVectors(dS,uS)}setViewOffset(e,t,n,r,a,i){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=i,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,i=this.view;if(this.view!==null&&this.view.enabled){let l=i.fullWidth,c=i.fullHeight;a+=i.offsetX*r/l,t-=i.offsetY*n/c,r*=i.width/l,n*=i.height/c}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ns=-90,rs=1,qm=class extends Rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new To(ns,rs,e,t);r.layers=this.layers,this.add(r);let a=new To(ns,rs,e,t);a.layers=this.layers,this.add(a);let i=new To(ns,rs,e,t);i.layers=this.layers,this.add(i);let s=new To(ns,rs,e,t);s.layers=this.layers,this.add(s);let l=new To(ns,rs,e,t);l.layers=this.layers,this.add(l);let c=new To(ns,rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,i,s,l]=t;for(let c of t)this.remove(c);if(e===_r)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),i.up.set(0,0,1),i.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===uu)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),i.up.set(0,0,-1),i.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,i,s,l,c,f]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,a),e.setRenderTarget(n,1,r),e.render(t,i),e.setRenderTarget(n,2,r),e.render(t,s),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(d,p,h),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},yu=class extends Fo{constructor(e,t,n,r,a,i,s,l,c,f){e=e!==void 0?e:[],t=t!==void 0?t:ps,super(e,t,n,r,a,i,s,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xm=class extends Cr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new yu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Hl(5,5,5),a=new Ro({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Uo,blending:da});a.uniforms.tEquirect.value=t;let i=new Lt(r,a),s=t.minFilter;return t.minFilter===Ja&&(t.minFilter=Wn),new qm(1,10,this).update(e,i),t.minFilter=s,i.geometry.dispose(),i.material.dispose(),this}clear(e,t,n,r){let a=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(a)}},$h=new A,PC=new A,DC=new ze,vr=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=$h.subVectors(n,t).cross(PC.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($h),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||DC.getNormalMatrix(e),r=this.coplanarPoint($h).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qa=new Fn,Jf=new A,vu=class{constructor(e=new vr,t=new vr,n=new vr,r=new vr,a=new vr,i=new vr){this.planes=[e,t,n,r,a,i]}set(e,t,n,r,a,i){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(n),s[3].copy(r),s[4].copy(a),s[5].copy(i),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_r){let n=this.planes,r=e.elements,a=r[0],i=r[1],s=r[2],l=r[3],c=r[4],f=r[5],d=r[6],p=r[7],h=r[8],x=r[9],m=r[10],I=r[11],u=r[12],g=r[13],y=r[14],v=r[15];if(n[0].setComponents(l-a,p-c,I-h,v-u).normalize(),n[1].setComponents(l+a,p+c,I+h,v+u).normalize(),n[2].setComponents(l+i,p+f,I+x,v+g).normalize(),n[3].setComponents(l-i,p-f,I-x,v-g).normalize(),n[4].setComponents(l-s,p-d,I-m,v-y).normalize(),t===_r)n[5].setComponents(l+s,p+d,I+m,v+y).normalize();else if(t===uu)n[5].setComponents(s,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qa)}intersectsSprite(e){return qa.center.set(0,0,0),qa.radius=.7071067811865476,qa.applyMatrix4(e.matrixWorld),this.intersectsSphere(qa)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Jf.x=r.normal.x>0?e.max.x:e.min.x,Jf.y=r.normal.y>0?e.max.y:e.min.y,Jf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Jf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function a1(){let o=null,e=!1,t=null,n=null;function r(a,i){t(a,i),n=o.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=o.requestAnimationFrame(r),e=!0)},stop:function(){o.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){o=a}}}function kC(o){let e=new WeakMap;function t(s,l){let c=s.array,f=s.usage,d=c.byteLength,p=o.createBuffer();o.bindBuffer(l,p),o.bufferData(l,c,f),s.onUploadCallback();let h;if(c instanceof Float32Array)h=o.FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?h=o.HALF_FLOAT:h=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=o.SHORT;else if(c instanceof Uint32Array)h=o.UNSIGNED_INT;else if(c instanceof Int32Array)h=o.INT;else if(c instanceof Int8Array)h=o.BYTE;else if(c instanceof Uint8Array)h=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:d}}function n(s,l,c){let f=l.array,d=l.updateRanges;if(o.bindBuffer(c,s),d.length===0)o.bufferSubData(c,0,f);else{d.sort((h,x)=>h.start-x.start);let p=0;for(let h=1;h<d.length;h++){let x=d[p],m=d[h];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,d[p]=m)}d.length=p+1;for(let h=0,x=d.length;h<x;h++){let m=d[h];o.bufferSubData(c,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);let l=e.get(s);l&&(o.deleteBuffer(l.buffer),e.delete(s))}function i(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let f=e.get(s);(!f||f.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let c=e.get(s);if(c===void 0)e.set(s,t(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,s,l),c.version=s.version}}return{get:r,remove:a,update:i}}var Er=class o extends Vo{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,i=t/2,s=Math.floor(n),l=Math.floor(r),c=s+1,f=l+1,d=e/s,p=t/l,h=[],x=[],m=[],I=[];for(let u=0;u<f;u++){let g=u*p-i;for(let y=0;y<c;y++){let v=y*d-a;x.push(v,-g,0),m.push(0,0,1),I.push(y/s),I.push(1-u/l)}}for(let u=0;u<l;u++)for(let g=0;g<s;g++){let y=g+c*u,v=g+c*(u+1),S=g+1+c*(u+1),b=g+1+c*u;h.push(y,v,b),h.push(v,S,b)}this.setIndex(h),this.setAttribute("position",new Rt(x,3)),this.setAttribute("normal",new Rt(m,3)),this.setAttribute("uv",new Rt(I,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.width,e.height,e.widthSegments,e.heightSegments)}},LC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,BC=`#ifdef USE_ALPHAHASH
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
#endif`,NC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,OC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,UC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,HC=`#ifdef USE_AOMAP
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
#endif`,VC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,GC=`#ifdef USE_BATCHING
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
#endif`,WC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,XC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,YC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,KC=`#ifdef USE_IRIDESCENCE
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
#endif`,ZC=`#ifdef USE_BUMPMAP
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
#endif`,$C=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,QC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,JC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,oE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rE=`#define PI 3.141592653589793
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
} // validated`,aE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,iE=`vec3 transformedNormal = objectNormal;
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
#endif`,sE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uE="gl_FragColor = linearToOutputTexel( gl_FragColor );",dE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pE=`#ifdef USE_ENVMAP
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
#endif`,hE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mE=`#ifdef USE_ENVMAP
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
#endif`,xE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gE=`#ifdef USE_ENVMAP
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
#endif`,IE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,SE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_E=`#ifdef USE_GRADIENTMAP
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
}`,ME=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,CE=`uniform bool receiveShadow;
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
#endif`,EE=`#ifdef USE_ENVMAP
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
#endif`,TE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,AE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,FE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,RE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,PE=`PhysicalMaterial material;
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
#endif`,DE=`struct PhysicalMaterial {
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
}`,kE=`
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
#endif`,LE=`#if defined( RE_IndirectDiffuse )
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
#endif`,BE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,NE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,OE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,HE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,VE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,GE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,WE=`#if defined( USE_POINTS_UV )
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
#endif`,qE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,XE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,YE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ZE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$E=`#ifdef USE_MORPHTARGETS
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
#endif`,jE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,JE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nT=`#ifdef USE_NORMALMAP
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
#endif`,rT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yT=`float getShadowMask() {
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
}`,vT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ST=`#ifdef USE_SKINNING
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
#endif`,_T=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,MT=`#ifdef USE_SKINNING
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
#endif`,wT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,CT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ET=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,TT=`#ifdef USE_TRANSMISSION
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
#endif`,AT=`#ifdef USE_TRANSMISSION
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
#endif`,FT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,LT=`uniform sampler2D t2D;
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
}`,BT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NT=`#ifdef ENVMAP_TYPE_CUBE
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
}`,OT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zT=`#include <common>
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
}`,HT=`#if DEPTH_PACKING == 3200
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
}`,VT=`#define DISTANCE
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
}`,GT=`#define DISTANCE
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
}`,WT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XT=`uniform float scale;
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
}`,YT=`uniform vec3 diffuse;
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
}`,KT=`#include <common>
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
}`,ZT=`uniform vec3 diffuse;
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
}`,$T=`#define LAMBERT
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
}`,jT=`#define LAMBERT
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
}`,QT=`#define MATCAP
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
}`,JT=`#define MATCAP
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
}`,eA=`#define NORMAL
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
}`,tA=`#define NORMAL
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
}`,oA=`#define PHONG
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
}`,nA=`#define PHONG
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
}`,rA=`#define STANDARD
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
}`,aA=`#define STANDARD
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
}`,iA=`#define TOON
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
}`,sA=`#define TOON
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
}`,lA=`uniform float size;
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
}`,cA=`uniform vec3 diffuse;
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
}`,fA=`#include <common>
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
}`,uA=`uniform vec3 color;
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
}`,dA=`uniform float rotation;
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
}`,pA=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:LC,alphahash_pars_fragment:BC,alphamap_fragment:NC,alphamap_pars_fragment:OC,alphatest_fragment:UC,alphatest_pars_fragment:zC,aomap_fragment:HC,aomap_pars_fragment:VC,batching_pars_vertex:GC,batching_vertex:WC,begin_vertex:qC,beginnormal_vertex:XC,bsdfs:YC,iridescence_fragment:KC,bumpmap_pars_fragment:ZC,clipping_planes_fragment:$C,clipping_planes_pars_fragment:jC,clipping_planes_pars_vertex:QC,clipping_planes_vertex:JC,color_fragment:eE,color_pars_fragment:tE,color_pars_vertex:oE,color_vertex:nE,common:rE,cube_uv_reflection_fragment:aE,defaultnormal_vertex:iE,displacementmap_pars_vertex:sE,displacementmap_vertex:lE,emissivemap_fragment:cE,emissivemap_pars_fragment:fE,colorspace_fragment:uE,colorspace_pars_fragment:dE,envmap_fragment:pE,envmap_common_pars_fragment:hE,envmap_pars_fragment:mE,envmap_pars_vertex:xE,envmap_physical_pars_fragment:EE,envmap_vertex:gE,fog_vertex:IE,fog_pars_vertex:yE,fog_fragment:vE,fog_pars_fragment:SE,gradientmap_pars_fragment:_E,lightmap_pars_fragment:ME,lights_lambert_fragment:wE,lights_lambert_pars_fragment:bE,lights_pars_begin:CE,lights_toon_fragment:TE,lights_toon_pars_fragment:AE,lights_phong_fragment:FE,lights_phong_pars_fragment:RE,lights_physical_fragment:PE,lights_physical_pars_fragment:DE,lights_fragment_begin:kE,lights_fragment_maps:LE,lights_fragment_end:BE,logdepthbuf_fragment:NE,logdepthbuf_pars_fragment:OE,logdepthbuf_pars_vertex:UE,logdepthbuf_vertex:zE,map_fragment:HE,map_pars_fragment:VE,map_particle_fragment:GE,map_particle_pars_fragment:WE,metalnessmap_fragment:qE,metalnessmap_pars_fragment:XE,morphinstance_vertex:YE,morphcolor_vertex:KE,morphnormal_vertex:ZE,morphtarget_pars_vertex:$E,morphtarget_vertex:jE,normal_fragment_begin:QE,normal_fragment_maps:JE,normal_pars_fragment:eT,normal_pars_vertex:tT,normal_vertex:oT,normalmap_pars_fragment:nT,clearcoat_normal_fragment_begin:rT,clearcoat_normal_fragment_maps:aT,clearcoat_pars_fragment:iT,iridescence_pars_fragment:sT,opaque_fragment:lT,packing:cT,premultiplied_alpha_fragment:fT,project_vertex:uT,dithering_fragment:dT,dithering_pars_fragment:pT,roughnessmap_fragment:hT,roughnessmap_pars_fragment:mT,shadowmap_pars_fragment:xT,shadowmap_pars_vertex:gT,shadowmap_vertex:IT,shadowmask_pars_fragment:yT,skinbase_vertex:vT,skinning_pars_vertex:ST,skinning_vertex:_T,skinnormal_vertex:MT,specularmap_fragment:wT,specularmap_pars_fragment:bT,tonemapping_fragment:CT,tonemapping_pars_fragment:ET,transmission_fragment:TT,transmission_pars_fragment:AT,uv_pars_fragment:FT,uv_pars_vertex:RT,uv_vertex:PT,worldpos_vertex:DT,background_vert:kT,background_frag:LT,backgroundCube_vert:BT,backgroundCube_frag:NT,cube_vert:OT,cube_frag:UT,depth_vert:zT,depth_frag:HT,distanceRGBA_vert:VT,distanceRGBA_frag:GT,equirect_vert:WT,equirect_frag:qT,linedashed_vert:XT,linedashed_frag:YT,meshbasic_vert:KT,meshbasic_frag:ZT,meshlambert_vert:$T,meshlambert_frag:jT,meshmatcap_vert:QT,meshmatcap_frag:JT,meshnormal_vert:eA,meshnormal_frag:tA,meshphong_vert:oA,meshphong_frag:nA,meshphysical_vert:rA,meshphysical_frag:aA,meshtoon_vert:iA,meshtoon_frag:sA,points_vert:lA,points_frag:cA,shadow_vert:fA,shadow_frag:uA,sprite_vert:dA,sprite_frag:pA},ie={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},oo={basic:{uniforms:Eo([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Eo([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new He(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Eo([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Eo([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Eo([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new He(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Eo([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Eo([ie.points,ie.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Eo([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Eo([ie.common,ie.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Eo([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Eo([ie.sprite,ie.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Eo([ie.common,ie.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Eo([ie.lights,ie.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};oo.physical={uniforms:Eo([oo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var eu={r:0,b:0,g:0},Xa=new Ho,hA=new ft;function mA(o,e,t,n,r,a,i){let s=new He(0),l=a===!0?0:1,c,f,d=null,p=0,h=null;function x(g){let y=g.isScene===!0?g.background:null;return y&&y.isTexture&&(y=(g.backgroundBlurriness>0?t:e).get(y)),y}function m(g){let y=!1,v=x(g);v===null?u(s,l):v&&v.isColor&&(u(v,1),y=!0);let S=o.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,i):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,i),(o.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function I(g,y){let v=x(y);v&&(v.isCubeTexture||v.mapping===Ru)?(f===void 0&&(f=new Lt(new Hl(1,1,1),new Ro({name:"BackgroundCubeMaterial",uniforms:Is(oo.backgroundCube.uniforms),vertexShader:oo.backgroundCube.vertexShader,fragmentShader:oo.backgroundCube.fragmentShader,side:Uo,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(S,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Xa.copy(y.backgroundRotation),Xa.x*=-1,Xa.y*=-1,Xa.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Xa.y*=-1,Xa.z*=-1),f.material.uniforms.envMap.value=v,f.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(hA.makeRotationFromEuler(Xa)),f.material.toneMapped=Je.getTransfer(v.colorSpace)!==ct,(d!==v||p!==v.version||h!==o.toneMapping)&&(f.material.needsUpdate=!0,d=v,p=v.version,h=o.toneMapping),f.layers.enableAll(),g.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Lt(new Er(2,2),new Ro({name:"BackgroundMaterial",uniforms:Is(oo.background.uniforms),vertexShader:oo.background.vertexShader,fragmentShader:oo.background.fragmentShader,side:ha,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Je.getTransfer(v.colorSpace)!==ct,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||p!==v.version||h!==o.toneMapping)&&(c.material.needsUpdate=!0,d=v,p=v.version,h=o.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function u(g,y){g.getRGB(eu,r1(o)),n.buffers.color.setClear(eu.r,eu.g,eu.b,y,i)}return{getClearColor:function(){return s},setClearColor:function(g,y=1){s.set(g),l=y,u(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,u(s,l)},render:m,addToRenderList:I}}function xA(o,e){let t=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},r=p(null),a=r,i=!1;function s(_,R,P,N,O){let Z=!1,W=d(N,P,R);a!==W&&(a=W,c(a.object)),Z=h(_,N,P,O),Z&&x(_,N,P,O),O!==null&&e.update(O,o.ELEMENT_ARRAY_BUFFER),(Z||i)&&(i=!1,v(_,R,P,N),O!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return o.createVertexArray()}function c(_){return o.bindVertexArray(_)}function f(_){return o.deleteVertexArray(_)}function d(_,R,P){let N=P.wireframe===!0,O=n[_.id];O===void 0&&(O={},n[_.id]=O);let Z=O[R.id];Z===void 0&&(Z={},O[R.id]=Z);let W=Z[N];return W===void 0&&(W=p(l()),Z[N]=W),W}function p(_){let R=[],P=[],N=[];for(let O=0;O<t;O++)R[O]=0,P[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:N,object:_,attributes:{},index:null}}function h(_,R,P,N){let O=a.attributes,Z=R.attributes,W=0,j=P.getAttributes();for(let H in j)if(j[H].location>=0){let se=O[H],Se=Z[H];if(Se===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(Se=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(Se=_.instanceColor)),se===void 0||se.attribute!==Se||Se&&se.data!==Se.data)return!0;W++}return a.attributesNum!==W||a.index!==N}function x(_,R,P,N){let O={},Z=R.attributes,W=0,j=P.getAttributes();for(let H in j)if(j[H].location>=0){let se=Z[H];se===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(se=_.instanceColor));let Se={};Se.attribute=se,se&&se.data&&(Se.data=se.data),O[H]=Se,W++}a.attributes=O,a.attributesNum=W,a.index=N}function m(){let _=a.newAttributes;for(let R=0,P=_.length;R<P;R++)_[R]=0}function I(_){u(_,0)}function u(_,R){let P=a.newAttributes,N=a.enabledAttributes,O=a.attributeDivisors;P[_]=1,N[_]===0&&(o.enableVertexAttribArray(_),N[_]=1),O[_]!==R&&(o.vertexAttribDivisor(_,R),O[_]=R)}function g(){let _=a.newAttributes,R=a.enabledAttributes;for(let P=0,N=R.length;P<N;P++)R[P]!==_[P]&&(o.disableVertexAttribArray(P),R[P]=0)}function y(_,R,P,N,O,Z,W){W===!0?o.vertexAttribIPointer(_,R,P,O,Z):o.vertexAttribPointer(_,R,P,N,O,Z)}function v(_,R,P,N){m();let O=N.attributes,Z=P.getAttributes(),W=R.defaultAttributeValues;for(let j in Z){let H=Z[j];if(H.location>=0){let re=O[j];if(re===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(re=_.instanceColor)),re!==void 0){let se=re.normalized,Se=re.itemSize,Fe=e.get(re);if(Fe===void 0)continue;let Ke=Fe.buffer,K=Fe.type,oe=Fe.bytesPerElement,ye=K===o.INT||K===o.UNSIGNED_INT||re.gpuType===vx;if(re.isInterleavedBufferAttribute){let le=re.data,Re=le.stride,ke=re.offset;if(le.isInstancedInterleavedBuffer){for(let We=0;We<H.locationSize;We++)u(H.location+We,le.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let We=0;We<H.locationSize;We++)I(H.location+We);o.bindBuffer(o.ARRAY_BUFFER,Ke);for(let We=0;We<H.locationSize;We++)y(H.location+We,Se/H.locationSize,K,se,Re*oe,(ke+Se/H.locationSize*We)*oe,ye)}else{if(re.isInstancedBufferAttribute){for(let le=0;le<H.locationSize;le++)u(H.location+le,re.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let le=0;le<H.locationSize;le++)I(H.location+le);o.bindBuffer(o.ARRAY_BUFFER,Ke);for(let le=0;le<H.locationSize;le++)y(H.location+le,Se/H.locationSize,K,se,Se*oe,Se/H.locationSize*le*oe,ye)}}else if(W!==void 0){let se=W[j];if(se!==void 0)switch(se.length){case 2:o.vertexAttrib2fv(H.location,se);break;case 3:o.vertexAttrib3fv(H.location,se);break;case 4:o.vertexAttrib4fv(H.location,se);break;default:o.vertexAttrib1fv(H.location,se)}}}}g()}function S(){T();for(let _ in n){let R=n[_];for(let P in R){let N=R[P];for(let O in N)f(N[O].object),delete N[O];delete R[P]}delete n[_]}}function b(_){if(n[_.id]===void 0)return;let R=n[_.id];for(let P in R){let N=R[P];for(let O in N)f(N[O].object),delete N[O];delete R[P]}delete n[_.id]}function E(_){for(let R in n){let P=n[R];if(P[_.id]===void 0)continue;let N=P[_.id];for(let O in N)f(N[O].object),delete N[O];delete P[_.id]}}function T(){w(),i=!0,a!==r&&(a=r,c(a.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:T,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:m,enableAttribute:I,disableUnusedAttributes:g}}function gA(o,e,t){let n;function r(c){n=c}function a(c,f){o.drawArrays(n,c,f),t.update(f,n,1)}function i(c,f,d){d!==0&&(o.drawArraysInstanced(n,c,f,d),t.update(f,n,d))}function s(c,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,d);let h=0;for(let x=0;x<d;x++)h+=f[x];t.update(h,n,1)}function l(c,f,d,p){if(d===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let x=0;x<c.length;x++)i(c[x],f[x],p[x]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,f,0,p,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m]*p[m];t.update(x,n,1)}}this.setMode=r,this.render=a,this.renderInstances=i,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function IA(o,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=o.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function i(E){return!(E!==Tn&&n.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(E){let T=E===Wl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==br&&n.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Sr&&!T)}function l(E){if(E==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),x=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=o.getParameter(o.MAX_TEXTURE_SIZE),I=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),u=o.getParameter(o.MAX_VERTEX_ATTRIBS),g=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),y=o.getParameter(o.MAX_VARYING_VECTORS),v=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),S=x>0,b=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:i,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:h,maxVertexTextures:x,maxTextureSize:m,maxCubemapSize:I,maxAttributes:u,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:S,maxSamples:b}}function yA(o){let e=this,t=null,n=0,r=!1,a=!1,i=new vr,s=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let h=d.length!==0||p||n!==0||r;return r=p,n=d.length,h},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,p){t=f(d,p,0)},this.setState=function(d,p,h){let x=d.clippingPlanes,m=d.clipIntersection,I=d.clipShadows,u=o.get(d);if(!r||x===null||x.length===0||a&&!I)a?f(null):c();else{let g=a?0:n,y=g*4,v=u.clippingState||null;l.value=v,v=f(x,p,y,h);for(let S=0;S!==y;++S)v[S]=t[S];u.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,p,h,x){let m=d!==null?d.length:0,I=null;if(m!==0){if(I=l.value,x!==!0||I===null){let u=h+m*4,g=p.matrixWorldInverse;s.getNormalMatrix(g),(I===null||I.length<u)&&(I=new Float32Array(u));for(let y=0,v=h;y!==m;++y,v+=4)i.copy(d[y]).applyMatrix4(g,s),i.normal.toArray(I,v),I[v+3]=i.constant}l.value=I,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,I}}function vA(o){let e=new WeakMap;function t(i,s){return s===fm?i.mapping=ps:s===um&&(i.mapping=hs),i}function n(i){if(i&&i.isTexture){let s=i.mapping;if(s===fm||s===um)if(e.has(i)){let l=e.get(i).texture;return t(l,i.mapping)}else{let l=i.image;if(l&&l.height>0){let c=new Xm(l.height);return c.fromEquirectangularTexture(o,i),e.set(i,c),i.addEventListener("dispose",r),t(c.texture,i.mapping)}else return null}}return i}function r(i){let s=i.target;s.removeEventListener("dispose",r);let l=e.get(s);l!==void 0&&(e.delete(s),l.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}var Ym=class extends Iu{constructor(e=-1,t=1,n=1,r=-1,a=.1,i=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=i,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,i){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=i,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,i=n+e,s=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,i=a+c*this.view.width,s-=f*this.view.offsetY,l=s-f*this.view.height}this.projectionMatrix.makeOrthographic(a,i,s,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},is=4,pS=[.125,.215,.35,.446,.526,.582],ja=20,jh=new Ym,hS=new He,Qh=null,Jh=0,em=0,tm=!1,Ka=(1+Math.sqrt(5))/2,as=1/Ka,mS=[new A(-Ka,as,0),new A(Ka,as,0),new A(-as,0,Ka),new A(as,0,Ka),new A(0,Ka,-as),new A(0,Ka,as),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Su=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Qh=this._renderer.getRenderTarget(),Jh=this._renderer.getActiveCubeFace(),em=this._renderer.getActiveMipmapLevel(),tm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=IS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qh,Jh,em),this._renderer.xr.enabled=tm,e.scissorTest=!1,tu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ps||e.mapping===hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qh=this._renderer.getRenderTarget(),Jh=this._renderer.getActiveCubeFace(),em=this._renderer.getActiveMipmapLevel(),tm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:Wl,format:Tn,colorSpace:vs,depthBuffer:!1},r=xS(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xS(e,t,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=SA(a)),this._blurMaterial=_A(a,e,t)}return r}_compileMaterial(e){let t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,jh)}_sceneToCubeUV(e,t,n,r){let s=new To(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(hS),f.toneMapping=pa,f.autoClear=!1;let h=new Pn({name:"PMREM.Background",side:Uo,depthWrite:!1,depthTest:!1}),x=new Lt(new Hl,h),m=!1,I=e.background;I?I.isColor&&(h.color.copy(I),e.background=null,m=!0):(h.color.copy(hS),m=!0);for(let u=0;u<6;u++){let g=u%3;g===0?(s.up.set(0,l[u],0),s.lookAt(c[u],0,0)):g===1?(s.up.set(0,0,l[u]),s.lookAt(0,c[u],0)):(s.up.set(0,l[u],0),s.lookAt(0,0,c[u]));let y=this._cubeSize;tu(r,g*y,u>2?y:0,y,y),f.setRenderTarget(r),m&&f.render(x,s),f.render(e,s)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=I}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ps||e.mapping===hs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=IS()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gS());let a=r?this._cubemapMaterial:this._equirectMaterial,i=new Lt(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let l=this._cubeSize;tu(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(i,jh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let i=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=mS[(r-a-1)%mS.length];this._blur(e,a-1,a,i,s)}t.autoClear=n}_blur(e,t,n,r,a){let i=this._pingPongRenderTarget;this._halfBlur(e,i,t,n,r,"latitudinal",a),this._halfBlur(i,e,n,n,r,"longitudinal",a)}_halfBlur(e,t,n,r,a,i,s){let l=this._renderer,c=this._blurMaterial;i!=="latitudinal"&&i!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new Lt(this._lodPlanes[r],c),p=c.uniforms,h=this._sizeLods[n]-1,x=isFinite(a)?Math.PI/(2*h):2*Math.PI/(2*ja-1),m=a/x,I=isFinite(a)?1+Math.floor(f*m):ja;I>ja&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${I} samples when the maximum is set to ${ja}`);let u=[],g=0;for(let E=0;E<ja;++E){let T=E/m,w=Math.exp(-T*T/2);u.push(w),E===0?g+=w:E<I&&(g+=2*w)}for(let E=0;E<u.length;E++)u[E]=u[E]/g;p.envMap.value=e.texture,p.samples.value=I,p.weights.value=u,p.latitudinal.value=i==="latitudinal",s&&(p.poleAxis.value=s);let{_lodMax:y}=this;p.dTheta.value=x,p.mipInt.value=y-n;let v=this._sizeLods[r],S=3*v*(r>y-is?r-y+is:0),b=4*(this._cubeSize-v);tu(t,S,b,3*v,2*v),l.setRenderTarget(t),l.render(d,jh)}};function SA(o){let e=[],t=[],n=[],r=o,a=o-is+1+pS.length;for(let i=0;i<a;i++){let s=Math.pow(2,r);t.push(s);let l=1/s;i>o-is?l=pS[i-o+is-1]:i===0&&(l=0),n.push(l);let c=1/(s-2),f=-c,d=1+c,p=[f,f,d,f,d,d,f,f,d,d,f,d],h=6,x=6,m=3,I=2,u=1,g=new Float32Array(m*x*h),y=new Float32Array(I*x*h),v=new Float32Array(u*x*h);for(let b=0;b<h;b++){let E=b%3*2/3-1,T=b>2?0:-1,w=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];g.set(w,m*x*b),y.set(p,I*x*b);let _=[b,b,b,b,b,b];v.set(_,u*x*b)}let S=new Vo;S.setAttribute("position",new Ao(g,m)),S.setAttribute("uv",new Ao(y,I)),S.setAttribute("faceIndex",new Ao(v,u)),e.push(S),r>is&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xS(o,e,t){let n=new Cr(o,e,t);return n.texture.mapping=Ru,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tu(o,e,t,n,r){o.viewport.set(e,t,n,r),o.scissor.set(e,t,n,r)}function _A(o,e,t){let n=new Float32Array(ja),r=new A(0,1,0);return new Ro({name:"SphericalGaussianBlur",defines:{n:ja,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ex(),fragmentShader:`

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
		`,blending:da,depthTest:!1,depthWrite:!1})}function gS(){return new Ro({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ex(),fragmentShader:`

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
		`,blending:da,depthTest:!1,depthWrite:!1})}function IS(){return new Ro({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ex(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:da,depthTest:!1,depthWrite:!1})}function Ex(){return`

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
	`}function MA(o){let e=new WeakMap,t=null;function n(s){if(s&&s.isTexture){let l=s.mapping,c=l===fm||l===um,f=l===ps||l===hs;if(c||f){let d=e.get(s),p=d!==void 0?d.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==p)return t===null&&(t=new Su(o)),d=c?t.fromEquirectangular(s,d):t.fromCubemap(s,d),d.texture.pmremVersion=s.pmremVersion,e.set(s,d),d.texture;if(d!==void 0)return d.texture;{let h=s.image;return c&&h&&h.height>0||f&&h&&r(h)?(t===null&&(t=new Su(o)),d=c?t.fromEquirectangular(s):t.fromCubemap(s),d.texture.pmremVersion=s.pmremVersion,e.set(s,d),s.addEventListener("dispose",a),d.texture):null}}}return s}function r(s){let l=0,c=6;for(let f=0;f<c;f++)s[f]!==void 0&&l++;return l===c}function a(s){let l=s.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function i(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:i}}function wA(o){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=o.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Pl("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function bA(o,e,t,n){let r={},a=new WeakMap;function i(d){let p=d.target;p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);for(let x in p.morphAttributes){let m=p.morphAttributes[x];for(let I=0,u=m.length;I<u;I++)e.remove(m[I])}p.removeEventListener("dispose",i),delete r[p.id];let h=a.get(p);h&&(e.remove(h),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function s(d,p){return r[p.id]===!0||(p.addEventListener("dispose",i),r[p.id]=!0,t.memory.geometries++),p}function l(d){let p=d.attributes;for(let x in p)e.update(p[x],o.ARRAY_BUFFER);let h=d.morphAttributes;for(let x in h){let m=h[x];for(let I=0,u=m.length;I<u;I++)e.update(m[I],o.ARRAY_BUFFER)}}function c(d){let p=[],h=d.index,x=d.attributes.position,m=0;if(h!==null){let g=h.array;m=h.version;for(let y=0,v=g.length;y<v;y+=3){let S=g[y+0],b=g[y+1],E=g[y+2];p.push(S,b,b,E,E,S)}}else if(x!==void 0){let g=x.array;m=x.version;for(let y=0,v=g.length/3-1;y<v;y+=3){let S=y+0,b=y+1,E=y+2;p.push(S,b,b,E,E,S)}}else return;let I=new(o1(p)?gu:xu)(p,1);I.version=m;let u=a.get(d);u&&e.remove(u),a.set(d,I)}function f(d){let p=a.get(d);if(p){let h=d.index;h!==null&&p.version<h.version&&c(d)}else c(d);return a.get(d)}return{get:s,update:l,getWireframeAttribute:f}}function CA(o,e,t){let n;function r(p){n=p}let a,i;function s(p){a=p.type,i=p.bytesPerElement}function l(p,h){o.drawElements(n,h,a,p*i),t.update(h,n,1)}function c(p,h,x){x!==0&&(o.drawElementsInstanced(n,h,a,p*i,x),t.update(h,n,x))}function f(p,h,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,p,0,x);let I=0;for(let u=0;u<x;u++)I+=h[u];t.update(I,n,1)}function d(p,h,x,m){if(x===0)return;let I=e.get("WEBGL_multi_draw");if(I===null)for(let u=0;u<p.length;u++)c(p[u]/i,h[u],m[u]);else{I.multiDrawElementsInstancedWEBGL(n,h,0,a,p,0,m,0,x);let u=0;for(let g=0;g<x;g++)u+=h[g]*m[g];t.update(u,n,1)}}this.setMode=r,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function EA(o){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,i,s){switch(t.calls++,i){case o.TRIANGLES:t.triangles+=s*(a/3);break;case o.LINES:t.lines+=s*(a/2);break;case o.LINE_STRIP:t.lines+=s*(a-1);break;case o.LINE_LOOP:t.lines+=s*a;break;case o.POINTS:t.points+=s*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function TA(o,e,t){let n=new WeakMap,r=new ot;function a(i,s,l){let c=i.morphTargetInfluences,f=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=f!==void 0?f.length:0,p=n.get(s);if(p===void 0||p.count!==d){let w=function(){E.dispose(),n.delete(s),s.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let h=s.morphAttributes.position!==void 0,x=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,I=s.morphAttributes.position||[],u=s.morphAttributes.normal||[],g=s.morphAttributes.color||[],y=0;h===!0&&(y=1),x===!0&&(y=2),m===!0&&(y=3);let v=s.attributes.position.count*y,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*S*4*d),E=new hu(b,v,S,d);E.type=Sr,E.needsUpdate=!0;let T=y*4;for(let _=0;_<d;_++){let R=I[_],P=u[_],N=g[_],O=v*S*4*_;for(let Z=0;Z<R.count;Z++){let W=Z*T;h===!0&&(r.fromBufferAttribute(R,Z),b[O+W+0]=r.x,b[O+W+1]=r.y,b[O+W+2]=r.z,b[O+W+3]=0),x===!0&&(r.fromBufferAttribute(P,Z),b[O+W+4]=r.x,b[O+W+5]=r.y,b[O+W+6]=r.z,b[O+W+7]=0),m===!0&&(r.fromBufferAttribute(N,Z),b[O+W+8]=r.x,b[O+W+9]=r.y,b[O+W+10]=r.z,b[O+W+11]=N.itemSize===4?r.w:1)}}p={count:d,texture:E,size:new tt(v,S)},n.set(s,p),s.addEventListener("dispose",w)}if(i.isInstancedMesh===!0&&i.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",i.morphTexture,t);else{let h=0;for(let m=0;m<c.length;m++)h+=c[m];let x=s.morphTargetsRelative?1:1-h;l.getUniforms().setValue(o,"morphTargetBaseInfluence",x),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(o,"morphTargetsTextureSize",p.size)}return{update:a}}function AA(o,e,t,n){let r=new WeakMap;function a(l){let c=n.render.frame,f=l.geometry,d=e.get(l,f);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),r.get(l)!==c&&(t.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,o.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return d}function i(){r=new WeakMap}function s(l){let c=l.target;c.removeEventListener("dispose",s),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:i}}var _u=class extends Fo{constructor(e,t,n,r,a,i,s,l,c,f=ls){if(f!==ls&&f!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===ls&&(n=ei),n===void 0&&f===xs&&(n=ms),super(null,r,a,i,s,l,f,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:An,this.minFilter=l!==void 0?l:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},i1=new Fo,yS=new _u(1,1),s1=new hu,l1=new Wm,c1=new yu,vS=[],SS=[],_S=new Float32Array(16),MS=new Float32Array(9),wS=new Float32Array(4);function Ss(o,e,t){let n=o[0];if(n<=0||n>0)return o;let r=e*t,a=vS[r];if(a===void 0&&(a=new Float32Array(r),vS[r]=a),e!==0){n.toArray(a,0);for(let i=1,s=0;i!==e;++i)s+=t,o[i].toArray(a,s)}return a}function Vt(o,e){if(o.length!==e.length)return!1;for(let t=0,n=o.length;t<n;t++)if(o[t]!==e[t])return!1;return!0}function Gt(o,e){for(let t=0,n=e.length;t<n;t++)o[t]=e[t]}function ku(o,e){let t=SS[e];t===void 0&&(t=new Int32Array(e),SS[e]=t);for(let n=0;n!==e;++n)t[n]=o.allocateTextureUnit();return t}function FA(o,e){let t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function RA(o,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;o.uniform2fv(this.addr,e),Gt(t,e)}}function PA(o,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;o.uniform3fv(this.addr,e),Gt(t,e)}}function DA(o,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;o.uniform4fv(this.addr,e),Gt(t,e)}}function kA(o,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;wS.set(n),o.uniformMatrix2fv(this.addr,!1,wS),Gt(t,n)}}function LA(o,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;MS.set(n),o.uniformMatrix3fv(this.addr,!1,MS),Gt(t,n)}}function BA(o,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;_S.set(n),o.uniformMatrix4fv(this.addr,!1,_S),Gt(t,n)}}function NA(o,e){let t=this.cache;t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function OA(o,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;o.uniform2iv(this.addr,e),Gt(t,e)}}function UA(o,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;o.uniform3iv(this.addr,e),Gt(t,e)}}function zA(o,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;o.uniform4iv(this.addr,e),Gt(t,e)}}function HA(o,e){let t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function VA(o,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;o.uniform2uiv(this.addr,e),Gt(t,e)}}function GA(o,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;o.uniform3uiv(this.addr,e),Gt(t,e)}}function WA(o,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;o.uniform4uiv(this.addr,e),Gt(t,e)}}function qA(o,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(o.uniform1i(this.addr,r),n[0]=r);let a;this.type===o.SAMPLER_2D_SHADOW?(yS.compareFunction=e1,a=yS):a=i1,t.setTexture2D(e||a,r)}function XA(o,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(o.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||l1,r)}function YA(o,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(o.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||c1,r)}function KA(o,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(o.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||s1,r)}function ZA(o){switch(o){case 5126:return FA;case 35664:return RA;case 35665:return PA;case 35666:return DA;case 35674:return kA;case 35675:return LA;case 35676:return BA;case 5124:case 35670:return NA;case 35667:case 35671:return OA;case 35668:case 35672:return UA;case 35669:case 35673:return zA;case 5125:return HA;case 36294:return VA;case 36295:return GA;case 36296:return WA;case 35678:case 36198:case 36298:case 36306:case 35682:return qA;case 35679:case 36299:case 36307:return XA;case 35680:case 36300:case 36308:case 36293:return YA;case 36289:case 36303:case 36311:case 36292:return KA}}function $A(o,e){o.uniform1fv(this.addr,e)}function jA(o,e){let t=Ss(e,this.size,2);o.uniform2fv(this.addr,t)}function QA(o,e){let t=Ss(e,this.size,3);o.uniform3fv(this.addr,t)}function JA(o,e){let t=Ss(e,this.size,4);o.uniform4fv(this.addr,t)}function e2(o,e){let t=Ss(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function t2(o,e){let t=Ss(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function o2(o,e){let t=Ss(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function n2(o,e){o.uniform1iv(this.addr,e)}function r2(o,e){o.uniform2iv(this.addr,e)}function a2(o,e){o.uniform3iv(this.addr,e)}function i2(o,e){o.uniform4iv(this.addr,e)}function s2(o,e){o.uniform1uiv(this.addr,e)}function l2(o,e){o.uniform2uiv(this.addr,e)}function c2(o,e){o.uniform3uiv(this.addr,e)}function f2(o,e){o.uniform4uiv(this.addr,e)}function u2(o,e,t){let n=this.cache,r=e.length,a=ku(t,r);Vt(n,a)||(o.uniform1iv(this.addr,a),Gt(n,a));for(let i=0;i!==r;++i)t.setTexture2D(e[i]||i1,a[i])}function d2(o,e,t){let n=this.cache,r=e.length,a=ku(t,r);Vt(n,a)||(o.uniform1iv(this.addr,a),Gt(n,a));for(let i=0;i!==r;++i)t.setTexture3D(e[i]||l1,a[i])}function p2(o,e,t){let n=this.cache,r=e.length,a=ku(t,r);Vt(n,a)||(o.uniform1iv(this.addr,a),Gt(n,a));for(let i=0;i!==r;++i)t.setTextureCube(e[i]||c1,a[i])}function h2(o,e,t){let n=this.cache,r=e.length,a=ku(t,r);Vt(n,a)||(o.uniform1iv(this.addr,a),Gt(n,a));for(let i=0;i!==r;++i)t.setTexture2DArray(e[i]||s1,a[i])}function m2(o){switch(o){case 5126:return $A;case 35664:return jA;case 35665:return QA;case 35666:return JA;case 35674:return e2;case 35675:return t2;case 35676:return o2;case 5124:case 35670:return n2;case 35667:case 35671:return r2;case 35668:case 35672:return a2;case 35669:case 35673:return i2;case 5125:return s2;case 36294:return l2;case 36295:return c2;case 36296:return f2;case 35678:case 36198:case 36298:case 36306:case 35682:return u2;case 35679:case 36299:case 36307:return d2;case 35680:case 36300:case 36308:case 36293:return p2;case 36289:case 36303:case 36311:case 36292:return h2}}var Km=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ZA(t.type)}},Zm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m2(t.type)}},$m=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,i=r.length;a!==i;++a){let s=r[a];s.setValue(e,t[s.id],n)}}},om=/(\w+)(\])?(\[|\.)?/g;function bS(o,e){o.seq.push(e),o.map[e.id]=e}function x2(o,e,t){let n=o.name,r=n.length;for(om.lastIndex=0;;){let a=om.exec(n),i=om.lastIndex,s=a[1],l=a[2]==="]",c=a[3];if(l&&(s=s|0),c===void 0||c==="["&&i+2===r){bS(t,c===void 0?new Km(s,o,e):new Zm(s,o,e));break}else{let d=t.map[s];d===void 0&&(d=new $m(s),bS(t,d)),t=d}}}var fs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),i=e.getUniformLocation(t,a.name);x2(a,i,this)}}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,i=t.length;a!==i;++a){let s=t[a],l=n[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function CS(o,e,t){let n=o.createShader(e);return o.shaderSource(n,t),o.compileShader(n),n}var g2=37297,I2=0;function y2(o,e){let t=o.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let i=r;i<a;i++){let s=i+1;n.push(`${s===e?">":" "} ${s}: ${t[i]}`)}return n.join(`
`)}var ES=new ze;function v2(o){Je._getMatrix(ES,Je.workingColorSpace,o);let e=`mat3( ${ES.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(o)){case Pu:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function TS(o,e,t){let n=o.getShaderParameter(e,o.COMPILE_STATUS),r=o.getShaderInfoLog(e).trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let i=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+y2(o.getShaderSource(e),i)}else return r}function S2(o,e){let t=v2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _2(o,e){let t;switch(e){case Pb:t="Linear";break;case Db:t="Reinhard";break;case kb:t="Cineon";break;case Lb:t="ACESFilmic";break;case Nb:t="AgX";break;case Ob:t="Neutral";break;case Bb:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ou=new A;function M2(){Je.getLuminanceCoefficients(ou);let o=ou.x.toFixed(4),e=ou.y.toFixed(4),t=ou.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dl).join(`
`)}function b2(o){let e=[];for(let t in o){let n=o[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function C2(o,e){let t={},n=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=o.getActiveAttrib(e,r),i=a.name,s=1;a.type===o.FLOAT_MAT2&&(s=2),a.type===o.FLOAT_MAT3&&(s=3),a.type===o.FLOAT_MAT4&&(s=4),t[i]={type:a.type,location:o.getAttribLocation(e,i),locationSize:s}}return t}function Dl(o){return o!==""}function AS(o,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function FS(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E2=/^[ \t]*#include +<([\w\d./]+)>/gm;function jm(o){return o.replace(E2,A2)}var T2=new Map;function A2(o,e){let t=Ge[e];if(t===void 0){let n=T2.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jm(t)}var F2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function RS(o){return o.replace(F2,R2)}function R2(o,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function PS(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function P2(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===HS?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===pb?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===yr&&(e="SHADOWMAP_TYPE_VSM"),e}function D2(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ps:case hs:e="ENVMAP_TYPE_CUBE";break;case Ru:e="ENVMAP_TYPE_CUBE_UV";break}return e}function k2(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case hs:e="ENVMAP_MODE_REFRACTION";break}return e}function L2(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case VS:e="ENVMAP_BLENDING_MULTIPLY";break;case Fb:e="ENVMAP_BLENDING_MIX";break;case Rb:e="ENVMAP_BLENDING_ADD";break}return e}function B2(o){let e=o.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function N2(o,e,t,n){let r=o.getContext(),a=t.defines,i=t.vertexShader,s=t.fragmentShader,l=P2(t),c=D2(t),f=k2(t),d=L2(t),p=B2(t),h=w2(t),x=b2(a),m=r.createProgram(),I,u,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(I=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Dl).join(`
`),I.length>0&&(I+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Dl).join(`
`),u.length>0&&(u+=`
`)):(I=[PS(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dl).join(`
`),u=[PS(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pa?"#define TONE_MAPPING":"",t.toneMapping!==pa?Ge.tonemapping_pars_fragment:"",t.toneMapping!==pa?_2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,S2("linearToOutputTexel",t.outputColorSpace),M2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dl).join(`
`)),i=jm(i),i=AS(i,t),i=FS(i,t),s=jm(s),s=AS(s,t),s=FS(s,t),i=RS(i),s=RS(s),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,I=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+I,u=["#define varying in",t.glslVersion===qv?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let y=g+I+i,v=g+u+s,S=CS(r,r.VERTEX_SHADER,y),b=CS(r,r.FRAGMENT_SHADER,v);r.attachShader(m,S),r.attachShader(m,b),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function E(R){if(o.debug.checkShaderErrors){let P=r.getProgramInfoLog(m).trim(),N=r.getShaderInfoLog(S).trim(),O=r.getShaderInfoLog(b).trim(),Z=!0,W=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(Z=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(r,m,S,b);else{let j=TS(r,S,"vertex"),H=TS(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+j+`
`+H)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(N===""||O==="")&&(W=!1);W&&(R.diagnostics={runnable:Z,programLog:P,vertexShader:{log:N,prefix:I},fragmentShader:{log:O,prefix:u}})}r.deleteShader(S),r.deleteShader(b),T=new fs(r,m),w=C2(r,m)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(m,g2)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=b,this}var O2=0,Qm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(n),i=this._getShaderCacheForMaterial(e);return i.has(r)===!1&&(i.add(r),r.usedTimes++),i.has(a)===!1&&(i.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jm(e),t.set(e,n)),n}},Jm=class{constructor(e){this.id=O2++,this.code=e,this.usedTimes=0}};function U2(o,e,t,n,r,a,i){let s=new zl,l=new Qm,c=new Set,f=[],d=r.logarithmicDepthBuffer,p=r.vertexTextures,h=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return c.add(w),w===0?"uv":`uv${w}`}function I(w,_,R,P,N){let O=P.fog,Z=N.geometry,W=w.isMeshStandardMaterial?P.environment:null,j=(w.isMeshStandardMaterial?t:e).get(w.envMap||W),H=j&&j.mapping===Ru?j.image.height:null,re=x[w.type];w.precision!==null&&(h=r.getMaxPrecision(w.precision),h!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",h,"instead."));let se=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Se=se!==void 0?se.length:0,Fe=0;Z.morphAttributes.position!==void 0&&(Fe=1),Z.morphAttributes.normal!==void 0&&(Fe=2),Z.morphAttributes.color!==void 0&&(Fe=3);let Ke,K,oe,ye;if(re){let it=oo[re];Ke=it.vertexShader,K=it.fragmentShader}else Ke=w.vertexShader,K=w.fragmentShader,l.update(w),oe=l.getVertexShaderID(w),ye=l.getFragmentShaderID(w);let le=o.getRenderTarget(),Re=o.state.buffers.depth.getReversed(),ke=N.isInstancedMesh===!0,We=N.isBatchedMesh===!0,gt=!!w.map,Ze=!!w.matcap,wt=!!j,B=!!w.aoMap,So=!!w.lightMap,Xe=!!w.bumpMap,Be=!!w.normalMap,be=!!w.displacementMap,at=!!w.emissiveMap,Ae=!!w.metalnessMap,F=!!w.roughnessMap,M=w.anisotropy>0,z=w.clearcoat>0,Q=w.dispersion>0,ee=w.iridescence>0,$=w.sheen>0,Ce=w.transmission>0,fe=M&&!!w.anisotropyMap,xe=z&&!!w.clearcoatMap,je=z&&!!w.clearcoatNormalMap,ne=z&&!!w.clearcoatRoughnessMap,ge=ee&&!!w.iridescenceMap,Pe=ee&&!!w.iridescenceThicknessMap,De=$&&!!w.sheenColorMap,Ie=$&&!!w.sheenRoughnessMap,$e=!!w.specularMap,Ve=!!w.specularColorMap,dt=!!w.specularIntensityMap,D=Ce&&!!w.transmissionMap,ce=Ce&&!!w.thicknessMap,X=!!w.gradientMap,J=!!w.alphaMap,pe=w.alphaTest>0,ue=!!w.alphaHash,Oe=!!w.extensions,Tt=pa;w.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Tt=o.toneMapping);let co={shaderID:re,shaderType:w.type,shaderName:w.name,vertexShader:Ke,fragmentShader:K,defines:w.defines,customVertexShaderID:oe,customFragmentShaderID:ye,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:h,batching:We,batchingColor:We&&N._colorsTexture!==null,instancing:ke,instancingColor:ke&&N.instanceColor!==null,instancingMorph:ke&&N.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:le===null?o.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:vs,alphaToCoverage:!!w.alphaToCoverage,map:gt,matcap:Ze,envMap:wt,envMapMode:wt&&j.mapping,envMapCubeUVHeight:H,aoMap:B,lightMap:So,bumpMap:Xe,normalMap:Be,displacementMap:p&&be,emissiveMap:at,normalMapObjectSpace:Be&&w.normalMapType===Gb,normalMapTangentSpace:Be&&w.normalMapType===Vb,metalnessMap:Ae,roughnessMap:F,anisotropy:M,anisotropyMap:fe,clearcoat:z,clearcoatMap:xe,clearcoatNormalMap:je,clearcoatRoughnessMap:ne,dispersion:Q,iridescence:ee,iridescenceMap:ge,iridescenceThicknessMap:Pe,sheen:$,sheenColorMap:De,sheenRoughnessMap:Ie,specularMap:$e,specularColorMap:Ve,specularIntensityMap:dt,transmission:Ce,transmissionMap:D,thicknessMap:ce,gradientMap:X,opaque:w.transparent===!1&&w.blending===ss&&w.alphaToCoverage===!1,alphaMap:J,alphaTest:pe,alphaHash:ue,combine:w.combine,mapUv:gt&&m(w.map.channel),aoMapUv:B&&m(w.aoMap.channel),lightMapUv:So&&m(w.lightMap.channel),bumpMapUv:Xe&&m(w.bumpMap.channel),normalMapUv:Be&&m(w.normalMap.channel),displacementMapUv:be&&m(w.displacementMap.channel),emissiveMapUv:at&&m(w.emissiveMap.channel),metalnessMapUv:Ae&&m(w.metalnessMap.channel),roughnessMapUv:F&&m(w.roughnessMap.channel),anisotropyMapUv:fe&&m(w.anisotropyMap.channel),clearcoatMapUv:xe&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:je&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&m(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:De&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&m(w.sheenRoughnessMap.channel),specularMapUv:$e&&m(w.specularMap.channel),specularColorMapUv:Ve&&m(w.specularColorMap.channel),specularIntensityMapUv:dt&&m(w.specularIntensityMap.channel),transmissionMapUv:D&&m(w.transmissionMap.channel),thicknessMapUv:ce&&m(w.thicknessMap.channel),alphaMapUv:J&&m(w.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Be||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Z.attributes.uv&&(gt||J),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Re,skinning:N.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Fe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:i.numPlanes,numClipIntersection:i.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&R.length>0,shadowMapType:o.shadowMap.type,toneMapping:Tt,decodeVideoTexture:gt&&w.map.isVideoTexture===!0&&Je.getTransfer(w.map.colorSpace)===ct,decodeVideoTextureEmissive:at&&w.emissiveMap.isVideoTexture===!0&&Je.getTransfer(w.emissiveMap.colorSpace)===ct,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===no,flipSided:w.side===Uo,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Oe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&w.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return co.vertexUv1s=c.has(1),co.vertexUv2s=c.has(2),co.vertexUv3s=c.has(3),c.clear(),co}function u(w){let _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)_.push(R),_.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(g(_,w),y(_,w),_.push(o.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function g(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function y(w,_){s.disableAll(),_.supportsVertexTextures&&s.enable(0),_.instancing&&s.enable(1),_.instancingColor&&s.enable(2),_.instancingMorph&&s.enable(3),_.matcap&&s.enable(4),_.envMap&&s.enable(5),_.normalMapObjectSpace&&s.enable(6),_.normalMapTangentSpace&&s.enable(7),_.clearcoat&&s.enable(8),_.iridescence&&s.enable(9),_.alphaTest&&s.enable(10),_.vertexColors&&s.enable(11),_.vertexAlphas&&s.enable(12),_.vertexUv1s&&s.enable(13),_.vertexUv2s&&s.enable(14),_.vertexUv3s&&s.enable(15),_.vertexTangents&&s.enable(16),_.anisotropy&&s.enable(17),_.alphaHash&&s.enable(18),_.batching&&s.enable(19),_.dispersion&&s.enable(20),_.batchingColor&&s.enable(21),w.push(s.mask),s.disableAll(),_.fog&&s.enable(0),_.useFog&&s.enable(1),_.flatShading&&s.enable(2),_.logarithmicDepthBuffer&&s.enable(3),_.reverseDepthBuffer&&s.enable(4),_.skinning&&s.enable(5),_.morphTargets&&s.enable(6),_.morphNormals&&s.enable(7),_.morphColors&&s.enable(8),_.premultipliedAlpha&&s.enable(9),_.shadowMapEnabled&&s.enable(10),_.doubleSided&&s.enable(11),_.flipSided&&s.enable(12),_.useDepthPacking&&s.enable(13),_.dithering&&s.enable(14),_.transmission&&s.enable(15),_.sheen&&s.enable(16),_.opaque&&s.enable(17),_.pointsUvs&&s.enable(18),_.decodeVideoTexture&&s.enable(19),_.decodeVideoTextureEmissive&&s.enable(20),_.alphaToCoverage&&s.enable(21),w.push(s.mask)}function v(w){let _=x[w.type],R;if(_){let P=oo[_];R=Du.clone(P.uniforms)}else R=w.uniforms;return R}function S(w,_){let R;for(let P=0,N=f.length;P<N;P++){let O=f[P];if(O.cacheKey===_){R=O,++R.usedTimes;break}}return R===void 0&&(R=new N2(o,_,w,a),f.push(R)),R}function b(w){if(--w.usedTimes===0){let _=f.indexOf(w);f[_]=f[f.length-1],f.pop(),w.destroy()}}function E(w){l.remove(w)}function T(){l.dispose()}return{getParameters:I,getProgramCacheKey:u,getUniforms:v,acquireProgram:S,releaseProgram:b,releaseShaderCache:E,programs:f,dispose:T}}function z2(){let o=new WeakMap;function e(i){return o.has(i)}function t(i){let s=o.get(i);return s===void 0&&(s={},o.set(i,s)),s}function n(i){o.delete(i)}function r(i,s,l){o.get(i)[s]=l}function a(){o=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function H2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function DS(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function kS(){let o=[],e=0,t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function i(d,p,h,x,m,I){let u=o[e];return u===void 0?(u={id:d.id,object:d,geometry:p,material:h,groupOrder:x,renderOrder:d.renderOrder,z:m,group:I},o[e]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=h,u.groupOrder=x,u.renderOrder=d.renderOrder,u.z=m,u.group=I),e++,u}function s(d,p,h,x,m,I){let u=i(d,p,h,x,m,I);h.transmission>0?n.push(u):h.transparent===!0?r.push(u):t.push(u)}function l(d,p,h,x,m,I){let u=i(d,p,h,x,m,I);h.transmission>0?n.unshift(u):h.transparent===!0?r.unshift(u):t.unshift(u)}function c(d,p){t.length>1&&t.sort(d||H2),n.length>1&&n.sort(p||DS),r.length>1&&r.sort(p||DS)}function f(){for(let d=e,p=o.length;d<p;d++){let h=o[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:s,unshift:l,finish:f,sort:c}}function V2(){let o=new WeakMap;function e(n,r){let a=o.get(n),i;return a===void 0?(i=new kS,o.set(n,[i])):r>=a.length?(i=new kS,a.push(i)):i=a[r],i}function t(){o=new WeakMap}return{get:e,dispose:t}}function G2(){let o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new He};break;case"SpotLight":t={position:new A,direction:new A,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new A,halfWidth:new A,halfHeight:new A};break}return o[e.id]=t,t}}}function W2(){let o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}var q2=0;function X2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function Y2(o){let e=new G2,t=W2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let r=new A,a=new ft,i=new ft;function s(c){let f=0,d=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let h=0,x=0,m=0,I=0,u=0,g=0,y=0,v=0,S=0,b=0,E=0;c.sort(X2);for(let w=0,_=c.length;w<_;w++){let R=c[w],P=R.color,N=R.intensity,O=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=P.r*N,d+=P.g*N,p+=P.b*N;else if(R.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(R.sh.coefficients[W],N);E++}else if(R.isDirectionalLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,H=t.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.directionalShadow[h]=H,n.directionalShadowMap[h]=Z,n.directionalShadowMatrix[h]=R.shadow.matrix,g++}n.directional[h]=W,h++}else if(R.isSpotLight){let W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(P).multiplyScalar(N),W.distance=O,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[m]=W;let j=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,j.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[m]=j.matrix,R.castShadow){let H=t.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.spotShadow[m]=H,n.spotShadowMap[m]=Z,v++}m++}else if(R.isRectAreaLight){let W=e.get(R);W.color.copy(P).multiplyScalar(N),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[I]=W,I++}else if(R.isPointLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let j=R.shadow,H=t.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,n.pointShadow[x]=H,n.pointShadowMap[x]=Z,n.pointShadowMatrix[x]=R.shadow.matrix,y++}n.point[x]=W,x++}else if(R.isHemisphereLight){let W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(N),W.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[u]=W,u++}}I>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ie.LTC_FLOAT_1,n.rectAreaLTC2=ie.LTC_FLOAT_2):(n.rectAreaLTC1=ie.LTC_HALF_1,n.rectAreaLTC2=ie.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=p;let T=n.hash;(T.directionalLength!==h||T.pointLength!==x||T.spotLength!==m||T.rectAreaLength!==I||T.hemiLength!==u||T.numDirectionalShadows!==g||T.numPointShadows!==y||T.numSpotShadows!==v||T.numSpotMaps!==S||T.numLightProbes!==E)&&(n.directional.length=h,n.spot.length=m,n.rectArea.length=I,n.point.length=x,n.hemi.length=u,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+S-b,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,T.directionalLength=h,T.pointLength=x,T.spotLength=m,T.rectAreaLength=I,T.hemiLength=u,T.numDirectionalShadows=g,T.numPointShadows=y,T.numSpotShadows=v,T.numSpotMaps=S,T.numLightProbes=E,n.version=q2++)}function l(c,f){let d=0,p=0,h=0,x=0,m=0,I=f.matrixWorldInverse;for(let u=0,g=c.length;u<g;u++){let y=c[u];if(y.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(I),d++}else if(y.isSpotLight){let v=n.spot[h];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(I),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(I),h++}else if(y.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(I),i.identity(),a.copy(y.matrixWorld),a.premultiply(I),i.extractRotation(a),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(i),v.halfHeight.applyMatrix4(i),x++}else if(y.isPointLight){let v=n.point[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(I),p++}else if(y.isHemisphereLight){let v=n.hemi[m];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(I),m++}}}return{setup:s,setupView:l,state:n}}function LS(o){let e=new Y2(o),t=[],n=[];function r(f){c.camera=f,t.length=0,n.length=0}function a(f){t.push(f)}function i(f){n.push(f)}function s(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:s,setupLightsView:l,pushLight:a,pushShadow:i}}function K2(o){let e=new WeakMap;function t(r,a=0){let i=e.get(r),s;return i===void 0?(s=new LS(o),e.set(r,[s])):a>=i.length?(s=new LS(o),i.push(s)):s=i[a],s}function n(){e=new WeakMap}return{get:t,dispose:n}}var ex=class extends gs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=zb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tx=class extends gs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Z2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$2=`uniform sampler2D shadow_pass;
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
}`;function j2(o,e,t){let n=new vu,r=new tt,a=new tt,i=new ot,s=new ex({depthPacking:Hb}),l=new tx,c={},f=t.maxTextureSize,d={[ha]:Uo,[Uo]:ha,[no]:no},p=new Ro({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Z2,fragmentShader:$2}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let x=new Vo;x.setAttribute("position",new Ao(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Lt(x,p),I=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=HS;let u=this.type;this.render=function(b,E,T){if(I.enabled===!1||I.autoUpdate===!1&&I.needsUpdate===!1||b.length===0)return;let w=o.getRenderTarget(),_=o.getActiveCubeFace(),R=o.getActiveMipmapLevel(),P=o.state;P.setBlending(da),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=u!==yr&&this.type===yr,O=u===yr&&this.type!==yr;for(let Z=0,W=b.length;Z<W;Z++){let j=b[Z],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let re=H.getFrameExtents();if(r.multiply(re),a.copy(H.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(a.x=Math.floor(f/re.x),r.x=a.x*re.x,H.mapSize.x=a.x),r.y>f&&(a.y=Math.floor(f/re.y),r.y=a.y*re.y,H.mapSize.y=a.y)),H.map===null||N===!0||O===!0){let Se=this.type!==yr?{minFilter:An,magFilter:An}:{};H.map!==null&&H.map.dispose(),H.map=new Cr(r.x,r.y,Se),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}o.setRenderTarget(H.map),o.clear();let se=H.getViewportCount();for(let Se=0;Se<se;Se++){let Fe=H.getViewport(Se);i.set(a.x*Fe.x,a.y*Fe.y,a.x*Fe.z,a.y*Fe.w),P.viewport(i),H.updateMatrices(j,Se),n=H.getFrustum(),v(E,T,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===yr&&g(H,T),H.needsUpdate=!1}u=this.type,I.needsUpdate=!1,o.setRenderTarget(w,_,R)};function g(b,E){let T=e.update(m);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Cr(r.x,r.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,o.setRenderTarget(b.mapPass),o.clear(),o.renderBufferDirect(E,null,T,p,m,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,o.setRenderTarget(b.map),o.clear(),o.renderBufferDirect(E,null,T,h,m,null)}function y(b,E,T,w){let _=null,R=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)_=R;else if(_=T.isPointLight===!0?l:s,o.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let P=_.uuid,N=E.uuid,O=c[P];O===void 0&&(O={},c[P]=O);let Z=O[N];Z===void 0&&(Z=_.clone(),O[N]=Z,E.addEventListener("dispose",S)),_=Z}if(_.visible=E.visible,_.wireframe=E.wireframe,w===yr?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:d[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let P=o.properties.get(_);P.light=T}return _}function v(b,E,T,w,_){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&_===yr)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let N=e.update(b),O=b.material;if(Array.isArray(O)){let Z=N.groups;for(let W=0,j=Z.length;W<j;W++){let H=Z[W],re=O[H.materialIndex];if(re&&re.visible){let se=y(b,re,w,_);b.onBeforeShadow(o,b,E,T,N,se,H),o.renderBufferDirect(T,null,N,se,b,H),b.onAfterShadow(o,b,E,T,N,se,H)}}}else if(O.visible){let Z=y(b,O,w,_);b.onBeforeShadow(o,b,E,T,N,Z,null),o.renderBufferDirect(T,null,N,Z,b,null),b.onAfterShadow(o,b,E,T,N,Z,null)}}let P=b.children;for(let N=0,O=P.length;N<O;N++)v(P[N],E,T,w,_)}function S(b){b.target.removeEventListener("dispose",S);for(let T in c){let w=c[T],_=b.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}var Q2={[nm]:rm,[am]:lm,[im]:cm,[ds]:sm,[rm]:nm,[lm]:am,[cm]:im,[sm]:ds};function J2(o,e){function t(){let D=!1,ce=new ot,X=null,J=new ot(0,0,0,0);return{setMask:function(pe){X!==pe&&!D&&(o.colorMask(pe,pe,pe,pe),X=pe)},setLocked:function(pe){D=pe},setClear:function(pe,ue,Oe,Tt,co){co===!0&&(pe*=Tt,ue*=Tt,Oe*=Tt),ce.set(pe,ue,Oe,Tt),J.equals(ce)===!1&&(o.clearColor(pe,ue,Oe,Tt),J.copy(ce))},reset:function(){D=!1,X=null,J.set(-1,0,0,0)}}}function n(){let D=!1,ce=!1,X=null,J=null,pe=null;return{setReversed:function(ue){if(ce!==ue){let Oe=e.get("EXT_clip_control");ce?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);let Tt=pe;pe=null,this.setClear(Tt)}ce=ue},getReversed:function(){return ce},setTest:function(ue){ue?le(o.DEPTH_TEST):Re(o.DEPTH_TEST)},setMask:function(ue){X!==ue&&!D&&(o.depthMask(ue),X=ue)},setFunc:function(ue){if(ce&&(ue=Q2[ue]),J!==ue){switch(ue){case nm:o.depthFunc(o.NEVER);break;case rm:o.depthFunc(o.ALWAYS);break;case am:o.depthFunc(o.LESS);break;case ds:o.depthFunc(o.LEQUAL);break;case im:o.depthFunc(o.EQUAL);break;case sm:o.depthFunc(o.GEQUAL);break;case lm:o.depthFunc(o.GREATER);break;case cm:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}J=ue}},setLocked:function(ue){D=ue},setClear:function(ue){pe!==ue&&(ce&&(ue=1-ue),o.clearDepth(ue),pe=ue)},reset:function(){D=!1,X=null,J=null,pe=null,ce=!1}}}function r(){let D=!1,ce=null,X=null,J=null,pe=null,ue=null,Oe=null,Tt=null,co=null;return{setTest:function(it){D||(it?le(o.STENCIL_TEST):Re(o.STENCIL_TEST))},setMask:function(it){ce!==it&&!D&&(o.stencilMask(it),ce=it)},setFunc:function(it,hn,tr){(X!==it||J!==hn||pe!==tr)&&(o.stencilFunc(it,hn,tr),X=it,J=hn,pe=tr)},setOp:function(it,hn,tr){(ue!==it||Oe!==hn||Tt!==tr)&&(o.stencilOp(it,hn,tr),ue=it,Oe=hn,Tt=tr)},setLocked:function(it){D=it},setClear:function(it){co!==it&&(o.clearStencil(it),co=it)},reset:function(){D=!1,ce=null,X=null,J=null,pe=null,ue=null,Oe=null,Tt=null,co=null}}}let a=new t,i=new n,s=new r,l=new WeakMap,c=new WeakMap,f={},d={},p=new WeakMap,h=[],x=null,m=!1,I=null,u=null,g=null,y=null,v=null,S=null,b=null,E=new He(0,0,0),T=0,w=!1,_=null,R=null,P=null,N=null,O=null,Z=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,H=o.getParameter(o.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=j>=2);let re=null,se={},Se=o.getParameter(o.SCISSOR_BOX),Fe=o.getParameter(o.VIEWPORT),Ke=new ot().fromArray(Se),K=new ot().fromArray(Fe);function oe(D,ce,X,J){let pe=new Uint8Array(4),ue=o.createTexture();o.bindTexture(D,ue),o.texParameteri(D,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(D,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Oe=0;Oe<X;Oe++)D===o.TEXTURE_3D||D===o.TEXTURE_2D_ARRAY?o.texImage3D(ce,0,o.RGBA,1,1,J,0,o.RGBA,o.UNSIGNED_BYTE,pe):o.texImage2D(ce+Oe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,pe);return ue}let ye={};ye[o.TEXTURE_2D]=oe(o.TEXTURE_2D,o.TEXTURE_2D,1),ye[o.TEXTURE_CUBE_MAP]=oe(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[o.TEXTURE_2D_ARRAY]=oe(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ye[o.TEXTURE_3D]=oe(o.TEXTURE_3D,o.TEXTURE_3D,1,1),a.setClear(0,0,0,1),i.setClear(1),s.setClear(0),le(o.DEPTH_TEST),i.setFunc(ds),Xe(!1),Be(Nv),le(o.CULL_FACE),B(da);function le(D){f[D]!==!0&&(o.enable(D),f[D]=!0)}function Re(D){f[D]!==!1&&(o.disable(D),f[D]=!1)}function ke(D,ce){return d[D]!==ce?(o.bindFramebuffer(D,ce),d[D]=ce,D===o.DRAW_FRAMEBUFFER&&(d[o.FRAMEBUFFER]=ce),D===o.FRAMEBUFFER&&(d[o.DRAW_FRAMEBUFFER]=ce),!0):!1}function We(D,ce){let X=h,J=!1;if(D){X=p.get(ce),X===void 0&&(X=[],p.set(ce,X));let pe=D.textures;if(X.length!==pe.length||X[0]!==o.COLOR_ATTACHMENT0){for(let ue=0,Oe=pe.length;ue<Oe;ue++)X[ue]=o.COLOR_ATTACHMENT0+ue;X.length=pe.length,J=!0}}else X[0]!==o.BACK&&(X[0]=o.BACK,J=!0);J&&o.drawBuffers(X)}function gt(D){return x!==D?(o.useProgram(D),x=D,!0):!1}let Ze={[Za]:o.FUNC_ADD,[hb]:o.FUNC_SUBTRACT,[mb]:o.FUNC_REVERSE_SUBTRACT};Ze[xb]=o.MIN,Ze[gb]=o.MAX;let wt={[Ib]:o.ZERO,[yx]:o.ONE,[yb]:o.SRC_COLOR,[Nl]:o.SRC_ALPHA,[bb]:o.SRC_ALPHA_SATURATE,[Mb]:o.DST_COLOR,[Sb]:o.DST_ALPHA,[vb]:o.ONE_MINUS_SRC_COLOR,[us]:o.ONE_MINUS_SRC_ALPHA,[wb]:o.ONE_MINUS_DST_COLOR,[_b]:o.ONE_MINUS_DST_ALPHA,[Cb]:o.CONSTANT_COLOR,[Eb]:o.ONE_MINUS_CONSTANT_COLOR,[Tb]:o.CONSTANT_ALPHA,[Ab]:o.ONE_MINUS_CONSTANT_ALPHA};function B(D,ce,X,J,pe,ue,Oe,Tt,co,it){if(D===da){m===!0&&(Re(o.BLEND),m=!1);return}if(m===!1&&(le(o.BLEND),m=!0),D!==Ix){if(D!==I||it!==w){if((u!==Za||v!==Za)&&(o.blendEquation(o.FUNC_ADD),u=Za,v=Za),it)switch(D){case ss:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Ov:o.blendFunc(o.ONE,o.ONE);break;case Uv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case zv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ss:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Ov:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Uv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case zv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}g=null,y=null,S=null,b=null,E.set(0,0,0),T=0,I=D,w=it}return}pe=pe||ce,ue=ue||X,Oe=Oe||J,(ce!==u||pe!==v)&&(o.blendEquationSeparate(Ze[ce],Ze[pe]),u=ce,v=pe),(X!==g||J!==y||ue!==S||Oe!==b)&&(o.blendFuncSeparate(wt[X],wt[J],wt[ue],wt[Oe]),g=X,y=J,S=ue,b=Oe),(Tt.equals(E)===!1||co!==T)&&(o.blendColor(Tt.r,Tt.g,Tt.b,co),E.copy(Tt),T=co),I=D,w=!1}function So(D,ce){D.side===no?Re(o.CULL_FACE):le(o.CULL_FACE);let X=D.side===Uo;ce&&(X=!X),Xe(X),D.blending===ss&&D.transparent===!1?B(da):B(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),i.setFunc(D.depthFunc),i.setTest(D.depthTest),i.setMask(D.depthWrite),a.setMask(D.colorWrite);let J=D.stencilWrite;s.setTest(J),J&&(s.setMask(D.stencilWriteMask),s.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),s.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),at(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(o.SAMPLE_ALPHA_TO_COVERAGE):Re(o.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(D){_!==D&&(D?o.frontFace(o.CW):o.frontFace(o.CCW),_=D)}function Be(D){D!==ub?(le(o.CULL_FACE),D!==R&&(D===Nv?o.cullFace(o.BACK):D===db?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Re(o.CULL_FACE),R=D}function be(D){D!==P&&(W&&o.lineWidth(D),P=D)}function at(D,ce,X){D?(le(o.POLYGON_OFFSET_FILL),(N!==ce||O!==X)&&(o.polygonOffset(ce,X),N=ce,O=X)):Re(o.POLYGON_OFFSET_FILL)}function Ae(D){D?le(o.SCISSOR_TEST):Re(o.SCISSOR_TEST)}function F(D){D===void 0&&(D=o.TEXTURE0+Z-1),re!==D&&(o.activeTexture(D),re=D)}function M(D,ce,X){X===void 0&&(re===null?X=o.TEXTURE0+Z-1:X=re);let J=se[X];J===void 0&&(J={type:void 0,texture:void 0},se[X]=J),(J.type!==D||J.texture!==ce)&&(re!==X&&(o.activeTexture(X),re=X),o.bindTexture(D,ce||ye[D]),J.type=D,J.texture=ce)}function z(){let D=se[re];D!==void 0&&D.type!==void 0&&(o.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Q(){try{o.compressedTexImage2D.apply(o,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{o.compressedTexImage3D.apply(o,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{o.texSubImage2D.apply(o,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{o.texSubImage3D.apply(o,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function je(){try{o.texStorage2D.apply(o,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{o.texStorage3D.apply(o,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{o.texImage2D.apply(o,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{o.texImage3D.apply(o,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function De(D){Ke.equals(D)===!1&&(o.scissor(D.x,D.y,D.z,D.w),Ke.copy(D))}function Ie(D){K.equals(D)===!1&&(o.viewport(D.x,D.y,D.z,D.w),K.copy(D))}function $e(D,ce){let X=c.get(ce);X===void 0&&(X=new WeakMap,c.set(ce,X));let J=X.get(D);J===void 0&&(J=o.getUniformBlockIndex(ce,D.name),X.set(D,J))}function Ve(D,ce){let J=c.get(ce).get(D);l.get(ce)!==J&&(o.uniformBlockBinding(ce,J,D.__bindingPointIndex),l.set(ce,J))}function dt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),i.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),f={},re=null,se={},d={},p=new WeakMap,h=[],x=null,m=!1,I=null,u=null,g=null,y=null,v=null,S=null,b=null,E=new He(0,0,0),T=0,w=!1,_=null,R=null,P=null,N=null,O=null,Ke.set(0,0,o.canvas.width,o.canvas.height),K.set(0,0,o.canvas.width,o.canvas.height),a.reset(),i.reset(),s.reset()}return{buffers:{color:a,depth:i,stencil:s},enable:le,disable:Re,bindFramebuffer:ke,drawBuffers:We,useProgram:gt,setBlending:B,setMaterial:So,setFlipSided:Xe,setCullFace:Be,setLineWidth:be,setPolygonOffset:at,setScissorTest:Ae,activeTexture:F,bindTexture:M,unbindTexture:z,compressedTexImage2D:Q,compressedTexImage3D:ee,texImage2D:ge,texImage3D:Pe,updateUBOMapping:$e,uniformBlockBinding:Ve,texStorage2D:je,texStorage3D:ne,texSubImage2D:$,texSubImage3D:Ce,compressedTexSubImage2D:fe,compressedTexSubImage3D:xe,scissor:De,viewport:Ie,reset:dt}}function BS(o,e,t,n){let r=eF(n);switch(t){case YS:return o*e;case ZS:return o*e;case $S:return o*e*2;case jS:return o*e/r.components*r.byteLength;case Mx:return o*e/r.components*r.byteLength;case QS:return o*e*2/r.components*r.byteLength;case wx:return o*e*2/r.components*r.byteLength;case KS:return o*e*3/r.components*r.byteLength;case Tn:return o*e*4/r.components*r.byteLength;case bx:return o*e*4/r.components*r.byteLength;case au:case iu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case su:case lu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case mm:case gm:return Math.max(o,16)*Math.max(e,8)/4;case hm:case xm:return Math.max(o,8)*Math.max(e,8)/2;case Im:case ym:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case vm:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Sm:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _m:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Mm:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case wm:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case bm:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Cm:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Em:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Tm:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Am:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Fm:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Rm:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Pm:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Dm:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case km:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case cu:case Lm:case Bm:return Math.ceil(o/4)*Math.ceil(e/4)*16;case JS:case Nm:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Om:case Um:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function eF(o){switch(o){case br:case WS:return{byteLength:1,components:1};case Ol:case qS:case Wl:return{byteLength:2,components:1};case Sx:case _x:return{byteLength:2,components:4};case ei:case vx:case Sr:return{byteLength:4,components:1};case XS:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function tF(o,e,t,n,r,a,i){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,f=new WeakMap,d,p=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(F,M){return h?new OffscreenCanvas(F,M):du("canvas")}function m(F,M,z){let Q=1,ee=Ae(F);if((ee.width>z||ee.height>z)&&(Q=z/Math.max(ee.width,ee.height)),Q<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let $=Math.floor(Q*ee.width),Ce=Math.floor(Q*ee.height);d===void 0&&(d=x($,Ce));let fe=M?x($,Ce):d;return fe.width=$,fe.height=Ce,fe.getContext("2d").drawImage(F,0,0,$,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+$+"x"+Ce+")."),fe}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),F;return F}function I(F){return F.generateMipmaps}function u(F){o.generateMipmap(F)}function g(F){return F.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?o.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function y(F,M,z,Q,ee=!1){if(F!==null){if(o[F]!==void 0)return o[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let $=M;if(M===o.RED&&(z===o.FLOAT&&($=o.R32F),z===o.HALF_FLOAT&&($=o.R16F),z===o.UNSIGNED_BYTE&&($=o.R8)),M===o.RED_INTEGER&&(z===o.UNSIGNED_BYTE&&($=o.R8UI),z===o.UNSIGNED_SHORT&&($=o.R16UI),z===o.UNSIGNED_INT&&($=o.R32UI),z===o.BYTE&&($=o.R8I),z===o.SHORT&&($=o.R16I),z===o.INT&&($=o.R32I)),M===o.RG&&(z===o.FLOAT&&($=o.RG32F),z===o.HALF_FLOAT&&($=o.RG16F),z===o.UNSIGNED_BYTE&&($=o.RG8)),M===o.RG_INTEGER&&(z===o.UNSIGNED_BYTE&&($=o.RG8UI),z===o.UNSIGNED_SHORT&&($=o.RG16UI),z===o.UNSIGNED_INT&&($=o.RG32UI),z===o.BYTE&&($=o.RG8I),z===o.SHORT&&($=o.RG16I),z===o.INT&&($=o.RG32I)),M===o.RGB_INTEGER&&(z===o.UNSIGNED_BYTE&&($=o.RGB8UI),z===o.UNSIGNED_SHORT&&($=o.RGB16UI),z===o.UNSIGNED_INT&&($=o.RGB32UI),z===o.BYTE&&($=o.RGB8I),z===o.SHORT&&($=o.RGB16I),z===o.INT&&($=o.RGB32I)),M===o.RGBA_INTEGER&&(z===o.UNSIGNED_BYTE&&($=o.RGBA8UI),z===o.UNSIGNED_SHORT&&($=o.RGBA16UI),z===o.UNSIGNED_INT&&($=o.RGBA32UI),z===o.BYTE&&($=o.RGBA8I),z===o.SHORT&&($=o.RGBA16I),z===o.INT&&($=o.RGBA32I)),M===o.RGB&&z===o.UNSIGNED_INT_5_9_9_9_REV&&($=o.RGB9_E5),M===o.RGBA){let Ce=ee?Pu:Je.getTransfer(Q);z===o.FLOAT&&($=o.RGBA32F),z===o.HALF_FLOAT&&($=o.RGBA16F),z===o.UNSIGNED_BYTE&&($=Ce===ct?o.SRGB8_ALPHA8:o.RGBA8),z===o.UNSIGNED_SHORT_4_4_4_4&&($=o.RGBA4),z===o.UNSIGNED_SHORT_5_5_5_1&&($=o.RGB5_A1)}return($===o.R16F||$===o.R32F||$===o.RG16F||$===o.RG32F||$===o.RGBA16F||$===o.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(F,M){let z;return F?M===null||M===ei||M===ms?z=o.DEPTH24_STENCIL8:M===Sr?z=o.DEPTH32F_STENCIL8:M===Ol&&(z=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ei||M===ms?z=o.DEPTH_COMPONENT24:M===Sr?z=o.DEPTH_COMPONENT32F:M===Ol&&(z=o.DEPTH_COMPONENT16),z}function S(F,M){return I(F)===!0||F.isFramebufferTexture&&F.minFilter!==An&&F.minFilter!==Wn?Math.log2(Math.max(M.width,M.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?M.mipmaps.length:1}function b(F){let M=F.target;M.removeEventListener("dispose",b),T(M),M.isVideoTexture&&f.delete(M)}function E(F){let M=F.target;M.removeEventListener("dispose",E),_(M)}function T(F){let M=n.get(F);if(M.__webglInit===void 0)return;let z=F.source,Q=p.get(z);if(Q){let ee=Q[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&w(F),Object.keys(Q).length===0&&p.delete(z)}n.remove(F)}function w(F){let M=n.get(F);o.deleteTexture(M.__webglTexture);let z=F.source,Q=p.get(z);delete Q[M.__cacheKey],i.memory.textures--}function _(F){let M=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let ee=0;ee<M.__webglFramebuffer[Q].length;ee++)o.deleteFramebuffer(M.__webglFramebuffer[Q][ee]);else o.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&o.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)o.deleteFramebuffer(M.__webglFramebuffer[Q]);else o.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&o.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&o.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&o.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&o.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let z=F.textures;for(let Q=0,ee=z.length;Q<ee;Q++){let $=n.get(z[Q]);$.__webglTexture&&(o.deleteTexture($.__webglTexture),i.memory.textures--),n.remove(z[Q])}n.remove(F)}let R=0;function P(){R=0}function N(){let F=R;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),R+=1,F}function O(F){let M=[];return M.push(F.wrapS),M.push(F.wrapT),M.push(F.wrapR||0),M.push(F.magFilter),M.push(F.minFilter),M.push(F.anisotropy),M.push(F.internalFormat),M.push(F.format),M.push(F.type),M.push(F.generateMipmaps),M.push(F.premultiplyAlpha),M.push(F.flipY),M.push(F.unpackAlignment),M.push(F.colorSpace),M.join()}function Z(F,M){let z=n.get(F);if(F.isVideoTexture&&be(F),F.isRenderTargetTexture===!1&&F.version>0&&z.__version!==F.version){let Q=F.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,F,M);return}}t.bindTexture(o.TEXTURE_2D,z.__webglTexture,o.TEXTURE0+M)}function W(F,M){let z=n.get(F);if(F.version>0&&z.__version!==F.version){K(z,F,M);return}t.bindTexture(o.TEXTURE_2D_ARRAY,z.__webglTexture,o.TEXTURE0+M)}function j(F,M){let z=n.get(F);if(F.version>0&&z.__version!==F.version){K(z,F,M);return}t.bindTexture(o.TEXTURE_3D,z.__webglTexture,o.TEXTURE0+M)}function H(F,M){let z=n.get(F);if(F.version>0&&z.__version!==F.version){oe(z,F,M);return}t.bindTexture(o.TEXTURE_CUBE_MAP,z.__webglTexture,o.TEXTURE0+M)}let re={[dm]:o.REPEAT,[Qa]:o.CLAMP_TO_EDGE,[pm]:o.MIRRORED_REPEAT},se={[An]:o.NEAREST,[Ub]:o.NEAREST_MIPMAP_NEAREST,[Bf]:o.NEAREST_MIPMAP_LINEAR,[Wn]:o.LINEAR,[Ah]:o.LINEAR_MIPMAP_NEAREST,[Ja]:o.LINEAR_MIPMAP_LINEAR},Se={[Wb]:o.NEVER,[$b]:o.ALWAYS,[qb]:o.LESS,[e1]:o.LEQUAL,[Xb]:o.EQUAL,[Zb]:o.GEQUAL,[Yb]:o.GREATER,[Kb]:o.NOTEQUAL};function Fe(F,M){if(M.type===Sr&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Wn||M.magFilter===Ah||M.magFilter===Bf||M.magFilter===Ja||M.minFilter===Wn||M.minFilter===Ah||M.minFilter===Bf||M.minFilter===Ja)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(F,o.TEXTURE_WRAP_S,re[M.wrapS]),o.texParameteri(F,o.TEXTURE_WRAP_T,re[M.wrapT]),(F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY)&&o.texParameteri(F,o.TEXTURE_WRAP_R,re[M.wrapR]),o.texParameteri(F,o.TEXTURE_MAG_FILTER,se[M.magFilter]),o.texParameteri(F,o.TEXTURE_MIN_FILTER,se[M.minFilter]),M.compareFunction&&(o.texParameteri(F,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(F,o.TEXTURE_COMPARE_FUNC,Se[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===An||M.minFilter!==Bf&&M.minFilter!==Ja||M.type===Sr&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");o.texParameterf(F,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ke(F,M){let z=!1;F.__webglInit===void 0&&(F.__webglInit=!0,M.addEventListener("dispose",b));let Q=M.source,ee=p.get(Q);ee===void 0&&(ee={},p.set(Q,ee));let $=O(M);if($!==F.__cacheKey){ee[$]===void 0&&(ee[$]={texture:o.createTexture(),usedTimes:0},i.memory.textures++,z=!0),ee[$].usedTimes++;let Ce=ee[F.__cacheKey];Ce!==void 0&&(ee[F.__cacheKey].usedTimes--,Ce.usedTimes===0&&w(M)),F.__cacheKey=$,F.__webglTexture=ee[$].texture}return z}function K(F,M,z){let Q=o.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=o.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=o.TEXTURE_3D);let ee=Ke(F,M),$=M.source;t.bindTexture(Q,F.__webglTexture,o.TEXTURE0+z);let Ce=n.get($);if($.version!==Ce.__version||ee===!0){t.activeTexture(o.TEXTURE0+z);let fe=Je.getPrimaries(Je.workingColorSpace),xe=M.colorSpace===ua?null:Je.getPrimaries(M.colorSpace),je=M.colorSpace===ua||fe===xe?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,M.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,M.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let ne=m(M.image,!1,r.maxTextureSize);ne=at(M,ne);let ge=a.convert(M.format,M.colorSpace),Pe=a.convert(M.type),De=y(M.internalFormat,ge,Pe,M.colorSpace,M.isVideoTexture);Fe(Q,M);let Ie,$e=M.mipmaps,Ve=M.isVideoTexture!==!0,dt=Ce.__version===void 0||ee===!0,D=$.dataReady,ce=S(M,ne);if(M.isDepthTexture)De=v(M.format===xs,M.type),dt&&(Ve?t.texStorage2D(o.TEXTURE_2D,1,De,ne.width,ne.height):t.texImage2D(o.TEXTURE_2D,0,De,ne.width,ne.height,0,ge,Pe,null));else if(M.isDataTexture)if($e.length>0){Ve&&dt&&t.texStorage2D(o.TEXTURE_2D,ce,De,$e[0].width,$e[0].height);for(let X=0,J=$e.length;X<J;X++)Ie=$e[X],Ve?D&&t.texSubImage2D(o.TEXTURE_2D,X,0,0,Ie.width,Ie.height,ge,Pe,Ie.data):t.texImage2D(o.TEXTURE_2D,X,De,Ie.width,Ie.height,0,ge,Pe,Ie.data);M.generateMipmaps=!1}else Ve?(dt&&t.texStorage2D(o.TEXTURE_2D,ce,De,ne.width,ne.height),D&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,ne.width,ne.height,ge,Pe,ne.data)):t.texImage2D(o.TEXTURE_2D,0,De,ne.width,ne.height,0,ge,Pe,ne.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ve&&dt&&t.texStorage3D(o.TEXTURE_2D_ARRAY,ce,De,$e[0].width,$e[0].height,ne.depth);for(let X=0,J=$e.length;X<J;X++)if(Ie=$e[X],M.format!==Tn)if(ge!==null)if(Ve){if(D)if(M.layerUpdates.size>0){let pe=BS(Ie.width,Ie.height,M.format,M.type);for(let ue of M.layerUpdates){let Oe=Ie.data.subarray(ue*pe/Ie.data.BYTES_PER_ELEMENT,(ue+1)*pe/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,X,0,0,ue,Ie.width,Ie.height,1,ge,Oe)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,X,0,0,0,Ie.width,Ie.height,ne.depth,ge,Ie.data)}else t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,X,De,Ie.width,Ie.height,ne.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?D&&t.texSubImage3D(o.TEXTURE_2D_ARRAY,X,0,0,0,Ie.width,Ie.height,ne.depth,ge,Pe,Ie.data):t.texImage3D(o.TEXTURE_2D_ARRAY,X,De,Ie.width,Ie.height,ne.depth,0,ge,Pe,Ie.data)}else{Ve&&dt&&t.texStorage2D(o.TEXTURE_2D,ce,De,$e[0].width,$e[0].height);for(let X=0,J=$e.length;X<J;X++)Ie=$e[X],M.format!==Tn?ge!==null?Ve?D&&t.compressedTexSubImage2D(o.TEXTURE_2D,X,0,0,Ie.width,Ie.height,ge,Ie.data):t.compressedTexImage2D(o.TEXTURE_2D,X,De,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?D&&t.texSubImage2D(o.TEXTURE_2D,X,0,0,Ie.width,Ie.height,ge,Pe,Ie.data):t.texImage2D(o.TEXTURE_2D,X,De,Ie.width,Ie.height,0,ge,Pe,Ie.data)}else if(M.isDataArrayTexture)if(Ve){if(dt&&t.texStorage3D(o.TEXTURE_2D_ARRAY,ce,De,ne.width,ne.height,ne.depth),D)if(M.layerUpdates.size>0){let X=BS(ne.width,ne.height,M.format,M.type);for(let J of M.layerUpdates){let pe=ne.data.subarray(J*X/ne.data.BYTES_PER_ELEMENT,(J+1)*X/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,ge,Pe,pe)}M.clearLayerUpdates()}else t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ge,Pe,ne.data)}else t.texImage3D(o.TEXTURE_2D_ARRAY,0,De,ne.width,ne.height,ne.depth,0,ge,Pe,ne.data);else if(M.isData3DTexture)Ve?(dt&&t.texStorage3D(o.TEXTURE_3D,ce,De,ne.width,ne.height,ne.depth),D&&t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ge,Pe,ne.data)):t.texImage3D(o.TEXTURE_3D,0,De,ne.width,ne.height,ne.depth,0,ge,Pe,ne.data);else if(M.isFramebufferTexture){if(dt)if(Ve)t.texStorage2D(o.TEXTURE_2D,ce,De,ne.width,ne.height);else{let X=ne.width,J=ne.height;for(let pe=0;pe<ce;pe++)t.texImage2D(o.TEXTURE_2D,pe,De,X,J,0,ge,Pe,null),X>>=1,J>>=1}}else if($e.length>0){if(Ve&&dt){let X=Ae($e[0]);t.texStorage2D(o.TEXTURE_2D,ce,De,X.width,X.height)}for(let X=0,J=$e.length;X<J;X++)Ie=$e[X],Ve?D&&t.texSubImage2D(o.TEXTURE_2D,X,0,0,ge,Pe,Ie):t.texImage2D(o.TEXTURE_2D,X,De,ge,Pe,Ie);M.generateMipmaps=!1}else if(Ve){if(dt){let X=Ae(ne);t.texStorage2D(o.TEXTURE_2D,ce,De,X.width,X.height)}D&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,ge,Pe,ne)}else t.texImage2D(o.TEXTURE_2D,0,De,ge,Pe,ne);I(M)&&u(Q),Ce.__version=$.version,M.onUpdate&&M.onUpdate(M)}F.__version=M.version}function oe(F,M,z){if(M.image.length!==6)return;let Q=Ke(F,M),ee=M.source;t.bindTexture(o.TEXTURE_CUBE_MAP,F.__webglTexture,o.TEXTURE0+z);let $=n.get(ee);if(ee.version!==$.__version||Q===!0){t.activeTexture(o.TEXTURE0+z);let Ce=Je.getPrimaries(Je.workingColorSpace),fe=M.colorSpace===ua?null:Je.getPrimaries(M.colorSpace),xe=M.colorSpace===ua||Ce===fe?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,M.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,M.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let je=M.isCompressedTexture||M.image[0].isCompressedTexture,ne=M.image[0]&&M.image[0].isDataTexture,ge=[];for(let J=0;J<6;J++)!je&&!ne?ge[J]=m(M.image[J],!0,r.maxCubemapSize):ge[J]=ne?M.image[J].image:M.image[J],ge[J]=at(M,ge[J]);let Pe=ge[0],De=a.convert(M.format,M.colorSpace),Ie=a.convert(M.type),$e=y(M.internalFormat,De,Ie,M.colorSpace),Ve=M.isVideoTexture!==!0,dt=$.__version===void 0||Q===!0,D=ee.dataReady,ce=S(M,Pe);Fe(o.TEXTURE_CUBE_MAP,M);let X;if(je){Ve&&dt&&t.texStorage2D(o.TEXTURE_CUBE_MAP,ce,$e,Pe.width,Pe.height);for(let J=0;J<6;J++){X=ge[J].mipmaps;for(let pe=0;pe<X.length;pe++){let ue=X[pe];M.format!==Tn?De!==null?Ve?D&&t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,0,0,ue.width,ue.height,De,ue.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,$e,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?D&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,0,0,ue.width,ue.height,De,Ie,ue.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,$e,ue.width,ue.height,0,De,Ie,ue.data)}}}else{if(X=M.mipmaps,Ve&&dt){X.length>0&&ce++;let J=Ae(ge[0]);t.texStorage2D(o.TEXTURE_CUBE_MAP,ce,$e,J.width,J.height)}for(let J=0;J<6;J++)if(ne){Ve?D&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ge[J].width,ge[J].height,De,Ie,ge[J].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,$e,ge[J].width,ge[J].height,0,De,Ie,ge[J].data);for(let pe=0;pe<X.length;pe++){let Oe=X[pe].image[J].image;Ve?D&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,0,0,Oe.width,Oe.height,De,Ie,Oe.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,$e,Oe.width,Oe.height,0,De,Ie,Oe.data)}}else{Ve?D&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,De,Ie,ge[J]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,$e,De,Ie,ge[J]);for(let pe=0;pe<X.length;pe++){let ue=X[pe];Ve?D&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,0,0,De,Ie,ue.image[J]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,$e,De,Ie,ue.image[J])}}}I(M)&&u(o.TEXTURE_CUBE_MAP),$.__version=ee.version,M.onUpdate&&M.onUpdate(M)}F.__version=M.version}function ye(F,M,z,Q,ee,$){let Ce=a.convert(z.format,z.colorSpace),fe=a.convert(z.type),xe=y(z.internalFormat,Ce,fe,z.colorSpace),je=n.get(M),ne=n.get(z);if(ne.__renderTarget=M,!je.__hasExternalTextures){let ge=Math.max(1,M.width>>$),Pe=Math.max(1,M.height>>$);ee===o.TEXTURE_3D||ee===o.TEXTURE_2D_ARRAY?t.texImage3D(ee,$,xe,ge,Pe,M.depth,0,Ce,fe,null):t.texImage2D(ee,$,xe,ge,Pe,0,Ce,fe,null)}t.bindFramebuffer(o.FRAMEBUFFER,F),Be(M)?s.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Q,ee,ne.__webglTexture,0,Xe(M)):(ee===o.TEXTURE_2D||ee>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Q,ee,ne.__webglTexture,$),t.bindFramebuffer(o.FRAMEBUFFER,null)}function le(F,M,z){if(o.bindRenderbuffer(o.RENDERBUFFER,F),M.depthBuffer){let Q=M.depthTexture,ee=Q&&Q.isDepthTexture?Q.type:null,$=v(M.stencilBuffer,ee),Ce=M.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,fe=Xe(M);Be(M)?s.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,fe,$,M.width,M.height):z?o.renderbufferStorageMultisample(o.RENDERBUFFER,fe,$,M.width,M.height):o.renderbufferStorage(o.RENDERBUFFER,$,M.width,M.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ce,o.RENDERBUFFER,F)}else{let Q=M.textures;for(let ee=0;ee<Q.length;ee++){let $=Q[ee],Ce=a.convert($.format,$.colorSpace),fe=a.convert($.type),xe=y($.internalFormat,Ce,fe,$.colorSpace),je=Xe(M);z&&Be(M)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,je,xe,M.width,M.height):Be(M)?s.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,je,xe,M.width,M.height):o.renderbufferStorage(o.RENDERBUFFER,xe,M.width,M.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Re(F,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(o.FRAMEBUFFER,F),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(M.depthTexture);Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z(M.depthTexture,0);let ee=Q.__webglTexture,$=Xe(M);if(M.depthTexture.format===ls)Be(M)?s.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ee,0,$):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ee,0);else if(M.depthTexture.format===xs)Be(M)?s.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ee,0,$):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function ke(F){let M=n.get(F),z=F.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==F.depthTexture){let Q=F.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",ee)};Q.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=Q}if(F.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Re(M.__webglFramebuffer,F)}else if(z){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=o.createRenderbuffer(),le(M.__webglDepthbuffer[Q],F,!1);else{let ee=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer[Q];o.bindRenderbuffer(o.RENDERBUFFER,$),o.framebufferRenderbuffer(o.FRAMEBUFFER,ee,o.RENDERBUFFER,$)}}else if(t.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=o.createRenderbuffer(),le(M.__webglDepthbuffer,F,!1);else{let Q=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ee),o.framebufferRenderbuffer(o.FRAMEBUFFER,Q,o.RENDERBUFFER,ee)}t.bindFramebuffer(o.FRAMEBUFFER,null)}function We(F,M,z){let Q=n.get(F);M!==void 0&&ye(Q.__webglFramebuffer,F,F.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),z!==void 0&&ke(F)}function gt(F){let M=F.texture,z=n.get(F),Q=n.get(M);F.addEventListener("dispose",E);let ee=F.textures,$=F.isWebGLCubeRenderTarget===!0,Ce=ee.length>1;if(Ce||(Q.__webglTexture===void 0&&(Q.__webglTexture=o.createTexture()),Q.__version=M.version,i.memory.textures++),$){z.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[fe]=[];for(let xe=0;xe<M.mipmaps.length;xe++)z.__webglFramebuffer[fe][xe]=o.createFramebuffer()}else z.__webglFramebuffer[fe]=o.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let fe=0;fe<M.mipmaps.length;fe++)z.__webglFramebuffer[fe]=o.createFramebuffer()}else z.__webglFramebuffer=o.createFramebuffer();if(Ce)for(let fe=0,xe=ee.length;fe<xe;fe++){let je=n.get(ee[fe]);je.__webglTexture===void 0&&(je.__webglTexture=o.createTexture(),i.memory.textures++)}if(F.samples>0&&Be(F)===!1){z.__webglMultisampledFramebuffer=o.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let fe=0;fe<ee.length;fe++){let xe=ee[fe];z.__webglColorRenderbuffer[fe]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,z.__webglColorRenderbuffer[fe]);let je=a.convert(xe.format,xe.colorSpace),ne=a.convert(xe.type),ge=y(xe.internalFormat,je,ne,xe.colorSpace,F.isXRRenderTarget===!0),Pe=Xe(F);o.renderbufferStorageMultisample(o.RENDERBUFFER,Pe,ge,F.width,F.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+fe,o.RENDERBUFFER,z.__webglColorRenderbuffer[fe])}o.bindRenderbuffer(o.RENDERBUFFER,null),F.depthBuffer&&(z.__webglDepthRenderbuffer=o.createRenderbuffer(),le(z.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if($){t.bindTexture(o.TEXTURE_CUBE_MAP,Q.__webglTexture),Fe(o.TEXTURE_CUBE_MAP,M);for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)ye(z.__webglFramebuffer[fe][xe],F,M,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+fe,xe);else ye(z.__webglFramebuffer[fe],F,M,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);I(M)&&u(o.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let fe=0,xe=ee.length;fe<xe;fe++){let je=ee[fe],ne=n.get(je);t.bindTexture(o.TEXTURE_2D,ne.__webglTexture),Fe(o.TEXTURE_2D,je),ye(z.__webglFramebuffer,F,je,o.COLOR_ATTACHMENT0+fe,o.TEXTURE_2D,0),I(je)&&u(o.TEXTURE_2D)}t.unbindTexture()}else{let fe=o.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(fe=F.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(fe,Q.__webglTexture),Fe(fe,M),M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)ye(z.__webglFramebuffer[xe],F,M,o.COLOR_ATTACHMENT0,fe,xe);else ye(z.__webglFramebuffer,F,M,o.COLOR_ATTACHMENT0,fe,0);I(M)&&u(fe),t.unbindTexture()}F.depthBuffer&&ke(F)}function Ze(F){let M=F.textures;for(let z=0,Q=M.length;z<Q;z++){let ee=M[z];if(I(ee)){let $=g(F),Ce=n.get(ee).__webglTexture;t.bindTexture($,Ce),u($),t.unbindTexture()}}}let wt=[],B=[];function So(F){if(F.samples>0){if(Be(F)===!1){let M=F.textures,z=F.width,Q=F.height,ee=o.COLOR_BUFFER_BIT,$=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ce=n.get(F),fe=M.length>1;if(fe)for(let xe=0;xe<M.length;xe++)t.bindFramebuffer(o.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+xe,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,Ce.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+xe,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let xe=0;xe<M.length;xe++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ee|=o.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ee|=o.STENCIL_BUFFER_BIT)),fe){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ce.__webglColorRenderbuffer[xe]);let je=n.get(M[xe]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,je,0)}o.blitFramebuffer(0,0,z,Q,0,0,z,Q,ee,o.NEAREST),l===!0&&(wt.length=0,B.length=0,wt.push(o.COLOR_ATTACHMENT0+xe),F.depthBuffer&&F.resolveDepthBuffer===!1&&(wt.push($),B.push($),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,B)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),fe)for(let xe=0;xe<M.length;xe++){t.bindFramebuffer(o.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+xe,o.RENDERBUFFER,Ce.__webglColorRenderbuffer[xe]);let je=n.get(M[xe]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,Ce.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+xe,o.TEXTURE_2D,je,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let M=F.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[M])}}}function Xe(F){return Math.min(r.maxSamples,F.samples)}function Be(F){let M=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function be(F){let M=i.render.frame;f.get(F)!==M&&(f.set(F,M),F.update())}function at(F,M){let z=F.colorSpace,Q=F.format,ee=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||z!==vs&&z!==ua&&(Je.getTransfer(z)===ct?(Q!==Tn||ee!==br)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function Ae(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=We,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=So,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Be}function oF(o,e){function t(n,r=ua){let a,i=Je.getTransfer(r);if(n===br)return o.UNSIGNED_BYTE;if(n===Sx)return o.UNSIGNED_SHORT_4_4_4_4;if(n===_x)return o.UNSIGNED_SHORT_5_5_5_1;if(n===XS)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===WS)return o.BYTE;if(n===qS)return o.SHORT;if(n===Ol)return o.UNSIGNED_SHORT;if(n===vx)return o.INT;if(n===ei)return o.UNSIGNED_INT;if(n===Sr)return o.FLOAT;if(n===Wl)return o.HALF_FLOAT;if(n===YS)return o.ALPHA;if(n===KS)return o.RGB;if(n===Tn)return o.RGBA;if(n===ZS)return o.LUMINANCE;if(n===$S)return o.LUMINANCE_ALPHA;if(n===ls)return o.DEPTH_COMPONENT;if(n===xs)return o.DEPTH_STENCIL;if(n===jS)return o.RED;if(n===Mx)return o.RED_INTEGER;if(n===QS)return o.RG;if(n===wx)return o.RG_INTEGER;if(n===bx)return o.RGBA_INTEGER;if(n===au||n===iu||n===su||n===lu)if(i===ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===au)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===iu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===su)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===au)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===iu)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===su)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lu)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hm||n===mm||n===xm||n===gm)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===hm)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mm)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xm)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gm)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Im||n===ym||n===vm)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Im||n===ym)return i===ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===vm)return i===ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sm||n===_m||n===Mm||n===wm||n===bm||n===Cm||n===Em||n===Tm||n===Am||n===Fm||n===Rm||n===Pm||n===Dm||n===km)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Sm)return i===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_m)return i===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mm)return i===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wm)return i===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bm)return i===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cm)return i===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Em)return i===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tm)return i===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Am)return i===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fm)return i===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rm)return i===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pm)return i===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dm)return i===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===km)return i===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cu||n===Lm||n===Bm)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===cu)return i===ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lm)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bm)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===JS||n===Nm||n===Om||n===Um)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===cu)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Nm)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Om)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Um)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:t}}var ox=class extends To{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},qn=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},nF={type:"move"},Bl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,i=null,s=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){i=!0;for(let m of e.hand.values()){let I=t.getJointPose(m,n),u=this._getHandJoint(c,m);I!==null&&(u.matrix.fromArray(I.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=I.radius),u.visible=I!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=f.position.distanceTo(d.position),h=.02,x=.005;c.inputState.pinching&&p>h+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=h-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(nF)))}return s!==null&&(s.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=i!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rF=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aF=`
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

}`,nx=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Fo,a=e.properties.get(r);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ro({vertexShader:rF,fragmentShader:aF,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new Er(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rx=class extends ma{constructor(e,t){super();let n=this,r=null,a=1,i=null,s="local-floor",l=1,c=null,f=null,d=null,p=null,h=null,x=null,m=new nx,I=t.getContextAttributes(),u=null,g=null,y=[],v=[],S=new tt,b=null,E=new To;E.viewport=new ot;let T=new To;T.viewport=new ot;let w=[E,T],_=new ox,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let oe=y[K];return oe===void 0&&(oe=new Bl,y[K]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(K){let oe=y[K];return oe===void 0&&(oe=new Bl,y[K]=oe),oe.getGripSpace()},this.getHand=function(K){let oe=y[K];return oe===void 0&&(oe=new Bl,y[K]=oe),oe.getHandSpace()};function N(K){let oe=v.indexOf(K.inputSource);if(oe===-1)return;let ye=y[oe];ye!==void 0&&(ye.update(K.inputSource,K.frame,c||i),ye.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",Z);for(let K=0;K<y.length;K++){let oe=v[K];oe!==null&&(v[K]=null,y[K].disconnect(oe))}R=null,P=null,m.reset(),e.setRenderTarget(u),h=null,p=null,d=null,r=null,g=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||i},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(u=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",O),r.addEventListener("inputsourceschange",Z),I.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(S),r.renderState.layers===void 0){let oe={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),g=new Cr(h.framebufferWidth,h.framebufferHeight,{format:Tn,type:br,colorSpace:e.outputColorSpace,stencilBuffer:I.stencil})}else{let oe=null,ye=null,le=null;I.depth&&(le=I.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=I.stencil?xs:ls,ye=I.stencil?ms:ei);let Re={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:a};d=new XRWebGLBinding(r,t),p=d.createProjectionLayer(Re),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),g=new Cr(p.textureWidth,p.textureHeight,{format:Tn,type:br,depthTexture:new _u(p.textureWidth,p.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:I.stencil,colorSpace:e.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,i=await r.requestReferenceSpace(s),Ke.setContext(r),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(K){for(let oe=0;oe<K.removed.length;oe++){let ye=K.removed[oe],le=v.indexOf(ye);le>=0&&(v[le]=null,y[le].disconnect(ye))}for(let oe=0;oe<K.added.length;oe++){let ye=K.added[oe],le=v.indexOf(ye);if(le===-1){for(let ke=0;ke<y.length;ke++)if(ke>=v.length){v.push(ye),le=ke;break}else if(v[ke]===null){v[ke]=ye,le=ke;break}if(le===-1)break}let Re=y[le];Re&&Re.connect(ye)}}let W=new A,j=new A;function H(K,oe,ye){W.setFromMatrixPosition(oe.matrixWorld),j.setFromMatrixPosition(ye.matrixWorld);let le=W.distanceTo(j),Re=oe.projectionMatrix.elements,ke=ye.projectionMatrix.elements,We=Re[14]/(Re[10]-1),gt=Re[14]/(Re[10]+1),Ze=(Re[9]+1)/Re[5],wt=(Re[9]-1)/Re[5],B=(Re[8]-1)/Re[0],So=(ke[8]+1)/ke[0],Xe=We*B,Be=We*So,be=le/(-B+So),at=be*-B;if(oe.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(at),K.translateZ(be),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Re[10]===-1)K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Ae=We+be,F=gt+be,M=Xe-at,z=Be+(le-at),Q=Ze*gt/F*Ae,ee=wt*gt/F*Ae;K.projectionMatrix.makePerspective(M,z,Q,ee,Ae,F),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function re(K,oe){oe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(oe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let oe=K.near,ye=K.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),_.near=T.near=E.near=oe,_.far=T.far=E.far=ye,(R!==_.near||P!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,P=_.far),E.layers.mask=K.layers.mask|2,T.layers.mask=K.layers.mask|4,_.layers.mask=E.layers.mask|T.layers.mask;let le=K.parent,Re=_.cameras;re(_,le);for(let ke=0;ke<Re.length;ke++)re(Re[ke],le);Re.length===2?H(_,E,T):_.projectionMatrix.copy(E.projectionMatrix),se(K,_,le)};function se(K,oe,ye){ye===null?K.matrix.copy(oe.matrixWorld):(K.matrix.copy(ye.matrixWorld),K.matrix.invert(),K.matrix.multiply(oe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ul*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(p===null&&h===null))return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(_)};let Se=null;function Fe(K,oe){if(f=oe.getViewerPose(c||i),x=oe,f!==null){let ye=f.views;h!==null&&(e.setRenderTargetFramebuffer(g,h.framebuffer),e.setRenderTarget(g));let le=!1;ye.length!==_.cameras.length&&(_.cameras.length=0,le=!0);for(let ke=0;ke<ye.length;ke++){let We=ye[ke],gt=null;if(h!==null)gt=h.getViewport(We);else{let wt=d.getViewSubImage(p,We);gt=wt.viewport,ke===0&&(e.setRenderTargetTextures(g,wt.colorTexture,p.ignoreDepthValues?void 0:wt.depthStencilTexture),e.setRenderTarget(g))}let Ze=w[ke];Ze===void 0&&(Ze=new To,Ze.layers.enable(ke),Ze.viewport=new ot,w[ke]=Ze),Ze.matrix.fromArray(We.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(We.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(gt.x,gt.y,gt.width,gt.height),ke===0&&(_.matrix.copy(Ze.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),le===!0&&_.cameras.push(Ze)}let Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")){let ke=d.getDepthInformation(ye[0]);ke&&ke.isValid&&ke.texture&&m.init(e,ke,r.renderState)}}for(let ye=0;ye<y.length;ye++){let le=v[ye],Re=y[ye];le!==null&&Re!==void 0&&Re.update(le,oe,c||i)}Se&&Se(K,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),x=null}let Ke=new a1;Ke.setAnimationLoop(Fe),this.setAnimationLoop=function(K){Se=K},this.dispose=function(){}}},Ya=new Ho,iF=new ft;function sF(o,e){function t(I,u){I.matrixAutoUpdate===!0&&I.updateMatrix(),u.value.copy(I.matrix)}function n(I,u){u.color.getRGB(I.fogColor.value,r1(o)),u.isFog?(I.fogNear.value=u.near,I.fogFar.value=u.far):u.isFogExp2&&(I.fogDensity.value=u.density)}function r(I,u,g,y,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(I,u):u.isMeshToonMaterial?(a(I,u),d(I,u)):u.isMeshPhongMaterial?(a(I,u),f(I,u)):u.isMeshStandardMaterial?(a(I,u),p(I,u),u.isMeshPhysicalMaterial&&h(I,u,v)):u.isMeshMatcapMaterial?(a(I,u),x(I,u)):u.isMeshDepthMaterial?a(I,u):u.isMeshDistanceMaterial?(a(I,u),m(I,u)):u.isMeshNormalMaterial?a(I,u):u.isLineBasicMaterial?(i(I,u),u.isLineDashedMaterial&&s(I,u)):u.isPointsMaterial?l(I,u,g,y):u.isSpriteMaterial?c(I,u):u.isShadowMaterial?(I.color.value.copy(u.color),I.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(I,u){I.opacity.value=u.opacity,u.color&&I.diffuse.value.copy(u.color),u.emissive&&I.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(I.map.value=u.map,t(u.map,I.mapTransform)),u.alphaMap&&(I.alphaMap.value=u.alphaMap,t(u.alphaMap,I.alphaMapTransform)),u.bumpMap&&(I.bumpMap.value=u.bumpMap,t(u.bumpMap,I.bumpMapTransform),I.bumpScale.value=u.bumpScale,u.side===Uo&&(I.bumpScale.value*=-1)),u.normalMap&&(I.normalMap.value=u.normalMap,t(u.normalMap,I.normalMapTransform),I.normalScale.value.copy(u.normalScale),u.side===Uo&&I.normalScale.value.negate()),u.displacementMap&&(I.displacementMap.value=u.displacementMap,t(u.displacementMap,I.displacementMapTransform),I.displacementScale.value=u.displacementScale,I.displacementBias.value=u.displacementBias),u.emissiveMap&&(I.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,I.emissiveMapTransform)),u.specularMap&&(I.specularMap.value=u.specularMap,t(u.specularMap,I.specularMapTransform)),u.alphaTest>0&&(I.alphaTest.value=u.alphaTest);let g=e.get(u),y=g.envMap,v=g.envMapRotation;y&&(I.envMap.value=y,Ya.copy(v),Ya.x*=-1,Ya.y*=-1,Ya.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ya.y*=-1,Ya.z*=-1),I.envMapRotation.value.setFromMatrix4(iF.makeRotationFromEuler(Ya)),I.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,I.reflectivity.value=u.reflectivity,I.ior.value=u.ior,I.refractionRatio.value=u.refractionRatio),u.lightMap&&(I.lightMap.value=u.lightMap,I.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,I.lightMapTransform)),u.aoMap&&(I.aoMap.value=u.aoMap,I.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,I.aoMapTransform))}function i(I,u){I.diffuse.value.copy(u.color),I.opacity.value=u.opacity,u.map&&(I.map.value=u.map,t(u.map,I.mapTransform))}function s(I,u){I.dashSize.value=u.dashSize,I.totalSize.value=u.dashSize+u.gapSize,I.scale.value=u.scale}function l(I,u,g,y){I.diffuse.value.copy(u.color),I.opacity.value=u.opacity,I.size.value=u.size*g,I.scale.value=y*.5,u.map&&(I.map.value=u.map,t(u.map,I.uvTransform)),u.alphaMap&&(I.alphaMap.value=u.alphaMap,t(u.alphaMap,I.alphaMapTransform)),u.alphaTest>0&&(I.alphaTest.value=u.alphaTest)}function c(I,u){I.diffuse.value.copy(u.color),I.opacity.value=u.opacity,I.rotation.value=u.rotation,u.map&&(I.map.value=u.map,t(u.map,I.mapTransform)),u.alphaMap&&(I.alphaMap.value=u.alphaMap,t(u.alphaMap,I.alphaMapTransform)),u.alphaTest>0&&(I.alphaTest.value=u.alphaTest)}function f(I,u){I.specular.value.copy(u.specular),I.shininess.value=Math.max(u.shininess,1e-4)}function d(I,u){u.gradientMap&&(I.gradientMap.value=u.gradientMap)}function p(I,u){I.metalness.value=u.metalness,u.metalnessMap&&(I.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,I.metalnessMapTransform)),I.roughness.value=u.roughness,u.roughnessMap&&(I.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,I.roughnessMapTransform)),u.envMap&&(I.envMapIntensity.value=u.envMapIntensity)}function h(I,u,g){I.ior.value=u.ior,u.sheen>0&&(I.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),I.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(I.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,I.sheenColorMapTransform)),u.sheenRoughnessMap&&(I.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,I.sheenRoughnessMapTransform))),u.clearcoat>0&&(I.clearcoat.value=u.clearcoat,I.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(I.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,I.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(I.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,I.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(I.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,I.clearcoatNormalMapTransform),I.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Uo&&I.clearcoatNormalScale.value.negate())),u.dispersion>0&&(I.dispersion.value=u.dispersion),u.iridescence>0&&(I.iridescence.value=u.iridescence,I.iridescenceIOR.value=u.iridescenceIOR,I.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],I.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(I.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,I.iridescenceMapTransform)),u.iridescenceThicknessMap&&(I.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,I.iridescenceThicknessMapTransform))),u.transmission>0&&(I.transmission.value=u.transmission,I.transmissionSamplerMap.value=g.texture,I.transmissionSamplerSize.value.set(g.width,g.height),u.transmissionMap&&(I.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,I.transmissionMapTransform)),I.thickness.value=u.thickness,u.thicknessMap&&(I.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,I.thicknessMapTransform)),I.attenuationDistance.value=u.attenuationDistance,I.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(I.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(I.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,I.anisotropyMapTransform))),I.specularIntensity.value=u.specularIntensity,I.specularColor.value.copy(u.specularColor),u.specularColorMap&&(I.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,I.specularColorMapTransform)),u.specularIntensityMap&&(I.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,I.specularIntensityMapTransform))}function x(I,u){u.matcap&&(I.matcap.value=u.matcap)}function m(I,u){let g=e.get(u).light;I.referencePosition.value.setFromMatrixPosition(g.matrixWorld),I.nearDistance.value=g.shadow.camera.near,I.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function lF(o,e,t,n){let r={},a={},i=[],s=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,y){let v=y.program;n.uniformBlockBinding(g,v)}function c(g,y){let v=r[g.id];v===void 0&&(x(g),v=f(g),r[g.id]=v,g.addEventListener("dispose",I));let S=y.program;n.updateUBOMapping(g,S);let b=e.render.frame;a[g.id]!==b&&(p(g),a[g.id]=b)}function f(g){let y=d();g.__bindingPointIndex=y;let v=o.createBuffer(),S=g.__size,b=g.usage;return o.bindBuffer(o.UNIFORM_BUFFER,v),o.bufferData(o.UNIFORM_BUFFER,S,b),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,y,v),v}function d(){for(let g=0;g<s;g++)if(i.indexOf(g)===-1)return i.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(g){let y=r[g.id],v=g.uniforms,S=g.__cache;o.bindBuffer(o.UNIFORM_BUFFER,y);for(let b=0,E=v.length;b<E;b++){let T=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,_=T.length;w<_;w++){let R=T[w];if(h(R,b,w,S)===!0){let P=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],O=0;for(let Z=0;Z<N.length;Z++){let W=N[Z],j=m(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,o.bufferSubData(o.UNIFORM_BUFFER,P+O,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,O),O+=j.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,P,R.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function h(g,y,v,S){let b=g.value,E=y+"_"+v;if(S[E]===void 0)return typeof b=="number"||typeof b=="boolean"?S[E]=b:S[E]=b.clone(),!0;{let T=S[E];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return S[E]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function x(g){let y=g.uniforms,v=0,S=16;for(let E=0,T=y.length;E<T;E++){let w=Array.isArray(y[E])?y[E]:[y[E]];for(let _=0,R=w.length;_<R;_++){let P=w[_],N=Array.isArray(P.value)?P.value:[P.value];for(let O=0,Z=N.length;O<Z;O++){let W=N[O],j=m(W),H=v%S,re=H%j.boundary,se=H+re;v+=re,se!==0&&S-se<j.storage&&(v+=S-se),P.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=j.storage}}}let b=v%S;return b>0&&(v+=S-b),g.__size=v,g.__cache={},this}function m(g){let y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=48,y.storage=48):g.isMatrix4?(y.boundary=64,y.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),y}function I(g){let y=g.target;y.removeEventListener("dispose",I);let v=i.indexOf(y.__bindingPointIndex);i.splice(v,1),o.deleteBuffer(r[y.id]),delete r[y.id],delete a[y.id]}function u(){for(let g in r)o.deleteBuffer(r[g]);i=[],r={},a={}}return{bind:l,update:c,dispose:u}}var Mu=class{constructor(e={}){let{canvas:t=pC(),context:n=null,depth:r=!0,stencil:a=!1,alpha:i=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=i;let x=new Uint32Array(4),m=new Int32Array(4),I=null,u=null,g=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Io,this.toneMapping=pa,this.toneMappingExposure=1;let v=this,S=!1,b=0,E=0,T=null,w=-1,_=null,R=new ot,P=new ot,N=null,O=new He(0),Z=0,W=t.width,j=t.height,H=1,re=null,se=null,Se=new ot(0,0,W,j),Fe=new ot(0,0,W,j),Ke=!1,K=new vu,oe=!1,ye=!1,le=new ft,Re=new ft,ke=new A,We=new ot,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function wt(){return T===null?H:1}let B=n;function So(C,k){return t.getContext(C,k)}try{let C={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${gx}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",ue,!1),B===null){let k="webgl2";if(B=So(k,C),B===null)throw So(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Xe,Be,be,at,Ae,F,M,z,Q,ee,$,Ce,fe,xe,je,ne,ge,Pe,De,Ie,$e,Ve,dt,D;function ce(){Xe=new wA(B),Xe.init(),Ve=new oF(B,Xe),Be=new IA(B,Xe,e,Ve),be=new J2(B,Xe),Be.reverseDepthBuffer&&p&&be.buffers.depth.setReversed(!0),at=new EA(B),Ae=new z2,F=new tF(B,Xe,be,Ae,Be,Ve,at),M=new vA(v),z=new MA(v),Q=new kC(B),dt=new xA(B,Q),ee=new bA(B,Q,at,dt),$=new AA(B,ee,Q,at),De=new TA(B,Be,F),ne=new yA(Ae),Ce=new U2(v,M,z,Xe,Be,dt,ne),fe=new sF(v,Ae),xe=new V2,je=new K2(Xe),Pe=new mA(v,M,z,be,$,h,l),ge=new j2(v,$,Be),D=new lF(B,at,Be,be),Ie=new gA(B,Xe,at),$e=new CA(B,Xe,at),at.programs=Ce.programs,v.capabilities=Be,v.extensions=Xe,v.properties=Ae,v.renderLists=xe,v.shadowMap=ge,v.state=be,v.info=at}ce();let X=new rx(v,B);this.xr=X,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let C=Xe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Xe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(W,j,!1))},this.getSize=function(C){return C.set(W,j)},this.setSize=function(C,k,V=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=C,j=k,t.width=Math.floor(C*H),t.height=Math.floor(k*H),V===!0&&(t.style.width=C+"px",t.style.height=k+"px"),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(W*H,j*H).floor()},this.setDrawingBufferSize=function(C,k,V){W=C,j=k,H=V,t.width=Math.floor(C*V),t.height=Math.floor(k*V),this.setViewport(0,0,C,k)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(Se)},this.setViewport=function(C,k,V,G){C.isVector4?Se.set(C.x,C.y,C.z,C.w):Se.set(C,k,V,G),be.viewport(R.copy(Se).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(Fe)},this.setScissor=function(C,k,V,G){C.isVector4?Fe.set(C.x,C.y,C.z,C.w):Fe.set(C,k,V,G),be.scissor(P.copy(Fe).multiplyScalar(H).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(C){be.setScissorTest(Ke=C)},this.setOpaqueSort=function(C){re=C},this.setTransparentSort=function(C){se=C},this.getClearColor=function(C){return C.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(C=!0,k=!0,V=!0){let G=0;if(C){let L=!1;if(T!==null){let ae=T.texture.format;L=ae===bx||ae===wx||ae===Mx}if(L){let ae=T.texture.type,de=ae===br||ae===ei||ae===Ol||ae===ms||ae===Sx||ae===_x,_e=Pe.getClearColor(),Me=Pe.getClearAlpha(),Le=_e.r,Ue=_e.g,we=_e.b;de?(x[0]=Le,x[1]=Ue,x[2]=we,x[3]=Me,B.clearBufferuiv(B.COLOR,0,x)):(m[0]=Le,m[1]=Ue,m[2]=we,m[3]=Me,B.clearBufferiv(B.COLOR,0,m))}else G|=B.COLOR_BUFFER_BIT}k&&(G|=B.DEPTH_BUFFER_BIT),V&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),xe.dispose(),je.dispose(),Ae.dispose(),M.dispose(),z.dispose(),$.dispose(),dt.dispose(),D.dispose(),Ce.dispose(),X.dispose(),X.removeEventListener("sessionstart",Kg),X.removeEventListener("sessionend",Zg),Ca.stop()};function J(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let C=at.autoReset,k=ge.enabled,V=ge.autoUpdate,G=ge.needsUpdate,L=ge.type;ce(),at.autoReset=C,ge.enabled=k,ge.autoUpdate=V,ge.needsUpdate=G,ge.type=L}function ue(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Oe(C){let k=C.target;k.removeEventListener("dispose",Oe),Tt(k)}function Tt(C){co(C),Ae.remove(C)}function co(C){let k=Ae.get(C).programs;k!==void 0&&(k.forEach(function(V){Ce.releaseProgram(V)}),C.isShaderMaterial&&Ce.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,V,G,L,ae){k===null&&(k=gt);let de=L.isMesh&&L.matrixWorld.determinant()<0,_e=U_(C,k,V,G,L);be.setMaterial(G,de);let Me=V.index,Le=1;if(G.wireframe===!0){if(Me=ee.getWireframeAttribute(V),Me===void 0)return;Le=2}let Ue=V.drawRange,we=V.attributes.position,et=Ue.start*Le,pt=(Ue.start+Ue.count)*Le;ae!==null&&(et=Math.max(et,ae.start*Le),pt=Math.min(pt,(ae.start+ae.count)*Le)),Me!==null?(et=Math.max(et,0),pt=Math.min(pt,Me.count)):we!=null&&(et=Math.max(et,0),pt=Math.min(pt,we.count));let It=pt-et;if(It<0||It===1/0)return;dt.setup(L,G,_e,V,Me);let Do,nt=Ie;if(Me!==null&&(Do=Q.get(Me),nt=$e,nt.setIndex(Do)),L.isMesh)G.wireframe===!0?(be.setLineWidth(G.wireframeLinewidth*wt()),nt.setMode(B.LINES)):nt.setMode(B.TRIANGLES);else if(L.isLine){let Ee=G.linewidth;Ee===void 0&&(Ee=1),be.setLineWidth(Ee*wt()),L.isLineSegments?nt.setMode(B.LINES):L.isLineLoop?nt.setMode(B.LINE_LOOP):nt.setMode(B.LINE_STRIP)}else L.isPoints?nt.setMode(B.POINTS):L.isSprite&&nt.setMode(B.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)nt.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))nt.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let Ee=L._multiDrawStarts,or=L._multiDrawCounts,rt=L._multiDrawCount,mn=Me?Q.get(Me).bytesPerElement:1,mi=Ae.get(G).currentProgram.getUniforms();for(let Wo=0;Wo<rt;Wo++)mi.setValue(B,"_gl_DrawID",Wo),nt.render(Ee[Wo]/mn,or[Wo])}else if(L.isInstancedMesh)nt.renderInstances(et,It,L.count);else if(V.isInstancedBufferGeometry){let Ee=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,or=Math.min(V.instanceCount,Ee);nt.renderInstances(et,It,or)}else nt.render(et,It)};function it(C,k,V){C.transparent===!0&&C.side===no&&C.forceSinglePass===!1?(C.side=Uo,C.needsUpdate=!0,dc(C,k,V),C.side=ha,C.needsUpdate=!0,dc(C,k,V),C.side=no):dc(C,k,V)}this.compile=function(C,k,V=null){V===null&&(V=C),u=je.get(V),u.init(k),y.push(u),V.traverseVisible(function(L){L.isLight&&L.layers.test(k.layers)&&(u.pushLight(L),L.castShadow&&u.pushShadow(L))}),C!==V&&C.traverseVisible(function(L){L.isLight&&L.layers.test(k.layers)&&(u.pushLight(L),L.castShadow&&u.pushShadow(L))}),u.setupLights();let G=new Set;return C.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let ae=L.material;if(ae)if(Array.isArray(ae))for(let de=0;de<ae.length;de++){let _e=ae[de];it(_e,V,L),G.add(_e)}else it(ae,V,L),G.add(ae)}),y.pop(),u=null,G},this.compileAsync=function(C,k,V=null){let G=this.compile(C,k,V);return new Promise(L=>{function ae(){if(G.forEach(function(de){Ae.get(de).currentProgram.isReady()&&G.delete(de)}),G.size===0){L(C);return}setTimeout(ae,10)}Xe.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let hn=null;function tr(C){hn&&hn(C)}function Kg(){Ca.stop()}function Zg(){Ca.start()}let Ca=new a1;Ca.setAnimationLoop(tr),typeof self<"u"&&Ca.setContext(self),this.setAnimationLoop=function(C){hn=C,X.setAnimationLoop(C),C===null?Ca.stop():Ca.start()},X.addEventListener("sessionstart",Kg),X.addEventListener("sessionend",Zg),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(k),k=X.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,k,T),u=je.get(C,y.length),u.init(k),y.push(u),Re.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),K.setFromProjectionMatrix(Re),ye=this.localClippingEnabled,oe=ne.init(this.clippingPlanes,ye),I=xe.get(C,g.length),I.init(),g.push(I),X.enabled===!0&&X.isPresenting===!0){let ae=v.xr.getDepthSensingMesh();ae!==null&&cd(ae,k,-1/0,v.sortObjects)}cd(C,k,0,v.sortObjects),I.finish(),v.sortObjects===!0&&I.sort(re,se),Ze=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Ze&&Pe.addToRenderList(I,C),this.info.render.frame++,oe===!0&&ne.beginShadows();let V=u.state.shadowsArray;ge.render(V,C,k),oe===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=I.opaque,L=I.transmissive;if(u.setupLights(),k.isArrayCamera){let ae=k.cameras;if(L.length>0)for(let de=0,_e=ae.length;de<_e;de++){let Me=ae[de];jg(G,L,C,Me)}Ze&&Pe.render(C);for(let de=0,_e=ae.length;de<_e;de++){let Me=ae[de];$g(I,C,Me,Me.viewport)}}else L.length>0&&jg(G,L,C,k),Ze&&Pe.render(C),$g(I,C,k);T!==null&&(F.updateMultisampleRenderTarget(T),F.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(v,C,k),dt.resetDefaultState(),w=-1,_=null,y.pop(),y.length>0?(u=y[y.length-1],oe===!0&&ne.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,g.pop(),g.length>0?I=g[g.length-1]:I=null};function cd(C,k,V,G){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)V=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)u.pushLight(C),C.castShadow&&u.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){G&&We.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Re);let de=$.update(C),_e=C.material;_e.visible&&I.push(C,de,_e,V,We.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){let de=$.update(C),_e=C.material;if(G&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),We.copy(C.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),We.copy(de.boundingSphere.center)),We.applyMatrix4(C.matrixWorld).applyMatrix4(Re)),Array.isArray(_e)){let Me=de.groups;for(let Le=0,Ue=Me.length;Le<Ue;Le++){let we=Me[Le],et=_e[we.materialIndex];et&&et.visible&&I.push(C,de,et,V,We.z,we)}}else _e.visible&&I.push(C,de,_e,V,We.z,null)}}let ae=C.children;for(let de=0,_e=ae.length;de<_e;de++)cd(ae[de],k,V,G)}function $g(C,k,V,G){let L=C.opaque,ae=C.transmissive,de=C.transparent;u.setupLightsView(V),oe===!0&&ne.setGlobalState(v.clippingPlanes,V),G&&be.viewport(R.copy(G)),L.length>0&&uc(L,k,V),ae.length>0&&uc(ae,k,V),de.length>0&&uc(de,k,V),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function jg(C,k,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[G.id]===void 0&&(u.state.transmissionRenderTarget[G.id]=new Cr(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?Wl:br,minFilter:Ja,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let ae=u.state.transmissionRenderTarget[G.id],de=G.viewport||R;ae.setSize(de.z,de.w);let _e=v.getRenderTarget();v.setRenderTarget(ae),v.getClearColor(O),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),Ze&&Pe.render(V);let Me=v.toneMapping;v.toneMapping=pa;let Le=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),u.setupLightsView(G),oe===!0&&ne.setGlobalState(v.clippingPlanes,G),uc(C,V,G),F.updateMultisampleRenderTarget(ae),F.updateRenderTargetMipmap(ae),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let we=0,et=k.length;we<et;we++){let pt=k[we],It=pt.object,Do=pt.geometry,nt=pt.material,Ee=pt.group;if(nt.side===no&&It.layers.test(G.layers)){let or=nt.side;nt.side=Uo,nt.needsUpdate=!0,Qg(It,V,G,Do,nt,Ee),nt.side=or,nt.needsUpdate=!0,Ue=!0}}Ue===!0&&(F.updateMultisampleRenderTarget(ae),F.updateRenderTargetMipmap(ae))}v.setRenderTarget(_e),v.setClearColor(O,Z),Le!==void 0&&(G.viewport=Le),v.toneMapping=Me}function uc(C,k,V){let G=k.isScene===!0?k.overrideMaterial:null;for(let L=0,ae=C.length;L<ae;L++){let de=C[L],_e=de.object,Me=de.geometry,Le=G===null?de.material:G,Ue=de.group;_e.layers.test(V.layers)&&Qg(_e,k,V,Me,Le,Ue)}}function Qg(C,k,V,G,L,ae){C.onBeforeRender(v,k,V,G,L,ae),C.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),L.onBeforeRender(v,k,V,G,C,ae),L.transparent===!0&&L.side===no&&L.forceSinglePass===!1?(L.side=Uo,L.needsUpdate=!0,v.renderBufferDirect(V,k,G,L,C,ae),L.side=ha,L.needsUpdate=!0,v.renderBufferDirect(V,k,G,L,C,ae),L.side=no):v.renderBufferDirect(V,k,G,L,C,ae),C.onAfterRender(v,k,V,G,L,ae)}function dc(C,k,V){k.isScene!==!0&&(k=gt);let G=Ae.get(C),L=u.state.lights,ae=u.state.shadowsArray,de=L.state.version,_e=Ce.getParameters(C,L.state,ae,k,V),Me=Ce.getProgramCacheKey(_e),Le=G.programs;G.environment=C.isMeshStandardMaterial?k.environment:null,G.fog=k.fog,G.envMap=(C.isMeshStandardMaterial?z:M).get(C.envMap||G.environment),G.envMapRotation=G.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,Le===void 0&&(C.addEventListener("dispose",Oe),Le=new Map,G.programs=Le);let Ue=Le.get(Me);if(Ue!==void 0){if(G.currentProgram===Ue&&G.lightsStateVersion===de)return eI(C,_e),Ue}else _e.uniforms=Ce.getUniforms(C),C.onBeforeCompile(_e,v),Ue=Ce.acquireProgram(_e,Me),Le.set(Me,Ue),G.uniforms=_e.uniforms;let we=G.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(we.clippingPlanes=ne.uniform),eI(C,_e),G.needsLights=H_(C),G.lightsStateVersion=de,G.needsLights&&(we.ambientLightColor.value=L.state.ambient,we.lightProbe.value=L.state.probe,we.directionalLights.value=L.state.directional,we.directionalLightShadows.value=L.state.directionalShadow,we.spotLights.value=L.state.spot,we.spotLightShadows.value=L.state.spotShadow,we.rectAreaLights.value=L.state.rectArea,we.ltc_1.value=L.state.rectAreaLTC1,we.ltc_2.value=L.state.rectAreaLTC2,we.pointLights.value=L.state.point,we.pointLightShadows.value=L.state.pointShadow,we.hemisphereLights.value=L.state.hemi,we.directionalShadowMap.value=L.state.directionalShadowMap,we.directionalShadowMatrix.value=L.state.directionalShadowMatrix,we.spotShadowMap.value=L.state.spotShadowMap,we.spotLightMatrix.value=L.state.spotLightMatrix,we.spotLightMap.value=L.state.spotLightMap,we.pointShadowMap.value=L.state.pointShadowMap,we.pointShadowMatrix.value=L.state.pointShadowMatrix),G.currentProgram=Ue,G.uniformsList=null,Ue}function Jg(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=fs.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function eI(C,k){let V=Ae.get(C);V.outputColorSpace=k.outputColorSpace,V.batching=k.batching,V.batchingColor=k.batchingColor,V.instancing=k.instancing,V.instancingColor=k.instancingColor,V.instancingMorph=k.instancingMorph,V.skinning=k.skinning,V.morphTargets=k.morphTargets,V.morphNormals=k.morphNormals,V.morphColors=k.morphColors,V.morphTargetsCount=k.morphTargetsCount,V.numClippingPlanes=k.numClippingPlanes,V.numIntersection=k.numClipIntersection,V.vertexAlphas=k.vertexAlphas,V.vertexTangents=k.vertexTangents,V.toneMapping=k.toneMapping}function U_(C,k,V,G,L){k.isScene!==!0&&(k=gt),F.resetTextureUnits();let ae=k.fog,de=G.isMeshStandardMaterial?k.environment:null,_e=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:vs,Me=(G.isMeshStandardMaterial?z:M).get(G.envMap||de),Le=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ue=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),we=!!V.morphAttributes.position,et=!!V.morphAttributes.normal,pt=!!V.morphAttributes.color,It=pa;G.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(It=v.toneMapping);let Do=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,nt=Do!==void 0?Do.length:0,Ee=Ae.get(G),or=u.state.lights;if(oe===!0&&(ye===!0||C!==_)){let nn=C===_&&G.id===w;ne.setState(G,C,nn)}let rt=!1;G.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==or.state.version||Ee.outputColorSpace!==_e||L.isBatchedMesh&&Ee.batching===!1||!L.isBatchedMesh&&Ee.batching===!0||L.isBatchedMesh&&Ee.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&Ee.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&Ee.instancing===!1||!L.isInstancedMesh&&Ee.instancing===!0||L.isSkinnedMesh&&Ee.skinning===!1||!L.isSkinnedMesh&&Ee.skinning===!0||L.isInstancedMesh&&Ee.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Ee.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Ee.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Ee.instancingMorph===!1&&L.morphTexture!==null||Ee.envMap!==Me||G.fog===!0&&Ee.fog!==ae||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==ne.numPlanes||Ee.numIntersection!==ne.numIntersection)||Ee.vertexAlphas!==Le||Ee.vertexTangents!==Ue||Ee.morphTargets!==we||Ee.morphNormals!==et||Ee.morphColors!==pt||Ee.toneMapping!==It||Ee.morphTargetsCount!==nt)&&(rt=!0):(rt=!0,Ee.__version=G.version);let mn=Ee.currentProgram;rt===!0&&(mn=dc(G,k,L));let mi=!1,Wo=!1,ks=!1,yt=mn.getUniforms(),Bn=Ee.uniforms;if(be.useProgram(mn.program)&&(mi=!0,Wo=!0,ks=!0),G.id!==w&&(w=G.id,Wo=!0),mi||_!==C){be.buffers.depth.getReversed()?(le.copy(C.projectionMatrix),mC(le),xC(le),yt.setValue(B,"projectionMatrix",le)):yt.setValue(B,"projectionMatrix",C.projectionMatrix),yt.setValue(B,"viewMatrix",C.matrixWorldInverse);let Br=yt.map.cameraPosition;Br!==void 0&&Br.setValue(B,ke.setFromMatrixPosition(C.matrixWorld)),Be.logarithmicDepthBuffer&&yt.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&yt.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,Wo=!0,ks=!0)}if(L.isSkinnedMesh){yt.setOptional(B,L,"bindMatrix"),yt.setOptional(B,L,"bindMatrixInverse");let nn=L.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),yt.setValue(B,"boneTexture",nn.boneTexture,F))}L.isBatchedMesh&&(yt.setOptional(B,L,"batchingTexture"),yt.setValue(B,"batchingTexture",L._matricesTexture,F),yt.setOptional(B,L,"batchingIdTexture"),yt.setValue(B,"batchingIdTexture",L._indirectTexture,F),yt.setOptional(B,L,"batchingColorTexture"),L._colorsTexture!==null&&yt.setValue(B,"batchingColorTexture",L._colorsTexture,F));let Ls=V.morphAttributes;if((Ls.position!==void 0||Ls.normal!==void 0||Ls.color!==void 0)&&De.update(L,V,mn),(Wo||Ee.receiveShadow!==L.receiveShadow)&&(Ee.receiveShadow=L.receiveShadow,yt.setValue(B,"receiveShadow",L.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Bn.envMap.value=Me,Bn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&k.environment!==null&&(Bn.envMapIntensity.value=k.environmentIntensity),Wo&&(yt.setValue(B,"toneMappingExposure",v.toneMappingExposure),Ee.needsLights&&z_(Bn,ks),ae&&G.fog===!0&&fe.refreshFogUniforms(Bn,ae),fe.refreshMaterialUniforms(Bn,G,H,j,u.state.transmissionRenderTarget[C.id]),fs.upload(B,Jg(Ee),Bn,F)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(fs.upload(B,Jg(Ee),Bn,F),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&yt.setValue(B,"center",L.center),yt.setValue(B,"modelViewMatrix",L.modelViewMatrix),yt.setValue(B,"normalMatrix",L.normalMatrix),yt.setValue(B,"modelMatrix",L.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let nn=G.uniformsGroups;for(let Br=0,Nr=nn.length;Br<Nr;Br++){let tI=nn[Br];D.update(tI,mn),D.bind(tI,mn)}}return mn}function z_(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function H_(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,k,V){Ae.get(C.texture).__webglTexture=k,Ae.get(C.depthTexture).__webglTexture=V;let G=Ae.get(C);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,k){let V=Ae.get(C);V.__webglFramebuffer=k,V.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,V=0){T=C,b=k,E=V;let G=!0,L=null,ae=!1,de=!1;if(C){let Me=Ae.get(C);if(Me.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(B.FRAMEBUFFER,null),G=!1;else if(Me.__webglFramebuffer===void 0)F.setupRenderTarget(C);else if(Me.__hasExternalTextures)F.rebindTextures(C,Ae.get(C.texture).__webglTexture,Ae.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let we=C.depthTexture;if(Me.__boundDepthTexture!==we){if(we!==null&&Ae.has(we)&&(C.width!==we.image.width||C.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(C)}}let Le=C.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(de=!0);let Ue=Ae.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ue[k])?L=Ue[k][V]:L=Ue[k],ae=!0):C.samples>0&&F.useMultisampledRTT(C)===!1?L=Ae.get(C).__webglMultisampledFramebuffer:Array.isArray(Ue)?L=Ue[V]:L=Ue,R.copy(C.viewport),P.copy(C.scissor),N=C.scissorTest}else R.copy(Se).multiplyScalar(H).floor(),P.copy(Fe).multiplyScalar(H).floor(),N=Ke;if(be.bindFramebuffer(B.FRAMEBUFFER,L)&&G&&be.drawBuffers(C,L),be.viewport(R),be.scissor(P),be.setScissorTest(N),ae){let Me=Ae.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Me.__webglTexture,V)}else if(de){let Me=Ae.get(C.texture),Le=k||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Me.__webglTexture,V||0,Le)}w=-1},this.readRenderTargetPixels=function(C,k,V,G,L,ae,de){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&de!==void 0&&(_e=_e[de]),_e){be.bindFramebuffer(B.FRAMEBUFFER,_e);try{let Me=C.texture,Le=Me.format,Ue=Me.type;if(!Be.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-G&&V>=0&&V<=C.height-L&&B.readPixels(k,V,G,L,Ve.convert(Le),Ve.convert(Ue),ae)}finally{let Me=T!==null?Ae.get(T).__webglFramebuffer:null;be.bindFramebuffer(B.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(C,k,V,G,L,ae,de){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&de!==void 0&&(_e=_e[de]),_e){let Me=C.texture,Le=Me.format,Ue=Me.type;if(!Be.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=C.width-G&&V>=0&&V<=C.height-L){be.bindFramebuffer(B.FRAMEBUFFER,_e);let we=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,we),B.bufferData(B.PIXEL_PACK_BUFFER,ae.byteLength,B.STREAM_READ),B.readPixels(k,V,G,L,Ve.convert(Le),Ve.convert(Ue),0);let et=T!==null?Ae.get(T).__webglFramebuffer:null;be.bindFramebuffer(B.FRAMEBUFFER,et);let pt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await hC(B,pt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,we),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ae),B.deleteBuffer(we),B.deleteSync(pt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,k=null,V=0){C.isTexture!==!0&&(Pl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,C=arguments[1]);let G=Math.pow(2,-V),L=Math.floor(C.image.width*G),ae=Math.floor(C.image.height*G),de=k!==null?k.x:0,_e=k!==null?k.y:0;F.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,V,0,0,de,_e,L,ae),be.unbindTexture()},this.copyTextureToTexture=function(C,k,V=null,G=null,L=0){C.isTexture!==!0&&(Pl("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1],k=arguments[2],L=arguments[3]||0,V=null);let ae,de,_e,Me,Le,Ue,we,et,pt,It=C.isCompressedTexture?C.mipmaps[L]:C.image;V!==null?(ae=V.max.x-V.min.x,de=V.max.y-V.min.y,_e=V.isBox3?V.max.z-V.min.z:1,Me=V.min.x,Le=V.min.y,Ue=V.isBox3?V.min.z:0):(ae=It.width,de=It.height,_e=It.depth||1,Me=0,Le=0,Ue=0),G!==null?(we=G.x,et=G.y,pt=G.z):(we=0,et=0,pt=0);let Do=Ve.convert(k.format),nt=Ve.convert(k.type),Ee;k.isData3DTexture?(F.setTexture3D(k,0),Ee=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(F.setTexture2DArray(k,0),Ee=B.TEXTURE_2D_ARRAY):(F.setTexture2D(k,0),Ee=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let or=B.getParameter(B.UNPACK_ROW_LENGTH),rt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),mn=B.getParameter(B.UNPACK_SKIP_PIXELS),mi=B.getParameter(B.UNPACK_SKIP_ROWS),Wo=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,It.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Me),B.pixelStorei(B.UNPACK_SKIP_ROWS,Le),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ue);let ks=C.isDataArrayTexture||C.isData3DTexture,yt=k.isDataArrayTexture||k.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Bn=Ae.get(C),Ls=Ae.get(k),nn=Ae.get(Bn.__renderTarget),Br=Ae.get(Ls.__renderTarget);be.bindFramebuffer(B.READ_FRAMEBUFFER,nn.__webglFramebuffer),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,Br.__webglFramebuffer);for(let Nr=0;Nr<_e;Nr++)ks&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ae.get(C).__webglTexture,L,Ue+Nr),C.isDepthTexture?(yt&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ae.get(k).__webglTexture,L,pt+Nr),B.blitFramebuffer(Me,Le,ae,de,we,et,ae,de,B.DEPTH_BUFFER_BIT,B.NEAREST)):yt?B.copyTexSubImage3D(Ee,L,we,et,pt+Nr,Me,Le,ae,de):B.copyTexSubImage2D(Ee,L,we,et,pt+Nr,Me,Le,ae,de);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else yt?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(Ee,L,we,et,pt,ae,de,_e,Do,nt,It.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Ee,L,we,et,pt,ae,de,_e,Do,It.data):B.texSubImage3D(Ee,L,we,et,pt,ae,de,_e,Do,nt,It):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,L,we,et,ae,de,Do,nt,It.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,L,we,et,It.width,It.height,Do,It.data):B.texSubImage2D(B.TEXTURE_2D,L,we,et,ae,de,Do,nt,It);B.pixelStorei(B.UNPACK_ROW_LENGTH,or),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,rt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,mn),B.pixelStorei(B.UNPACK_SKIP_ROWS,mi),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Wo),L===0&&k.generateMipmaps&&B.generateMipmap(Ee),be.unbindTexture()},this.copyTextureToTexture3D=function(C,k,V=null,G=null,L=0){return C.isTexture!==!0&&(Pl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,C=arguments[2],k=arguments[3],L=arguments[4]||0),Pl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,k,V,G,L)},this.initRenderTarget=function(C){Ae.get(C).__webglFramebuffer===void 0&&F.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?F.setTextureCube(C,0):C.isData3DTexture?F.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?F.setTexture2DArray(C,0):F.setTexture2D(C,0),be.unbindTexture()},this.resetState=function(){b=0,E=0,T=null,be.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _r}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var wu=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ho,this.environmentIntensity=1,this.environmentRotation=new Ho,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ax=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hm,this.updateRanges=[],this.version=0,this.uuid=Mr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Co=new A,Jo=class o{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix4(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyNormalMatrix(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.transformDirection(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=En(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=En(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=En(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=En(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array),a=lt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new Ao(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new o(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Vl=class extends Fo{constructor(e,t,n,r,a,i,s,l,c){super(e,t,n,r,a,i,s,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bu=class o extends Vo{constructor(e=1,t=1,n=1,r=32,a=1,i=!1,s=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:i,thetaStart:s,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let f=[],d=[],p=[],h=[],x=0,m=[],I=n/2,u=0;g(),i===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new Rt(d,3)),this.setAttribute("normal",new Rt(p,3)),this.setAttribute("uv",new Rt(h,2));function g(){let v=new A,S=new A,b=0,E=(t-e)/n;for(let T=0;T<=a;T++){let w=[],_=T/a,R=_*(t-e)+e;for(let P=0;P<=r;P++){let N=P/r,O=N*l+s,Z=Math.sin(O),W=Math.cos(O);S.x=R*Z,S.y=-_*n+I,S.z=R*W,d.push(S.x,S.y,S.z),v.set(Z,E,W).normalize(),p.push(v.x,v.y,v.z),h.push(N,1-_),w.push(x++)}m.push(w)}for(let T=0;T<r;T++)for(let w=0;w<a;w++){let _=m[w][T],R=m[w+1][T],P=m[w+1][T+1],N=m[w][T+1];(e>0||w!==0)&&(f.push(_,R,N),b+=3),(t>0||w!==a-1)&&(f.push(R,P,N),b+=3)}c.addGroup(u,b,0),u+=b}function y(v){let S=x,b=new tt,E=new A,T=0,w=v===!0?e:t,_=v===!0?1:-1;for(let P=1;P<=r;P++)d.push(0,I*_,0),p.push(0,_,0),h.push(.5,.5),x++;let R=x;for(let P=0;P<=r;P++){let O=P/r*l+s,Z=Math.cos(O),W=Math.sin(O);E.x=w*W,E.y=I*_,E.z=w*Z,d.push(E.x,E.y,E.z),p.push(0,_,0),b.x=Z*.5+.5,b.y=W*.5*_+.5,h.push(b.x,b.y),x++}for(let P=0;P<r;P++){let N=S+P,O=R+P;v===!0?f.push(O,O+1,N):f.push(O+1,O,N),T+=3}c.addGroup(u,T,v===!0?1:2),u+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Gl=class o extends Vo{constructor(e=1,t=32,n=16,r=0,a=Math.PI*2,i=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:i,thetaLength:s},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(i+s,Math.PI),c=0,f=[],d=new A,p=new A,h=[],x=[],m=[],I=[];for(let u=0;u<=n;u++){let g=[],y=u/n,v=0;u===0&&i===0?v=.5/t:u===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let b=S/t;d.x=-e*Math.cos(r+b*a)*Math.sin(i+y*s),d.y=e*Math.cos(i+y*s),d.z=e*Math.sin(r+b*a)*Math.sin(i+y*s),x.push(d.x,d.y,d.z),p.copy(d).normalize(),m.push(p.x,p.y,p.z),I.push(b+v,1-y),g.push(c++)}f.push(g)}for(let u=0;u<n;u++)for(let g=0;g<t;g++){let y=f[u][g+1],v=f[u][g],S=f[u+1][g],b=f[u+1][g+1];(u!==0||i>0)&&h.push(y,v,b),(u!==n-1||l<Math.PI)&&h.push(v,S,b)}this.setIndex(h),this.setAttribute("position",new Rt(x,3)),this.setAttribute("normal",new Rt(m,3)),this.setAttribute("uv",new Rt(I,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cu=class extends Vo{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new A,a=new A;if(e.index!==null){let i=e.attributes.position,s=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:s.count,materialIndex:0}]);for(let c=0,f=l.length;c<f;++c){let d=l[c],p=d.start,h=d.count;for(let x=p,m=p+h;x<m;x+=3)for(let I=0;I<3;I++){let u=s.getX(x+I),g=s.getX(x+(I+1)%3);r.fromBufferAttribute(i,u),a.fromBufferAttribute(i,g),NS(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let i=e.attributes.position;for(let s=0,l=i.count/3;s<l;s++)for(let c=0;c<3;c++){let f=3*s+c,d=3*s+(c+1)%3;r.fromBufferAttribute(i,f),a.fromBufferAttribute(i,d),NS(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Rt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function NS(o,e,t){let n=`${o.x},${o.y},${o.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${o.x},${o.y},${o.z}`;return t.has(n)===!0||t.has(r)===!0?!1:(t.add(n),t.add(r),!0)}function nu(o,e,t){return!o||!t&&o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function cF(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}var ys=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];e:{t:{let i;o:{n:if(!(e<r)){for(let s=n+2;;){if(r===void 0){if(e<a)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===s)break;if(a=r,r=t[++n],e<r)break t}i=t.length;break o}if(!(e>=a)){let s=t[1];e<s&&(n=2,a=s);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=a,a=t[--n-1],e>=a)break t}i=n,n=0;break o}break e}for(;n<i;){let s=n+i>>>1;e<t[s]?i=s:n=s+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let i=0;i!==r;++i)t[i]=n[a+i];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ix=class extends ys{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hv,endingEnd:Hv}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,i=e+1,s=r[a],l=r[i];if(s===void 0)switch(this.getSettings_().endingStart){case Vv:a=e,s=2*t-n;break;case Gv:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vv:i=e,l=2*n-t;break;case Gv:i=1,l=n+r[1]-r[0];break;default:i=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-s),this._weightNext=c/(l-n),this._offsetPrev=a*f,this._offsetNext=i*f}interpolate_(e,t,n,r){let a=this.resultBuffer,i=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,f=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,h=this._weightNext,x=(n-t)/(r-t),m=x*x,I=m*x,u=-p*I+2*p*m-p*x,g=(1+p)*I+(-1.5-2*p)*m+(-.5+p)*x+1,y=(-1-h)*I+(1.5+h)*m+.5*x,v=h*I-h*m;for(let S=0;S!==s;++S)a[S]=u*i[f+S]+g*i[c+S]+y*i[l+S]+v*i[d+S];return a}},sx=class extends ys{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,i=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,f=(n-t)/(r-t),d=1-f;for(let p=0;p!==s;++p)a[p]=i[c+p]*d+i[l+p]*f;return a}},lx=class extends ys{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Dn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nu(t,this.TimeBufferType),this.values=nu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nu(e.times,Array),values:nu(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ix(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fu:t=this.InterpolantFactoryMethodDiscrete;break;case zm:t=this.InterpolantFactoryMethodLinear;break;case Fh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fu;case this.InterpolantFactoryMethodLinear:return zm;case this.InterpolantFactoryMethodSmooth:return Fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,a=0,i=r-1;for(;a!==r&&n[a]<e;)++a;for(;i!==-1&&n[i]>t;)--i;if(++i,a!==0||i!==r){a>=i&&(i=Math.max(i,1),a=i-1);let s=this.getValueSize();this.times=n.slice(a,i),this.values=this.values.slice(a*s,i*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let i=null;for(let s=0;s!==a;s++){let l=n[s];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,l),e=!1;break}if(i!==null&&i>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,l,i),e=!1;break}i=l}if(r!==void 0&&cF(r))for(let s=0,l=r.length;s!==l;++s){let c=r[s];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Fh,a=e.length-1,i=1;for(let s=1;s<a;++s){let l=!1,c=e[s],f=e[s+1];if(c!==f&&(s!==1||c!==e[0]))if(r)l=!0;else{let d=s*n,p=d-n,h=d+n;for(let x=0;x!==n;++x){let m=t[d+x];if(m!==t[p+x]||m!==t[h+x]){l=!0;break}}}if(l){if(s!==i){e[i]=e[s];let d=s*n,p=i*n;for(let h=0;h!==n;++h)t[p+h]=t[d+h]}++i}}if(a>0){e[i]=e[a];for(let s=a*n,l=i*n,c=0;c!==n;++c)t[l+c]=t[s+c];++i}return i!==e.length?(this.times=e.slice(0,i),this.values=t.slice(0,i*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=zm;var ti=class extends Dn{constructor(e,t,n){super(e,t,n)}};ti.prototype.ValueTypeName="bool";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=fu;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var cx=class extends Dn{};cx.prototype.ValueTypeName="color";var fx=class extends Dn{};fx.prototype.ValueTypeName="number";var ux=class extends ys{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,i=this.sampleValues,s=this.valueSize,l=(n-t)/(r-t),c=e*s;for(let f=c+s;c!==f;c+=4)Pt.slerpFlat(a,0,i,c-s,i,c,l);return a}},Eu=class extends Dn{InterpolantFactoryMethodLinear(e){return new ux(this.times,this.values,this.getValueSize(),e)}};Eu.prototype.ValueTypeName="quaternion";Eu.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends Dn{constructor(e,t,n){super(e,t,n)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=fu;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var dx=class extends Dn{};dx.prototype.ValueTypeName="vector";var px=class{constructor(e,t,n){let r=this,a=!1,i=0,s=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){s++,a===!1&&r.onStart!==void 0&&r.onStart(f,i,s),a=!0},this.itemEnd=function(f){i++,r.onProgress!==void 0&&r.onProgress(f,i,s),i===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,p=c.length;d<p;d+=2){let h=c[d],x=c[d+1];if(h.global&&(h.lastIndex=0),h.test(f))return x}return null}}},fF=new px,hx=class{constructor(e){this.manager=e!==void 0?e:fF,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};hx.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tu=class extends Vo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Tx="\\[\\]\\.:\\/",uF=new RegExp("["+Tx+"]","g"),Ax="[^"+Tx+"]",dF="[^"+Tx.replace("\\.","")+"]",pF=/((?:WC+[\/:])*)/.source.replace("WC",Ax),hF=/(WCOD+)?/.source.replace("WCOD",dF),mF=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ax),xF=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ax),gF=new RegExp("^"+pF+hF+mF+xF+"$"),IF=["material","materials","bones","map"],mx=class{constructor(e,t,n){let r=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class o{constructor(e,t,n){this.path=t,this.parsedPath=n||o.parseTrackName(t),this.node=o.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new o.Composite(e,t,n):new o(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(uF,"")}static parseTrackName(e){let t=gF.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);IF.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let i=0;i<a.length;i++){let s=a[i];if(s.name===t||s.uuid===t)return s;let l=n(s.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=o.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let i=e[r];if(i===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let s=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?s=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=i,this.propertyIndex=a}else i.fromArray!==void 0&&i.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=i):Array.isArray(i)?(l=this.BindingType.EntireArray,this.resolvedProperty=i):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=mx;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var NP=new Float32Array(1);var Tr=class extends ax{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var OS=new ft,Au=class{constructor(e,t,n=0,r=1/0){this.ray=new mu(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new zl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return OS.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(OS),this}intersectObject(e,t=!0,n=[]){return xx(e,this,n,t),n.sort(US),n}intersectObjects(e,t=!0,n=[]){for(let r=0,a=e.length;r<a;r++)xx(e[r],this,n,t);return n.sort(US),n}};function US(o,e){return o.distance-e.distance}function xx(o,e,t,n){let r=!0;if(o.layers.test(e.layers)&&o.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let a=o.children;for(let i=0,s=a.length;i<s;i++)xx(a[i],e,t,!0)}}var zS=new A,ru=new A,Fu=class{constructor(e=new A,t=new A){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){zS.subVectors(e,this.start),ru.subVectors(this.end,this.start);let n=ru.dot(ru),a=ru.dot(zS)/n;return t&&(a=yo(a,0,1)),a}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gx}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gx);var ql="Cubidraw",Lu="cubidraw",f1=["#1e1e1e","#e03131","#2f9e44","#1971c2","#f08c00"],u1=["transparent","#ffc9c9","#b2f2bb","#a5d8ff","#ffec99"],d1=["#ffffff","#f8f9fa","#f5faff","#fffce8","#fdf8f6"],p1=["#1e1e1e","#343a40","#868e96","#ced4da","#ffffff","#e03131","#c2255c","#9c36b5","#6741d9","#3b5bdb","#1971c2","#0c8599","#099268","#2f9e44","#66a80f","#f08c00","#e8590c","#846358","#ffc9c9","#fcc2d7","#eebefa","#d0bfff","#bac8ff","#a5d8ff","#99e9f2","#96f2d7","#b2f2bb","#d8f5a2","#ffec99","#ffd8a8"],Fx={strokeColor:"#1e1e1e",backgroundColor:"transparent",fillStyle:"hachure",strokeWidth:2,strokeStyle:"solid",roughness:1,round:!1,opacity:100,fontFamily:1,fontSize:20,textAlign:"center",startArrowhead:null,endArrowhead:"arrow"},Bu={1:'"Shantell Sans", "Segoe Print", "Comic Sans MS", cursive',2:'Nunito, "Segoe UI", system-ui, sans-serif',3:'"JetBrains Mono", ui-monospace, Menlo, monospace'},_s=1.25,xa=20,Nu={host:"marwan-alhindi.github.io",endpoint:"https://marwanzzzzzzzzz.goatcounter.com/count",script:"https://gc.zgo.at/count.js"},Rx={box:"rectangle",diamond:"rhombus",ellipsoid:"ellipse"},h1={rectangle:"box",rhombus:"diamond",ellipse:"ellipsoid"},m1="#0c8599",Xl=["#e03131","#2f9e44","#1971c2"],x1={v:"selection",1:"selection",h:"hand",r:"box",2:"box",d:"diamond",3:"diamond",o:"ellipsoid",4:"ellipsoid",a:"arrow",5:"arrow",l:"line",6:"line",p:"freedraw",7:"freedraw",t:"text",8:"text",9:"image",e:"eraser",0:"eraser",c:"cylinder",n:"portal",k:"laser"};function ni(o,e){if(e==="light"||o==="transparent")return o;let t=Px(o);if(!t)return o;let n=t.map(l=>.93-.86*(l/255)),[r,a,i]=n;return"#"+[-.574*r+1.43*a+.144*i,.426*r+.43*a+.144*i,.426*r+1.43*a-.856*i].map(l=>Math.round(Math.min(1,Math.max(0,l))*255)).map(l=>l.toString(16).padStart(2,"0")).join("")}function Px(o){let e=o.trim().replace("#","");return e.length===3&&(e=e.split("").map(t=>t+t).join("")),/^[0-9a-fA-F]{6}$/.test(e)?[parseInt(e.slice(0,2),16),parseInt(e.slice(2,4),16),parseInt(e.slice(4,6),16)]:null}function Dx(o){let e=o|0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var kx=()=>Math.floor(Math.random()*2**31),g1="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function Wt(o=16){let e="";for(let t=0;t<o;t++)e+=g1[Math.floor(Math.random()*g1.length)];return e}var en=o=>o==="rectangle"||o==="rhombus"||o==="ellipse",ut=o=>o.type==="box"||o.type==="diamond"||o.type==="ellipsoid"||o.type==="cylinder"||en(o.type),xt=o=>o.type==="box"&&typeof o.sceneId=="string"&&!!o.sceneId,Dt=o=>o.type==="arrow"||o.type==="line",vF=o=>o.type==="freedraw";var pn=o=>Dt(o)||vF(o),vo=o=>o.type==="text"&&!!o.containerId;var Ms="root";function y1(o=[],e=Ms,t=Wt()){return{rootId:t,scenes:{[t]:{id:t,name:e,elements:o}}}}function Ar(o){return o.replace(/[./\\]+/g,"-").replace(/\s+/g," ").trim().slice(0,60)}var Ou=o=>o.elements.filter(xt),I1=new WeakMap;function ws(o){let e=I1.get(o);if(!e){e=new Map;for(let t of Object.values(o.scenes))for(let n of Ou(t))e.has(n.sceneId)||e.set(n.sceneId,t.id);I1.set(o,e)}return e}function bs(o,e){let t=o.scenes[e];if(!t)return[];let n=[];for(let r of Ou(t)){let a=o.scenes[r.sceneId];a&&!n.includes(a)&&n.push(a)}return n}function Yl(o,e){let t=ws(o),n=[e],r=e;for(let a=0;a<200;a++){let i=t.get(r);if(!i||n.includes(i))break;n.unshift(i),r=i}return n}function Lx(o,e){let n=Yl(o,e).map(r=>o.scenes[r]?.name??"?");return n.length>1?n.slice(1).join("."):n[0]}function Uu(o){let e=[],t=new Set,n=(r,a,i)=>{let s=o.scenes[r];if(!s||t.has(r))return;t.add(r);let l=a===0?s.name:i?`${i}.${s.name}`:s.name;e.push({id:r,name:s.name,path:l,depth:a});for(let c of bs(o,r))n(c.id,a+1,a===0?"":l)};return n(o.rootId,0,""),e}function v1(o,e){let t=e.trim().toLowerCase();if(!t)return null;for(let n of Uu(o))if(n.path.toLowerCase()===t)return n.id;return null}function zu(o,e,t,n){let r=Ar(t)||"untitled";if(!e)return r;let a=new Set(bs(o,e).filter(i=>i.id!==n).map(i=>i.name.toLowerCase()));if(!a.has(r.toLowerCase()))return r;for(let i=2;i<1e3;i++)if(!a.has(`${r}-${i}`.toLowerCase()))return`${r}-${i}`;return`${r}-${Wt(4)}`}function Bx(o,e){let t=[],n=new Set,r=a=>{let i=o.scenes[a];if(!(!i||n.has(a))){n.add(a),t.push(i);for(let s of Ou(i))r(s.sceneId)}};for(let a of e)xt(a)&&r(a.sceneId);return t}function S1(o,e,t){let n=o[e],r=Wt();if(!n||t.has(e))return{nodes:[{id:r,name:n?.name??"untitled",elements:[]}],id:r};t.add(e);let a=[],i=n.elements.map(s=>{if(!xt(s))return s;let l=S1(o,s.sceneId,t);return a.push(...l.nodes),{...s,sceneId:l.id}});return t.delete(e),a.push({id:r,name:n.name,elements:i}),{nodes:a,id:r}}function Kl(o){let e={...o.scenes},t=!1,n=new Set([o.rootId]),r=(a,i)=>{let s=e[a];if(!s)return;let l=new Set,c=null;s.elements.forEach((d,p)=>{if(!xt(d))return;let h=d.sceneId;if(!e[h])e[h]={id:h,name:"untitled",elements:[]},t=!0;else if(n.has(h)||i.has(h)){let I=S1(e,h,new Set(i));for(let u of I.nodes)e[u.id]=u;h=I.id,(c??(c=s.elements.slice()))[p]={...d,sceneId:h},t=!0}n.add(h);let x=e[h],m=Ar(x.name)||"untitled";if(l.has(m.toLowerCase())){let I=2;for(;l.has(`${m}-${I}`.toLowerCase());)I++;m=`${m}-${I}`}l.add(m.toLowerCase()),m!==x.name&&(e[h]={...x,name:m},t=!0)}),c&&(e[a]={...s,elements:c});let f=new Set(i).add(a);for(let d of Ou(e[a]))r(d.sceneId,f)};r(o.rootId,new Set);for(let a of Object.keys(e))n.has(a)||(delete e[a],t=!0);return t?{rootId:o.rootId,scenes:e}:o}function Nx(o){let e="";for(let t of o)xt(t)&&(e+=t.sceneId+",");return e}function Fr(o,e,t,n=1){return t*n*(e()*2*o-o)}function ga(o,e,t,n,r=!0,a){let i=e[0]-o[0],s=e[1]-o[1],l=e[2]-o[2],c=Math.hypot(i,s,l);if(n<=0||c<1e-6)return[[o[0],o[1],o[2],e[0],e[1],e[2]]];let f=c<200?1:c>500?.4:-.0016668*c+1.233334,d=2;d*d*100>c*c&&(d=c/10);let p=d/2,h=i/c,x=s/c,m=l/c,I=0,u=1,g=0;Math.abs(x)>.9&&(I=1,u=0);let y=x*g-m*u,v=m*I-h*g,S=h*u-x*I,b=Math.hypot(y,v,S)||1;y/=b,v/=b,S/=b;let E=x*S-m*v,T=m*y-h*S,w=h*v-x*y,_=[],R=a??Math.max(3,Math.min(12,Math.ceil(c/18)));for(let P=0;P<(r?2:1);P++){let N=P===1?p:d,O=.2+t()*.2,Z=Fr(1*2*c/200,t,n,f),W=t()*Math.PI*2,j=Math.cos(W),H=Math.sin(W),re=(y*j+E*H)*Z,se=(v*j+T*H)*Z,Se=(S*j+w*H)*Z,Fe=()=>Fr(N,t,n,f),Ke=o[0]+Fe(),K=o[1]+Fe(),oe=o[2]+Fe(),ye=o[0]+i*O+re+Fe(),le=o[1]+s*O+se+Fe(),Re=o[2]+l*O+Se+Fe(),ke=o[0]+i*2*O+re+Fe(),We=o[1]+s*2*O+se+Fe(),gt=o[2]+l*2*O+Se+Fe(),Ze=e[0]+Fe(),wt=e[1]+Fe(),B=e[2]+Fe(),So=[];for(let Xe=0;Xe<=R;Xe++){let Be=Xe/R,be=1-Be,at=be*be*be,Ae=3*be*be*Be,F=3*be*Be*Be,M=Be*Be*Be;So.push(at*Ke+Ae*ye+F*ke+M*Ze,at*K+Ae*le+F*We+M*wt,at*oe+Ae*Re+F*gt+M*B)}_.push(So)}return _}function Cs(o,e,t=!1){let n=[],r=o.length;if(r===0)return n;if(r<3){for(let l of o)n.push(l[0],l[1],l[2]);return n}let a=t?1:0,i=t?r-2:r-1;for(let l=a;l<i;l++){let c=o[Math.max(0,l-1)],f=o[l],d=o[l+1],p=o[Math.min(r-1,l+2)];for(let h=0;h<e;h++){let x=h/e,m=x*x,I=m*x;for(let u=0;u<3;u++)n.push(.5*(2*f[u]+(-c[u]+d[u])*x+(2*c[u]-5*f[u]+4*d[u]-p[u])*m+(-c[u]+3*f[u]-3*d[u]+p[u])*I))}}let s=o[i];return n.push(s[0],s[1],s[2]),n}function _1(o,e,t,n=!0){if(o.length<3)return ga(o[0],o[o.length-1],e,t,n);let r=[];for(let a=0;a<(n&&t>0?2:1);a++){let i=a===0?1:1.5,s=o.map(l=>[l[0]+Fr(i,e,t),l[1]+Fr(i,e,t),l[2]+Fr(i,e,t)]);r.push(Cs(s,12))}return r}function Zl(o,e,t,n,r,a=!0){let i=Math.hypot(e[0],e[1],e[2]),s=Math.hypot(t[0],t[1],t[2]);if(i<1e-6||s<1e-6)return[];let l=[e[0]/i,e[1]/i,e[2]/i],c=[t[0]/s,t[1]/s,t[2]/s],f=[l[1]*c[2]-l[2]*c[1],l[2]*c[0]-l[0]*c[2],l[0]*c[1]-l[1]*c[0]],d=(v,S,b)=>[o[0]+l[0]*v+c[0]*S+f[0]*b,o[1]+l[1]*v+c[1]*S+f[1]*b,o[2]+l[2]*v+c[2]*S+f[2]*b];if(r<=0){let v=[];for(let b=0;b<=64;b++){let E=b/64*Math.PI*2;v.push(...d(i*Math.cos(E),s*Math.sin(E),0))}return[v]}let p=Math.sqrt((i*i+s*s)/2),h=Math.ceil(Math.max(9,9/Math.sqrt(200)*Math.sqrt(2*Math.PI*p))),x=Math.PI*2/h,m=i+Fr(i*.05,n,r),I=s+Fr(s*.05,n,r),u=Math.min(1,Math.min(i,s)/8),g=(v,S)=>r*(n()*(S-v)+v),y=[];for(let v=0;v<(a?2:1);v++){let S=(v===0?1:1.5)*u,b=x*g(.1,g(.4,1)),E=()=>Fr(S,n,r),T=Fr(.5,n,r)-Math.PI/2,w=[];w.push(d(E()+.9*m*Math.cos(T-x),E()+.9*I*Math.sin(T-x),E()*.5));let _=Math.PI*2+T-.01;for(let R=T;R<_;R+=x)w.push(d(E()+m*Math.cos(R),E()+I*Math.sin(R),E()*.5));w.push(d(E()+m*Math.cos(T+Math.PI*2+b*.5),E()+I*Math.sin(T+Math.PI*2+b*.5),E()*.5)),w.push(d(E()+.98*m*Math.cos(T+b),E()+.98*I*Math.sin(T+b),E()*.5)),w.push(d(E()+.9*m*Math.cos(T+b*.5),E()+.9*I*Math.sin(T+b*.5),E()*.5)),y.push(Cs(w,6,!0))}return y}function Ox(o,e){let t=[];for(let n=0;n<o.length;n++){let r=o[n],a=o[(n+1)%o.length],i=Math.hypot(a[0]-r[0],a[1]-r[1],a[2]-r[2]),s=Math.max(1,Math.ceil(i/e));for(let l=0;l<s;l++){let c=l/s;t.push([r[0]+(a[0]-r[0])*c,r[1]+(a[1]-r[1])*c,r[2]+(a[2]-r[2])*c])}}return t}function Hu(o,e,t,n){let r=o.length,a=[0];for(let f=0;f<r;f++){let d=o[f],p=o[(f+1)%r];a.push(a[f]+Math.hypot(p[0]-d[0],p[1]-d[1],p[2]-d[2]))}let i=a[r]||1,s=n*1.1*Math.min(1,i/160),l=[t(),t(),t(),t(),t()].map(f=>f*Math.PI*2),c=[];for(let f=0;f<=r;f++){let d=f%r,p=o[d],h=o[(d-1+r)%r],x=o[(d+1)%r],m=x[0]-h[0],I=x[1]-h[1],u=x[2]-h[2],g=Math.hypot(m,I,u)||1;m/=g,I/=g,u/=g;let y=I*e[2]-u*e[1],v=u*e[0]-m*e[2],S=m*e[1]-I*e[0],b=a[d]/i*Math.PI*2,E=s*(.55*Math.sin(b+l[0])+.3*Math.sin(2*b+l[1])+.15*Math.sin(5*b+l[2])),T=s*.35*(.6*Math.sin(2*b+l[3])+.4*Math.sin(3*b+l[4]));c.push(p[0]+y*E+e[0]*T,p[1]+v*E+e[1]*T,p[2]+S*E+e[2]*T)}return c}function Ux(o,e){let t=[],n=o.length;for(let r=0;r<n;r++){let a=o[(r-1+n)%n],i=o[r],s=o[(r+1)%n],l=Math.hypot(a[0]-i[0],a[1]-i[1])||1,c=Math.hypot(s[0]-i[0],s[1]-i[1])||1,f=Math.min(e,l/2,c/2),d=i[0]+(a[0]-i[0])/l*f,p=i[1]+(a[1]-i[1])/l*f,h=i[0]+(s[0]-i[0])/c*f,x=i[1]+(s[1]-i[1])/c*f,m=6;for(let I=0;I<=m;I++){let u=I/m,g=1-u;t.push([g*g*d+2*g*u*i[0]+u*u*h,g*g*p+2*g*u*i[1]+u*u*x])}}return t}function zx(o,e,t,n,r,a=260){let i=Math.cos(-t),s=Math.sin(-t),l=o.map(([g,y])=>[g*i-y*s,g*s+y*i]),c=1/0,f=-1/0;for(let g of l)g[1]<c&&(c=g[1]),g[1]>f&&(f=g[1]);let d=f-c;if(!(d>0))return[];let p=Math.max(e,.5);d/p>a&&(p=d/a);let h=Math.cos(t),x=Math.sin(t),m=(g,y)=>[g*h-y*x,g*x+y*h],I=[],u=r*.6;for(let g=c+p*(.35+n()*.3);g<f;g+=p){let y=[];for(let v=0;v<l.length;v++){let S=l[v],b=l[(v+1)%l.length];(S[1]<=g&&b[1]>g||b[1]<=g&&S[1]>g)&&y.push(S[0]+(g-S[1])/(b[1]-S[1])*(b[0]-S[0]))}y.sort((v,S)=>v-S);for(let v=0;v+1<y.length;v+=2)y[v+1]-y[v]<.5||I.push([m(y[v]+(n()-.5)*u,g+(n()-.5)*u),m(y[v+1]+(n()-.5)*u,g+(n()-.5)*u)])}return I}function Hx(o,e){for(let t=0;t+5<o.length;t+=3)e.push(o[t],o[t+1],o[t+2],o[t+3],o[t+4],o[t+5])}var kn=(o,e)=>[o[0]-e[0],o[1]-e[1],o[2]-e[2]],ya=(o,e)=>[o[1]*e[2]-o[2]*e[1],o[2]*e[0]-o[0]*e[2],o[0]*e[1]-o[1]*e[0]],Ts=(o,e)=>o[0]*e[0]+o[1]*e[1]+o[2]*e[2],va=o=>{let e=Math.hypot(o[0],o[1],o[2])||1;return[o[0]/e,o[1]/e,o[2]/e]};function SF(o){let[e,t,n]=o;return{verts:[[-e,-t,-n],[e,-t,-n],[e,t,-n],[-e,t,-n],[-e,-t,n],[e,-t,n],[e,t,n],[-e,t,n]],faces:[[4,5,6,7],[1,0,3,2],[5,1,2,6],[0,4,7,3],[7,6,2,3],[0,1,5,4]]}}function _F(o){let[e,t,n]=o,r=[[e,0,0],[-e,0,0],[0,t,0],[0,-t,0],[0,0,n],[0,0,-n]],a=[];for(let i of[0,1])for(let s of[2,3])for(let l of[4,5]){let c=[s,l,i],f=ya(kn(r[c[1]],r[c[0]]),kn(r[c[2]],r[c[1]])),d=[r[i][0],r[s][1],r[l][2]];a.push(Ts(f,d)<0?[s,i,l]:c)}return{verts:r,faces:a}}var ri=o=>o==="rectangle"||o==="rhombus"||o==="ellipse";function M1(o,e){if(o==="rectangle")return[[-e[0],-e[2]],[e[0],-e[2]],[e[0],e[2]],[-e[0],e[2]]];if(o==="rhombus")return[[e[0],0],[0,e[2]],[-e[0],0],[0,-e[2]]];let t=[];for(let n=0;n<48;n++){let r=n/48*Math.PI*2;t.push([e[0]*Math.cos(r),e[2]*Math.sin(r)])}return t}function Gx(o,e,t,n){let r=Math.max(e[0],1e-6),a=Math.max(e[2],1e-6);if(o==="rectangle"){let l=Math.abs(t)-r,c=Math.abs(n)-a;return l>0||c>0?Math.hypot(Math.max(l,0),Math.max(c,0)):Math.max(l,c)}if(o==="rhombus")return(Math.abs(t)/r+Math.abs(n)/a-1)*r*a/Math.hypot(r,a);let i=Math.hypot(t/r,n/a),s=Math.hypot(t,n);return i<1e-9?-Math.min(r,a):s-s/i}function w1(o,e,t){if(ri(o))return M1(o,e).map(r=>[r[0],0,-r[1]]);let n=Wx(o,e);if(n){let r=null,a=-1/0;for(let i of n.faces){let s=n.verts[i[0]],l=n.verts[i[1]],c=n.verts[i[2]],f=Ts(va(ya(kn(l,s),kn(c,l))),t);f>a&&(a=f,r=i)}return r?r.map(i=>n.verts[i]):null}if(o==="cylinder"&&Math.abs(t[1])>.9){let r=t[1]>0?e[1]:-e[1],a=[];for(let i=0;i<32;i++){let s=i/32*Math.PI*2;a.push([e[0]*Math.cos(s),r,e[2]*Math.sin(s)])}return a}return null}function Wx(o,e){return o==="box"?SF(e):o==="diamond"?_F(e):null}function MF(o,e){let t=e.map(l=>o.verts[l]),n=[0,0,0];for(let l of t)n[0]+=l[0]/t.length,n[1]+=l[1]/t.length,n[2]+=l[2]/t.length;let r=va(ya(kn(t[1],t[0]),kn(t[2],t[1]))),a=ya([0,1,0],r);Math.hypot(a[0],a[1],a[2])<.05&&(a=[1,0,0]),a=va(a);let i=ya(r,a),s=t.map(l=>[Ts(kn(l,n),a),Ts(kn(l,n),i)]);return{o:n,n:r,u:a,v:i,pts2:s}}var Ia=(o,e)=>[o.o[0]+o.u[0]*e[0]+o.v[0]*e[1],o.o[1]+o.u[1]*e[0]+o.v[1]*e[1],o.o[2]+o.u[2]*e[0]+o.v[2]*e[1]],Es=-41*Math.PI/180;function b1(o,e,t,n,r){let a=Math.max(3,t.strokeWidth*4),i=t.fillStyle==="cross-hatch"?[Es,Es+Math.PI/2]:[Es];for(let s of i)for(let[l,c]of zx(e,a,s,n,t.roughness)){let f=ga(Ia(o,l),Ia(o,c),n,t.roughness*.6,!1,2)[0];Hx(f,r)}}function wF(o,e,t){let n={strokes:[],hachure:[],fill:null},r=o.roughness,a=o.strokeStyle==="solid",i=M1(o.type,t),s={o:[0,0,0],n:[0,1,0],u:[1,0,0],v:[0,0,-1],pts2:i},l=i;if(o.type==="ellipse")n.strokes.push(...Zl([0,0,0],[t[0],0,0],[0,0,t[2]],e,r,a));else if(o.round){let c=1/0;for(let d=0;d<i.length;d++){let p=i[d],h=i[(d+1)%i.length];c=Math.min(c,Math.hypot(h[0]-p[0],h[1]-p[1]))}l=Ux(i,Math.min(32,c*.25));let f=Ox(l.map(d=>Ia(s,d)),22);n.strokes.push(Hu(f,s.n,e,r)),a&&r>0&&n.strokes.push(Hu(f,s.n,e,r))}else for(let c=0;c<i.length;c++)n.strokes.push(...ga(Ia(s,i[c]),Ia(s,i[(c+1)%i.length]),e,r,a));for(let c of n.strokes)for(let f=1;f<c.length;f+=3)c[f]=0;if(o.backgroundColor!=="transparent"){let c=l.map(p=>Ia(s,p)),f=[],d=[];for(let p=1;p+1<c.length;p++)f.push(...c[0],...c[p],...c[p+1]),d.push(0,1,0,0,1,0,0,1,0);if(n.fill={positions:f,normals:d},o.fillStyle!=="solid"){b1(s,l,o,e,n.hachure);for(let p=1;p<n.hachure.length;p+=3)n.hachure[p]=0}}return n}function C1(o,e){let t=[o.size[0]/2,o.size[1]/2,o.size[2]/2];if(ri(o.type))return wF(o,e,t);let n=o.roughness,r=o.strokeStyle==="solid",a=o.backgroundColor!=="transparent",i=a&&o.fillStyle!=="solid",s={strokes:[],hachure:[],fill:null},l=Wx(o.type,t);if(l){let c=l.faces.map(f=>MF(l,f));if(o.round)for(let f of c){let d=1/0;for(let x=0;x<f.pts2.length;x++){let m=f.pts2[x],I=f.pts2[(x+1)%f.pts2.length];d=Math.min(d,Math.hypot(I[0]-m[0],I[1]-m[1]))}let p=Ux(f.pts2,Math.min(32,d*.25)),h=Ox(p.map(x=>Ia(f,x)),22);s.strokes.push(Hu(h,f.n,e,n)),f.round2=p}else{let f=new Set;for(let d of l.faces)for(let p=0;p<d.length;p++){let h=d[p],x=d[(p+1)%d.length],m=h<x?`${h}-${x}`:`${x}-${h}`;f.has(m)||(f.add(m),s.strokes.push(...ga(l.verts[h],l.verts[x],e,n,r)))}}if(a){let f=[],d=[];for(let p of c){let h=p.round2??p.pts2,x=h.map(m=>Ia(p,m));for(let m=1;m+1<x.length;m++)f.push(...x[0],...x[m],...x[m+1]),d.push(...p.n,...p.n,...p.n);i&&b1(p,h,o,e,s.hachure)}s.fill={positions:f,normals:d}}return s}if(o.type==="ellipsoid"){if(s.strokes.push(...Zl([0,0,0],[t[0],0,0],[0,0,t[2]],e,n,r)),i){let c=o.fillStyle==="cross-hatch"?[[.62,.72,.3],[-.62,.72,.3]]:[[.62,.72,.3]];for(let f of c)bF(t,Math.max(3,o.strokeWidth*4),va(f),e,n,s.hachure)}return s}return s.strokes.push(...Zl([0,t[1],0],[t[0],0,0],[0,0,t[2]],e,n,r)),s.strokes.push(...Zl([0,-t[1],0],[t[0],0,0],[0,0,t[2]],e,n,r)),i&&CF(t,o,e,s.hachure),s}function bF(o,e,t,n,r,a){let i=[t[0]*o[0],t[1]*o[1],t[2]*o[2]],s=Math.hypot(i[0],i[1],i[2]);if(s<1e-6)return;let l=[i[0]/s,i[1]/s,i[2]/s],c=e;2*s/c>150&&(c=2*s/150);let f=ya([0,1,0],l);Math.hypot(f[0],f[1],f[2])<.05&&(f=[1,0,0]),f=va(f);let d=ya(l,f),p=(o[0]+o[1]+o[2])/3,h=r*.35;for(let x=-s+c*(.3+n()*.4);x<s;x+=c){let m=x/s,I=Math.sqrt(Math.max(0,1-m*m)),u=Math.max(8,Math.min(36,Math.round(I*p*Math.PI*2/16))),g=n()*Math.PI*2,y=null;for(let v=0;v<=u;v++){let S=g+v/u*Math.PI*2,b=Math.cos(S)*I,E=Math.sin(S)*I,T=[(m*l[0]+b*f[0]+E*d[0])*o[0]+(n()-.5)*h,(m*l[1]+b*f[1]+E*d[1])*o[1]+(n()-.5)*h,(m*l[2]+b*f[2]+E*d[2])*o[2]+(n()-.5)*h];y&&a.push(y[0],y[1],y[2],T[0],T[1],T[2]),y=T}}}function CF(o,e,t,n){let r=Math.max(3,e.strokeWidth*4),a=e.roughness,i=e.fillStyle==="cross-hatch"?[Es,Es+Math.PI/2]:[Es],s=[];for(let c=0;c<28;c++){let f=c/28*Math.PI*2;s.push([o[0]*Math.cos(f),o[2]*Math.sin(f)])}for(let c of[o[1],-o[1]])for(let f of i)for(let[d,p]of zx(s,r,f,t,a))Hx(ga([d[0],c,d[1]],[p[0],c,p[1]],t,a*.6,!1,2)[0],n);let l=(o[0]+o[2])/2;if(!(l<1e-6))for(let c of i){let f=Math.tan(c),d=r/Math.max(.2,Math.abs(Math.sin(c))),p=Math.PI*2*l;p/d>220&&(d=p/220);let h=2*o[1]/f/l,x=Math.max(1,Math.ceil(Math.abs(h)/(Math.PI/10)));for(let m=t()*d;m<p;m+=d){let I=m/l,u=null;for(let g=0;g<=x;g++){let y=g/x,v=I+h*y,S=[o[0]*Math.cos(v),-o[1]+2*o[1]*y,o[2]*Math.sin(v)];u&&n.push(u[0],u[1],u[2],S[0],S[1],S[2]),u=S}}}}var Vx=56;function E1(o,e){let t=o.strokeStyle==="solid"&&o.roughness>0,n=(o.size[0]+o.size[1]+o.size[2])/6||1,r=[];for(let i=0;i<8;i++)r.push(e()*Math.PI*2);let a=[];for(let i=0;i<2*2*4*3;i++)a.push((e()*2-1)*o.roughness*1.1);return{loops:t?2:1,phases:r,amp:Math.min(.05,o.roughness*1.3/n),offs:a}}function T1(o,e){return o==="ellipsoid"?e.loops*Vx:o==="cylinder"?2*e.loops*3:0}function A1(o,e,t,n){let r=e[0]/o[0],a=e[1]/o[1],i=e[2]/o[2],s=Math.hypot(r,a,i);if(!(s>1.0005)){n.fill(0);return}let l=r/s,c=a/s,f=i/s,d=1/s,p=Math.sqrt(1-d*d),h=f,x=0,m=-l,I=Math.hypot(h,m);I<1e-4?(h=1,m=0):(h/=I,m/=I);let u=c*m-f*x,g=f*h-l*m,y=l*x-c*h,v=0;for(let S=0;S<t.loops;S++){let b=t.phases[S*4],E=t.phases[S*4+1],T=t.phases[S*4+2],w=t.phases[S*4+3],_=0,R=0,P=0;for(let N=0;N<=Vx;N++){let O=N/Vx*Math.PI*2+w,Z=p*(1+t.amp*(.5*Math.sin(O+b)+.3*Math.sin(2*O+E)+.2*Math.sin(3*O+T))),W=Math.cos(O)*Z,j=Math.sin(O)*Z,H=(d*l+W*h+j*u)*o[0],re=(d*c+W*x+j*g)*o[1],se=(d*f+W*m+j*y)*o[2];N>0&&(n[v++]=_,n[v++]=R,n[v++]=P,n[v++]=H,n[v++]=re,n[v++]=se),_=H,R=re,P=se}}}function F1(o,e,t,n){let r=e[0]/o[0],a=e[2]/o[2],i=Math.hypot(r,a);if(!(i>1.0005)){n.fill(0);return}let s=Math.atan2(a,r),l=Math.acos(1/i),c=0,f=0;for(let d=0;d<2;d++){let p=s+(d?l:-l),h=o[0]*Math.cos(p),x=o[2]*Math.sin(p);for(let m=0;m<2;m++){let I=0,u=0,g=0;for(let y=0;y<4;y++){let v=h+t.offs[f++],S=-o[1]+y/3*2*o[1]+t.offs[f++]*(y===0||y===3?1:.3),b=x+t.offs[f++];m<t.loops&&y>0&&(n[c++]=I,n[c++]=u,n[c++]=g,n[c++]=v,n[c++]=S,n[c++]=b),I=v,u=S,g=b}}}}function EF(o,e,t){let n=-1/0,r=1/0,a=[0,1,0];for(let i of o.faces){let s=o.verts[i[0]],l=o.verts[i[1]],c=o.verts[i[2]],f=va(ya(kn(l,s),kn(c,l))),d=Ts(f,t),p=Ts(f,kn(s,e));if(Math.abs(d)<1e-9){if(p<0)return null;continue}let h=p/d;d<0?h>n&&(n=h,a=f):h<r&&(r=h)}return n>r||n<0?null:{t:n,n:a}}function Vu(o,e,t,n){let r=Wx(o,e);if(r)return EF(r,t,n);if(o==="ellipsoid"){let m=t[0]/e[0],I=t[1]/e[1],u=t[2]/e[2],g=n[0]/e[0],y=n[1]/e[1],v=n[2]/e[2],S=g*g+y*y+v*v,b=2*(m*g+I*y+u*v),E=m*m+I*I+u*u-1,T=b*b-4*S*E;if(T<0||S<1e-12)return null;let w=(-b-Math.sqrt(T))/(2*S);if(w<0)return null;let _=[t[0]+n[0]*w,t[1]+n[1]*w,t[2]+n[2]*w];return{t:w,n:va([_[0]/(e[0]*e[0]),_[1]/(e[1]*e[1]),_[2]/(e[2]*e[2])])}}if(ri(o)){if(Math.abs(n[1])<1e-9)return null;let m=-t[1]/n[1];return m<0||Gx(o,e,t[0]+n[0]*m,t[2]+n[2]*m)>0?null:{t:m,n:[0,n[1]>0?-1:1,0]}}let a=-1/0,i=1/0,s=[0,1,0];if(Math.abs(n[1])<1e-9){if(Math.abs(t[1])>e[1])return null}else{let m=(-e[1]-t[1])/n[1],I=(e[1]-t[1])/n[1];a=Math.min(m,I),i=Math.max(m,I),s=[0,n[1]>0?-1:1,0]}let l=t[0]/e[0],c=t[2]/e[2],f=n[0]/e[0],d=n[2]/e[2],p=f*f+d*d,h=2*(l*f+c*d),x=l*l+c*c-1;if(p<1e-12){if(x>0)return null}else{let m=h*h-4*p*x;if(m<0)return null;let I=Math.sqrt(m),u=(-h-I)/(2*p),g=(-h+I)/(2*p);if(u>a){a=u;let y=t[0]+n[0]*u,v=t[2]+n[2]*u;s=va([y/(e[0]*e[0]),0,v/(e[2]*e[2])])}i=Math.min(i,g)}return a>i||a<0?null:{t:a,n:s}}function R1(o,e,t){let n=Math.abs(t[0])*e[0],r=Math.abs(t[1])*e[1],a=Math.abs(t[2])*e[2];return o==="box"||o==="rectangle"?n+r+a:o==="diamond"||o==="rhombus"?Math.max(n,r,a):o==="ellipsoid"||o==="ellipse"?Math.hypot(n,r,a):r+Math.hypot(n,a)}var $t=o=>Math.round(o*1e3)/1e3,ro=o=>new A(o[0],o[1],o[2]),jt=o=>new Pt(o[0],o[1],o[2],o[3]),Xn=o=>[$t(o.x),$t(o.y),$t(o.z)],ai=o=>[Math.round(o.x*1e6)/1e6,Math.round(o.y*1e6)/1e6,Math.round(o.z*1e6)/1e6,Math.round(o.w*1e6)/1e6];function $l(o,e){return{id:Wt(),type:o,pos:[0,0,0],rot:[0,0,0,1],size:[0,0,0],strokeColor:e.strokeColor,backgroundColor:e.backgroundColor,fillStyle:e.fillStyle,strokeWidth:e.strokeWidth,strokeStyle:e.strokeStyle,roughness:e.roughness,round:e.round,opacity:e.opacity,seed:kx(),groupIds:[],locked:!1}}function ii(o,e){return{...$l(o,e),type:o}}function k1(o,e,t){return{...$l(o,e),type:o,pos:Xn(t),points:[[0,0,0],[0,0,0]],startBinding:null,endBinding:null,startArrowhead:o==="arrow"?e.startArrowhead:null,endArrowhead:o==="arrow"?e.endArrowhead:null}}function L1(o,e){return{...$l("freedraw",o),type:"freedraw",pos:Xn(e),points:[[0,0,0]],round:!1}}function jl(o,e=""){return{...$l("text",o),type:"text",backgroundColor:"transparent",text:e,fontSize:o.fontSize,fontFamily:o.fontFamily,textAlign:o.textAlign,containerId:null,billboard:!0}}function B1(o,e,t,n){return{...$l("image",o),type:"image",backgroundColor:"transparent",strokeColor:"transparent",size:[t,n,0],fileId:e,billboard:!1}}function Fs(o){if(pn(o)){let r=[1/0,1/0,1/0],a=[-1/0,-1/0,-1/0];for(let i of o.points)for(let s=0;s<3;s++)i[s]<r[s]&&(r[s]=i[s]),i[s]>a[s]&&(a[s]=i[s]);return o.points.length?{min:r,max:a}:{min:[0,0,0],max:[0,0,0]}}let[e,t,n]=o.size;return{min:[-e/2,-t/2,-n/2],max:[e/2,t/2,n/2]}}function Yn(o,e){return ro(e).applyQuaternion(jt(o.rot)).add(ro(o.pos))}function As(o,e){let t=e.clone().sub(ro(o.pos)).applyQuaternion(jt(o.rot).invert());return[$t(t.x),$t(t.y),$t(t.z)]}function tn(o,e=ro(o.pos),t=jt(o.rot)){let n=Fs(o),r=[];for(let a of[n.min[0],n.max[0]])for(let i of[n.min[1],n.max[1]])for(let s of[n.min[2],n.max[2]])r.push(new A(a,i,s).applyQuaternion(t).add(e));return r}var P1=new WeakMap;function Ql(o){let e=P1.get(o);if(e)return e;if(Dt(o)&&o.round&&o.points.length>2)e=Cs(o.points,10);else{e=[];for(let t of o.points)e.push(t[0],t[1],t[2])}return P1.set(o,e),e}function N1(o){let e=Ql(o),t=0;for(let r=3;r<e.length;r+=3)t+=Math.hypot(e[r]-e[r-3],e[r+1]-e[r-2],e[r+2]-e[r-1]);let n=0;for(let r=3;r<e.length;r+=3){let a=Math.hypot(e[r]-e[r-3],e[r+1]-e[r-2],e[r+2]-e[r-1]);if(n+a>=t/2&&a>0){let i=(t/2-n)/a;return[e[r-3]+(e[r]-e[r-3])*i,e[r-2]+(e[r+1]-e[r-2])*i,e[r-1]+(e[r+2]-e[r-1])*i]}n+=a}return[e[0]??0,e[1]??0,e[2]??0]}function Rr(o,e,t,n,r){let a=ro(o.pos).sub(e);n!==1&&a.multiplyScalar(n),t&&a.applyQuaternion(t),a.add(e),r&&a.add(r);let i={...o,pos:Xn(a)};return t&&(i.rot=ai(t.clone().multiply(jt(o.rot)).normalize())),n!==1&&(i.size=[$t(o.size[0]*n),$t(o.size[1]*n),$t(o.size[2]*n)],pn(o)&&(i.points=o.points.map(s=>[$t(s[0]*n),$t(s[1]*n),$t(s[2]*n)])),o.type==="text"&&(i.fontSize=Math.max(2,$t(o.fontSize*n)))),i}function Gu(o,e,t,n,r,a){if(pn(o)){let c=Fs(o),f=c.max[t]-c.min[t];if(f<1e-6)return o;let d=r/f,p=a?(c.min[t]+c.max[t])/2:n>0?c.min[t]:c.max[t],h=o.points.map(x=>{let m=[x[0],x[1],x[2]];return m[t]=$t(p+(x[t]-p)*d),m});return{...o,points:h}}let i=[o.size[0],o.size[1],o.size[2]],s=i[t];i[t]=$t(r);let l=o.pos;if(!a){let c=new A(t===0?1:0,t===1?1:0,t===2?1:0).applyQuaternion(e);l=Xn(ro(o.pos).addScaledVector(c,(r-s)/2*n))}return{...o,size:i,pos:l}}function Jl(o,e){let t=new Map,n=new Map;for(let r of o)t.set(r.id,Wt());return o.map(r=>{let a={...r,id:t.get(r.id),seed:kx()};if(a.groupIds=r.groupIds.map(i=>(n.has(i)||n.set(i,Wt()),n.get(i))),e&&(a.pos=[$t(r.pos[0]+e.x),$t(r.pos[1]+e.y),$t(r.pos[2]+e.z)]),Dt(r)){let i=a;i.startBinding=r.startBinding&&t.has(r.startBinding.elementId)?{elementId:t.get(r.startBinding.elementId)}:null,i.endBinding=r.endBinding&&t.has(r.endBinding.elementId)?{elementId:t.get(r.endBinding.elementId)}:null}return r.type==="text"&&r.containerId&&(a.containerId=t.get(r.containerId)??null),a})}function Kn(o,e){let t=new Set(o.map(r=>r.id)),n=e.filter(r=>r.type==="text"&&r.containerId&&t.has(r.containerId)&&!t.has(r.id));return n.length?[...o,...n]:o}function O1(o,e){return e.find(t=>t.type==="text"&&t.containerId===o.id)}var qx=6;function D1(o,e){let t=ro(o.pos),n=t.clone().sub(e),r=n.length();if(r<1e-6)return t;n.divideScalar(r);let a=jt(o.rot).invert(),i=e.clone().sub(t).applyQuaternion(a),s=n.clone().applyQuaternion(a);if(ri(o.type)){let c=Math.max(o.size[0]/2,1e-6),f=Math.max(o.size[2]/2,1e-6),d=Math.abs(i.x)/c,p=Math.abs(i.z)/f,h=o.type==="rectangle"?Math.max(d,p):o.type==="rhombus"?d+p:Math.hypot(d,p);if(h>1.0001){let x=i.x/h,m=i.z/h,I=Math.hypot(x,m)||1;return new A(x+x/I*qx,0,m+m/I*qx).applyQuaternion(jt(o.rot)).add(t)}}let l=Vu(o.type,[o.size[0]/2,o.size[1]/2,o.size[2]/2],[i.x,i.y,i.z],[s.x,s.y,s.z]);return l?e.clone().addScaledVector(n,Math.max(0,l.t-qx)):t}function TF(o,e){let t=o.points.length;if(t<2)return o;let n=o.startBinding?e.get(o.startBinding.elementId):void 0,r=o.endBinding?e.get(o.endBinding.elementId):void 0,a=n&&ut(n)?n:null,i=r&&ut(r)?r:null,s=o;if((o.startBinding&&!a||o.endBinding&&!i)&&(s={...o,startBinding:a?o.startBinding:null,endBinding:i?o.endBinding:null}),!a&&!i)return s;let l=o.points.map(f=>Yn(o,f)),c=null;if(a){let f=t===2&&i?ro(i.pos):l[1],d=D1(a,f);d.distanceTo(l[0])>.01&&(c=o.points.slice(),c[0]=As(o,d))}if(i){let f=t===2&&a?ro(a.pos):l[t-2],d=D1(i,f);d.distanceTo(l[t-1])>.01&&(c=c??o.points.slice(),c[t-1]=As(o,d))}return c?{...s,points:c}:s}function si(o){let e=null,t=o;for(let n=0;n<o.length;n++){let r=o[n];if(!Dt(r)||!r.startBinding&&!r.endBinding)continue;e||(e=new Map(o.map(i=>[i.id,i])));let a=TF(r,e);a!==r&&(t===o&&(t=o.slice()),t[n]=a)}return t}function ec(o,e){let t=new Set(o),n=new Set;for(let r of e)t.has(r.id)&&r.groupIds.length&&n.add(r.groupIds[r.groupIds.length-1]);if(!n.size)return o;for(let r of e)r.groupIds.length&&n.has(r.groupIds[r.groupIds.length-1])&&t.add(r.id);return[...t]}var Xx=null;function AF(){return Xx||(Xx=document.createElement("canvas").getContext("2d")),Xx}var Yx=(o,e)=>`${o}px ${Bu[e]}`;function Kx(o,e,t){let n=AF();n.font=Yx(e,t);let r=o.split(`
`),a=0;for(let i of r)a=Math.max(a,n.measureText(i||" ").width);return{w:Math.max(a,e*.4),h:r.length*e*_s}}function Zx(o,e,t,n,r,a){let{w:i,h:s}=Kx(o,e,t),l=a?e*.3:e*.12,c=i+l*2,f=s+l*2,d=Math.max(1,Math.min(4,2048/Math.max(c,f),72/e+1.5)),p=document.createElement("canvas");p.width=Math.max(2,Math.ceil(c*d)),p.height=Math.max(2,Math.ceil(f*d));let h=p.getContext("2d");if(h.scale(d,d),a){h.fillStyle=a;let I=e*.3;h.beginPath(),h.roundRect(0,0,c,f,I),h.fill()}h.font=Yx(e,t),h.fillStyle=r,h.textBaseline="middle",h.textAlign=n;let x=n==="left"?l:n==="right"?c-l:c/2,m=e*_s;return o.split(`
`).forEach((I,u)=>h.fillText(I,x,l+m*(u+.5))),{canvas:p,w:c,h:f}}function U1(){let o=document.fonts;return o?.load?Promise.all([1,2,3].map(e=>o.load(Yx(20,e)).catch(()=>null))):Promise.resolve()}var z1=[];function Sa(o){let{w:e,h:t}=Kx(o.text,o.fontSize,o.fontFamily);return{...o,size:[e,t,0]}}function FF(){return{tool:"selection",toolLocked:!1,selectedIds:[],editingTextId:null,theme:"light",viewBackgroundColor:"#ffffff",gridOn:!0,snapOn:!1,flatMode:!1,objectSnap:!0,zoom:1,style:{...Fx},dialog:null,menuOpen:!1,libraryOpen:!1,treeOpen:!1,contextMenu:null,toast:null,pendingEraseIds:[],bindTargetId:null,multiPoint:!1}}var RF={strokeColor:o=>o.type!=="image",backgroundColor:ut,fillStyle:ut,strokeWidth:o=>o.type!=="text"&&o.type!=="image",strokeStyle:o=>ut(o)||Dt(o),roughness:o=>ut(o)||Dt(o),round:o=>o.type==="box"||o.type==="diamond"||o.type==="rectangle"||o.type==="rhombus"||Dt(o),opacity:()=>!0,fontFamily:o=>o.type==="text",fontSize:o=>o.type==="text",textAlign:o=>o.type==="text",startArrowhead:o=>o.type==="arrow",endArrowhead:o=>o.type==="arrow"},Wu=class{constructor(){this.doc=y1();this.currentId=this.doc.rootId;this.cameras={};this.confirmRequest=null;this.fileKeys=!0;this.files={};this.library=[];this.state=FF();this.renderer=null;this.version=0;this.clipboard=null;this.onChange=null;this.onViewChange=null;this.onUsage=null;this.onLibraryChange=null;this.onPrefChange=null;this.openImagePicker=()=>{};this.openScenePicker=()=>{};this.saveSceneFile=()=>{};this.startTextEdit=()=>{};this.listeners=new Set;this.undoStack=[];this.redoStack=[];this.committed=this.doc;this.committedAt=this.currentId;this.idMap=null;this.toastTimer=0;this.subscribe=e=>(this.listeners.add(e),()=>this.listeners.delete(e));this.getVersion=()=>this.version}get elements(){return this.doc.scenes[this.currentId]?.elements??z1}set elements(e){let t=this.doc.scenes[this.currentId];!t||t.elements===e||(this.doc={rootId:this.doc.rootId,scenes:{...this.doc.scenes,[this.currentId]:{...t,elements:e}}})}emit(){this.version++;for(let e of this.listeners)e()}setState(e){let t="viewBackgroundColor"in e||"gridOn"in e;this.state={...this.state,...e},this.emit(),t&&this.onChange?.(),"theme"in e&&this.onPrefChange?.()}byId(e){return this.idMap||(this.idMap=new Map(this.elements.map(t=>[t.id,t]))),this.idMap.get(e)}get selected(){let e=this.state.selectedIds;if(!e.length)return[];let t=new Set(e);return this.elements.filter(n=>t.has(n.id))}setElements(e,t=!1){e=si(e);let n=this.elements;e===n&&!t||(this.elements=e,e!==n&&Nx(e)!==Nx(n)&&(this.doc=Kl(this.doc)),this.idMap=null,this.pruneSelection(),t&&this.commitQuiet(),this.emit(),this.onChange?.())}pruneSelection(){let e=this.state.selectedIds;if(!e.length)return;let t=e.filter(n=>this.byId(n));t.length!==e.length&&(this.state={...this.state,selectedIds:t})}noteUsage(){if(!this.onUsage)return;let e=this.committed.scenes[this.currentId]?.elements??z1,t=this.elements;if(t!==e&&t.length>e.length){let n=new Set(e.map(r=>r.id));for(let r of t){if(n.has(r.id))continue;let a=xt(r)?"cube":ut(r)?en(r.type)?"shape-2d":"shape-3d":r.type==="text"?r.containerId?"label":"text":r.type==="freedraw"?"draw":r.type;this.onUsage(a)}}Object.keys(this.doc.scenes).length>Object.keys(this.committed.scenes).length&&this.onUsage("nested-drawing")}commitQuiet(){this.doc!==this.committed&&(this.noteUsage(),this.undoStack.push({before:this.committed,beforeAt:this.committedAt,after:this.doc,afterAt:this.currentId}),this.undoStack.length>300&&this.undoStack.shift(),this.committed=this.doc,this.committedAt=this.currentId,this.redoStack=[])}commit(){this.doc!==this.committed&&(this.commitQuiet(),this.emit())}get canUndo(){return this.undoStack.length>0||this.doc!==this.committed}get canRedo(){return this.redoStack.length>0}undo(){if(this.state.editingTextId)return;this.commitQuiet();let e=this.undoStack.pop();e&&(this.redoStack.push(e),this.restore(e.before,e.beforeAt))}redo(){if(this.state.editingTextId)return;let e=this.redoStack.pop();e&&(this.undoStack.push(e),this.restore(e.after,e.afterAt))}undoRedo(e){e==="undo"?this.undo():this.redo()}confirm(e){this.confirmRequest=e,this.emit()}closeConfirm(e){let t=this.confirmRequest;this.confirmRequest=null,this.emit(),e?t?.onConfirm():t?.onCancel?.()}refitText(){let e=!1,t={};for(let n of Object.values(this.doc.scenes)){let r=!1,a=n.elements.map(i=>{if(i.type!=="text")return i;let s=Sa(i);return s.size[0]===i.size[0]&&s.size[1]===i.size[1]?i:(r=!0,s)});t[n.id]=r?{...n,elements:a}:n,e=e||r}if(e){let n=this.doc===this.committed;this.doc={rootId:this.doc.rootId,scenes:t},this.idMap=null,n&&(this.committed=this.doc)}this.renderer?.refreshText(),this.emit()}setBillboard(e){let t=new Set(this.state.selectedIds),n=this.renderer?.cam.theta??0,r=ai(new Pt().setFromAxisAngle(new A(0,1,0),n));this.setElements(this.elements.map(a=>!t.has(a.id)||a.type!=="text"&&a.type!=="image"||a.billboard===e?a:e?{...a,billboard:!0}:{...a,billboard:!1,rot:r}),!0)}restore(e,t){let n=this.currentId,r=e.scenes[t]?t:e.rootId;r!==n&&this.switchScene(r),this.doc=e,this.committed=e,this.committedAt=r,this.idMap=null,this.pruneSelection(),this.emit(),r!==n&&this.arrive(n,"jump"),this.onChange?.()}get isTop(){return this.currentId===this.doc.rootId}get parentId(){return ws(this.doc).get(this.currentId)??null}get current(){return this.doc.scenes[this.currentId]}cubeStyle(){return{...this.state.style,backgroundColor:"transparent",strokeStyle:"solid",opacity:100}}switchScene(e){this.renderer&&this.doc.scenes[this.currentId]&&(this.cameras={...this.cameras,[this.currentId]:this.renderer.getCamera()}),this.currentId=e,this.idMap=null,this.state={...this.state,selectedIds:[],editingTextId:null,pendingEraseIds:[],bindTargetId:null,multiPoint:!1,contextMenu:null,menuOpen:!1,dialog:this.state.dialog==="lookup"?null:this.state.dialog}}cubeOnScreen(e){let t=this.elements.find(r=>xt(r)&&r.sceneId===e),n=t&&this.renderer?.project(ro(t.pos));return n&&n.visible?{x:n.x,y:n.y}:null}arrive(e,t,n=null){let r=this.renderer;if(!r)return;let a=this.cameras[this.currentId];a?r.setCamera(a):this.elements.some(i=>!vo(i))?r.zoomToFit():r.homeCamera(),r.transition(t,t==="out"?this.cubeOnScreen(e):n)}go(e){if(!this.doc.scenes[e]||e===this.currentId)return;this.commitQuiet();let t=this.currentId,n=ws(this.doc),r=n.get(e)===t?"in":n.get(t)===e?"out":"jump",a=r==="in"?this.cubeOnScreen(e):null;r==="in"&&this.onUsage?.("enter-cube"),this.switchScene(e),this.committedAt=e,this.emit(),this.arrive(t,r,a),this.onViewChange?.()}goUp(){let e=this.parentId;if(e){this.go(e);return}this.commitQuiet();let t=this.doc.scenes[this.doc.rootId],n=t.id,r=Wt(),a={...ii("box",this.cubeStyle()),sceneId:t.id,size:[240,240,240],pos:[0,120,0]},i={...t,name:t.name===Ms?"untitled":t.name};this.switchScene(r),this.doc=Kl({rootId:r,scenes:{...this.doc.scenes,[t.id]:i,[r]:{id:r,name:Ms,elements:[a]}}}),this.state={...this.state,selectedIds:[a.id],tool:"selection"},this.commitQuiet(),this.emit(),this.arrive(n,"out"),this.onChange?.(),this.toast("The drawing is now a cube. Double-click it to go back inside")}goDown(){let t=this.selected.find(xt)?.sceneId??bs(this.doc,this.currentId)[0]?.id;t&&this.go(t)}freeSpot(e,t){let n=-1/0,r=1/0,a=-1/0;for(let i of e.elements)if(!vo(i))for(let s of tn(i))n=Math.max(n,s.x),r=Math.min(r,s.z),a=Math.max(a,s.z);return Number.isFinite(n)?[Math.round(n+80+t/2),t/2,Math.round((r+a)/2)]:[0,t/2,0]}addCube(e,t){let n=this.doc.scenes[e],r=Wt(),a=140,i={...ii("box",this.cubeStyle()),sceneId:r,size:[a,a,a],pos:this.freeSpot(n,a)};return this.doc={rootId:this.doc.rootId,scenes:{...this.doc.scenes,[e]:{...n,elements:[...n.elements,i]},[r]:{id:r,name:zu(this.doc,e,t),elements:[]}}},this.idMap=null,r}newChild(e=this.currentId,t="untitled"){if(!this.doc.scenes[e])return;this.commitQuiet();let n=this.currentId,r=this.addCube(e,t);this.switchScene(r),this.commitQuiet(),this.emit(),this.arrive(n,e===n?"in":"jump"),this.onChange?.()}openPath(e){let t=e.split(".").map(Ar).filter(Boolean);if(!t.length)return;let n=this.doc.scenes[this.doc.rootId];t.length>1&&t[0].toLowerCase()===n.name.toLowerCase()&&!bs(this.doc,n.id).some(s=>s.name.toLowerCase()===t[0].toLowerCase())&&t.shift();let r=v1(this.doc,t.join("."));if(r){this.go(r);return}this.commitQuiet();let a=this.currentId,i=this.doc.rootId;for(let s of t){let l=bs(this.doc,i).find(c=>c.name.toLowerCase()===s.toLowerCase());i=l?l.id:this.addCube(i,s)}this.switchScene(i),this.commitQuiet(),this.emit(),this.arrive(a,"jump"),this.onChange?.()}renameScene(e,t){let n=this.doc.scenes[e];if(!n)return;let r=zu(this.doc,ws(this.doc).get(e)??null,t,e);r!==n.name&&(this.commitQuiet(),this.doc={rootId:this.doc.rootId,scenes:{...this.doc.scenes,[e]:{...n,name:r}}},this.commitQuiet(),this.emit(),this.onChange?.())}deleteScene(e){let t=ws(this.doc).get(e),n=t?this.doc.scenes[t]:null;if(!n||!t)return;this.commitQuiet();let r=this.currentId,a=Yl(this.doc,r).includes(e);a&&this.switchScene(t);let i=new Set(n.elements.filter(l=>xt(l)&&l.sceneId===e).map(l=>l.id)),s=si(n.elements.filter(l=>!i.has(l.id)&&!(l.type==="text"&&l.containerId&&i.has(l.containerId))));this.doc=Kl({rootId:this.doc.rootId,scenes:{...this.doc.scenes,[t]:{...n,elements:s}}}),this.idMap=null,this.pruneSelection(),this.commitQuiet(),this.emit(),a&&this.arrive(r,"jump"),this.onChange?.()}nestSelection(){let e=Kn(this.selected,this.elements),t=e.filter(u=>!vo(u));if(!t.length)return;let n=new Set(e.map(u=>u.id)),r=new A(1/0,1/0,1/0),a=new A(-1/0,-1/0,-1/0);for(let u of t)for(let g of tn(u))r.min(g),a.max(g);let i=(r.x+a.x)/2,s=(r.z+a.z)/2,l=u=>Math.round(u*1e3)/1e3,c=[l(Math.max(80,(a.x-r.x)*1.15)),l(Math.max(80,(a.y-r.y)*1.15)),l(Math.max(80,(a.z-r.z)*1.15))],f=Wt(),d={...ii("box",this.cubeStyle()),sceneId:f,size:c,pos:[l(i),l(r.y+c[1]/2),l(s)]},p=new A(-i,-r.y,-s),h=new A,x=si(e.map(u=>Rr(u,h,null,1,p))),m=this.elements.filter(u=>!n.has(u.id)).map(u=>{if(!Dt(u))return u;let g=u.startBinding&&n.has(u.startBinding.elementId)?{elementId:d.id}:u.startBinding,y=u.endBinding&&n.has(u.endBinding.elementId)?{elementId:d.id}:u.endBinding;return g===u.startBinding&&y===u.endBinding?u:{...u,startBinding:g,endBinding:y}});this.commitQuiet();let I=zu(this.doc,this.currentId,"group");this.doc={rootId:this.doc.rootId,scenes:{...this.doc.scenes,[f]:{id:f,name:I,elements:x}}},this.state={...this.state,selectedIds:[d.id],tool:"selection",contextMenu:null},this.setElements([...m,d],!0)}adoptScenes(e){if(!Array.isArray(e)||!e.length)return;let t={...this.doc.scenes},n=!1;for(let r of e)!r||typeof r.id!="string"||t[r.id]||(t[r.id]={id:r.id,name:Ar(String(r.name??""))||"untitled",elements:si(li(r.elements??[]))},n=!0);n&&(this.doc={rootId:this.doc.rootId,scenes:t})}runCommand(e){e==="lookup"?(this.onUsage?.("lookup"),this.setState({dialog:"lookup",menuOpen:!1,contextMenu:null})):e==="up"?this.goUp():e==="down"&&this.goDown()}setTool(e){if(e==="image"){this.setState({tool:"selection",contextMenu:null,menuOpen:!1}),this.openImagePicker();return}let t={tool:e,contextMenu:null,menuOpen:!1};e!=="selection"&&e!=="hand"&&e!=="laser"&&(t.selectedIds=[]),this.setState(t)}setFlatMode(e){let t=(e?Rx:h1)[this.state.tool];this.setState(t?{flatMode:e,tool:t}:{flatMode:e})}shapeTool(e){return(this.state.flatMode?Rx[e]:void 0)??e}toolDone(){this.state.toolLocked||this.setState({tool:"selection"})}select(e){this.setState({selectedIds:ec(e,this.elements)})}selectAll(){this.setState({tool:"selection",selectedIds:this.elements.filter(e=>!vo(e)&&!e.locked).map(e=>e.id)})}applyStyle(e){this.state={...this.state,style:{...this.state.style,...e}};let t=new Set(Kn(this.selected,this.elements).map(r=>r.id));if(!t.size){this.emit();return}let n=this.elements.map(r=>{if(!t.has(r.id))return r;let a=r;for(let i of Object.keys(e))RF[i]?.(r)&&(a===r&&(a={...r}),a[i]=e[i]);return a!==r&&a.type==="text"&&(a=Sa(a)),a});this.setElements(n,!0)}updateElement(e,t,n=!0){this.setElements(this.elements.map(r=>r.id===e?{...r,...t}:r),n)}deleteSelected(){let e=new Set(Kn(this.selected,this.elements).map(t=>t.id));e.size&&this.setElements(this.elements.filter(t=>!e.has(t.id)),!0)}duplicateSelected(){let e=Kn(this.selected,this.elements);if(!e.length)return;let t=Jl(e,new A(xa,0,xa));this.state={...this.state,selectedIds:t.filter(n=>!vo(n)).map(n=>n.id)},this.setElements([...this.elements,...t],!0)}groupSelected(){let e=this.selected;if(e.length<2)return;let t=Wt(),n=new Set(e.map(r=>r.id));this.setElements(this.elements.map(r=>n.has(r.id)?{...r,groupIds:[...r.groupIds,t]}:r),!0)}ungroupSelected(){let e=new Set(this.selected.filter(t=>t.groupIds.length).map(t=>t.id));e.size&&this.setElements(this.elements.map(t=>e.has(t.id)?{...t,groupIds:t.groupIds.slice(0,-1)}:t),!0)}reorder(e){let t=new Set(Kn(this.selected,this.elements).map(a=>a.id));if(!t.size)return;let n=this.elements.filter(a=>t.has(a.id)),r=this.elements.filter(a=>!t.has(a.id));this.setElements(e==="front"?[...r,...n]:[...n,...r],!0)}nudge(e){let t=new Set(this.state.selectedIds);if(!t.size)return;let n=new A;this.setElements(this.elements.map(r=>t.has(r.id)?Rr(r,n,null,1,e):r),!0)}align(e,t){let n=this.selected;if(n.length<2)return;let r=c=>{let f=1/0,d=-1/0;for(let p of tn(c)){let h=p.getComponent(e);h<f&&(f=h),h>d&&(d=h)}return[f,d]},a=new Map(n.map(c=>[c.id,r(c)])),i=1/0,s=-1/0;for(let[c,f]of a.values())i=Math.min(i,c),s=Math.max(s,f);let l=new A;this.setElements(this.elements.map(c=>{let f=a.get(c.id);if(!f)return c;let d=t==="min"?i-f[0]:t==="max"?s-f[1]:(i+s)/2-(f[0]+f[1])/2;return Math.abs(d)<1e-6?c:Rr(c,l,null,1,new A().setComponent(e,d))}),!0)}setPosition(e,t){let n=this.selected[0];if(!n||!Number.isFinite(t))return;let r=[n.pos[0],n.pos[1],n.pos[2]];r[e]=t,this.updateElement(n.id,{pos:r})}setSize(e,t){let n=this.selected[0];if(!n||pn(n)||n.type==="text"||!(t>0)||en(n.type)&&e===1)return;let r=Gu(n,jt(n.rot),e,1,t,!0);this.setElements(this.elements.map(a=>a.id===n.id?r:a),!0)}setRotation(e,t){let n=this.selected[0];if(!n||!Number.isFinite(t))return;let r=new Ho().setFromQuaternion(jt(n.rot),"YXZ"),a=[r.x,r.y,r.z];a[e]=t*Math.PI/180,this.updateElement(n.id,{rot:ai(new Pt().setFromEuler(new Ho(a[0],a[1],a[2],"YXZ")))})}copy(){let e=Kn(this.selected,this.elements);if(!e.length)return null;let t={};for(let n of e)n.type==="image"&&this.files[n.fileId]&&(t[n.fileId]=this.files[n.fileId]);return this.clipboard=JSON.stringify({type:"cubidraw/clipboard",elements:e,files:t,scenes:Bx(this.doc,e)}),this.clipboard}paste(e,t){let n=e??this.clipboard;if(!n)return;let r=null;try{r=JSON.parse(n)}catch{r=null}if(r&&(r.type==="cubidraw/clipboard"||r.type==="cubidraw")&&Array.isArray(r.elements)){this.adoptScenes(r.scenes),this.insertElements(li(r.elements),r.files??{},t,t?"center":"offset");return}let a=n.trim();if(!a||a.length>5e3)return;let i=Sa({...jl(this.state.style,a),textAlign:"left"}),s=t??this.renderer?.viewCenterOnGround()??new A;i.pos=Xn(new A(s.x,s.y+i.size[1]/2+2,s.z)),this.state={...this.state,selectedIds:[i.id],tool:"selection"},this.setElements([...this.elements,i],!0)}insertElements(e,t,n,r){if(!e.length)return;let a=new A(xa,0,xa);if(r!=="offset"){let s=new A(1/0,1/0,1/0),l=new A(-1/0,-1/0,-1/0);for(let f of e)if(!vo(f))for(let d of tn(f))s.min(d),l.max(d);let c=n??this.renderer?.viewCenterOnGround()??new A;Number.isFinite(s.x)&&(a=new A(c.x-(s.x+l.x)/2,r==="ground"?c.y-s.y:0,c.z-(s.z+l.z)/2))}let i=Jl(e,a);this.files={...this.files,...t},this.state={...this.state,tool:"selection",selectedIds:i.filter(s=>!vo(s)).map(s=>s.id)},this.setElements([...this.elements,...i],!0)}async addImage(e,t){try{let n=await new Promise((p,h)=>{let x=new FileReader;x.onload=()=>p(x.result),x.onerror=()=>h(x.error),x.readAsDataURL(e)}),r=await new Promise((p,h)=>{let x=new Image;x.onload=()=>p(x),x.onerror=()=>h(new Error("Could not read that image")),x.src=n}),a=e.type||"image/png",i=Math.max(r.naturalWidth,r.naturalHeight);if(i>1600&&a!=="image/svg+xml"){let p=1600/i,h=document.createElement("canvas");h.width=Math.round(r.naturalWidth*p),h.height=Math.round(r.naturalHeight*p),h.getContext("2d").drawImage(r,0,0,h.width,h.height),a=a==="image/jpeg"?"image/jpeg":"image/png",n=h.toDataURL(a,.9)}let s=Wt(),l=r.naturalHeight/Math.max(1,r.naturalWidth),c=Math.min(320,Math.max(40,r.naturalWidth)),f=B1(this.state.style,s,c,c*l),d=t??this.renderer?.viewCenterOnGround()??new A;f.pos=Xn(new A(d.x,d.y+f.size[1]/2,d.z)),f.rot=ai(new Pt().setFromAxisAngle(new A(0,1,0),this.renderer?.cam.theta??0)),this.files={...this.files,[s]:{id:s,mimeType:a,dataURL:n}},this.state={...this.state,tool:"selection",selectedIds:[f.id]},this.setElements([...this.elements,f],!0)}catch(n){this.toast(n instanceof Error?n.message:"Could not add that image")}}serialize(){let e=this.doc,t=e.scenes[e.rootId],n=Object.values(e.scenes).filter(s=>s.id!==e.rootId),r={};for(let s of Object.values(e.scenes))for(let l of s.elements)l.type==="image"&&this.files[l.fileId]&&(r[l.fileId]=this.files[l.fileId]);let a=this.renderer?.getCamera(),i={type:"cubidraw",version:n.length?2:1,source:ql,elements:t.elements,appState:{viewBackgroundColor:this.state.viewBackgroundColor,gridOn:this.state.gridOn,camera:a},files:r};if(t.name!==Ms&&(i.name=t.name),n.length){i.rootId=e.rootId,i.currentId=this.currentId,i.scenes=n;let s={};for(let l of Object.keys(e.scenes))this.cameras[l]&&(s[l]=this.cameras[l]);a&&(s[this.currentId]=a),i.cameras=s}return i}docFromFile(e){let t=typeof e?.rootId=="string"&&e.rootId?e.rootId:Wt(),n={[t]:{id:t,name:Ar(String(e?.name??""))||Ms,elements:si(li(e?.elements??[]))}};for(let r of Array.isArray(e?.scenes)?e.scenes:[])!r||typeof r.id!="string"||n[r.id]||(n[r.id]={id:r.id,name:Ar(String(r.name??""))||"untitled",elements:si(li(Array.isArray(r.elements)?r.elements:[]))});return Kl({rootId:t,scenes:n})}loadScene(e,t={}){this.doc=this.docFromFile(e),this.currentId=typeof e?.currentId=="string"&&this.doc.scenes[e.currentId]?e.currentId:this.doc.rootId,this.cameras=e?.cameras&&typeof e.cameras=="object"?{...e.cameras}:{},this.files=e?.files&&typeof e.files=="object"?{...e.files}:{},this.idMap=null,this.committed=this.doc,this.committedAt=this.currentId,this.undoStack=[],this.redoStack=[],this.state={...this.state,selectedIds:[],editingTextId:null,pendingEraseIds:[],bindTargetId:null,multiPoint:!1,viewBackgroundColor:e?.appState?.viewBackgroundColor??"#ffffff",gridOn:e?.appState?.gridOn??!0},!t.keepCamera&&e?.appState?.camera&&this.renderer?.setCamera(e.appState.camera),this.emit()}replaceScene(e){this.commitQuiet();let t=this.docFromFile(e),n=t.scenes[this.currentId]?this.currentId:typeof e?.currentId=="string"&&t.scenes[e.currentId]?e.currentId:t.rootId;this.undoStack.push({before:this.committed,beforeAt:this.committedAt,after:t,afterAt:n}),this.redoStack=[],this.doc=t,this.committed=t,n!==this.currentId&&(this.currentId=n,this.state={...this.state,selectedIds:[]}),this.committedAt=n,this.idMap=null,this.files=e?.files&&typeof e.files=="object"?{...e.files}:{},this.pruneSelection(),this.state={...this.state,viewBackgroundColor:e?.appState?.viewBackgroundColor??this.state.viewBackgroundColor,gridOn:e?.appState?.gridOn??this.state.gridOn},this.emit()}resetScene(){this.state={...this.state,selectedIds:[],dialog:null,viewBackgroundColor:"#ffffff"},this.setElements([],!0)}addSelectionToLibrary(){let e=Kn(this.selected,this.elements);if(!e.length||!this.renderer)return;let t={};for(let i of e)i.type==="image"&&this.files[i.fileId]&&(t[i.fileId]=this.files[i.fileId]);let n=this.renderer.thumbnail(new Set(e.map(i=>i.id))),r=Bx(this.doc,e);for(let i of r)for(let s of i.elements)s.type==="image"&&this.files[s.fileId]&&(t[s.fileId]=this.files[s.fileId]);let a={id:Wt(),name:`Item ${this.library.length+1}`,elements:e,files:t,thumb:n,scenes:r};this.library=[a,...this.library],this.setState({libraryOpen:!0}),this.onLibraryChange?.()}insertLibraryItem(e){this.adoptScenes(e.scenes),this.insertElements(li(e.elements),e.files??{},void 0,"ground")}removeLibraryItem(e){this.library=this.library.filter(t=>t.id!==e),this.emit(),this.onLibraryChange?.()}setLibrary(e){this.library=Array.isArray(e)?e:[],this.emit()}toast(e){window.clearTimeout(this.toastTimer),this.setState({toast:e}),this.toastTimer=window.setTimeout(()=>this.setState({toast:null}),2600)}toggleTheme(){this.setState({theme:this.state.theme==="light"?"dark":"light"})}},PF={...Fx};function li(o){let e=[],t=new Set(["box","diamond","ellipsoid","cylinder","rectangle","rhombus","ellipse","arrow","line","freedraw","text","image"]),n=(r,a)=>Array.isArray(r)&&r.length>=3&&r.every(i=>Number.isFinite(i))?[r[0],r[1],r[2]]:a;for(let r of o){if(!r||typeof r!="object")continue;let a=r;if(typeof a.type!="string"||!t.has(a.type))continue;let i=Array.isArray(a.rot)&&a.rot.length===4&&a.rot.every(l=>Number.isFinite(l))?a.rot:[0,0,0,1],s={...a,id:typeof a.id=="string"?a.id:Wt(),pos:n(a.pos,[0,0,0]),rot:i,size:n(a.size,[0,0,0]),strokeColor:typeof a.strokeColor=="string"?a.strokeColor:PF.strokeColor,backgroundColor:typeof a.backgroundColor=="string"?a.backgroundColor:"transparent",fillStyle:a.fillStyle??"hachure",strokeWidth:Number.isFinite(a.strokeWidth)?a.strokeWidth:2,strokeStyle:a.strokeStyle??"solid",roughness:Number.isFinite(a.roughness)?a.roughness:1,round:!!a.round,opacity:Number.isFinite(a.opacity)?a.opacity:100,seed:Number.isFinite(a.seed)?a.seed:Math.floor(Math.random()*2**31),groupIds:Array.isArray(a.groupIds)?a.groupIds:[],locked:!!a.locked};if(!(pn(s)&&(s.points=(Array.isArray(a.points)?a.points:[]).map(l=>n(l,[0,0,0])),!s.points.length))){if(Dt(s)&&(s.startBinding=s.startBinding??null,s.endBinding=s.endBinding??null,s.startArrowhead=s.startArrowhead??null,s.endArrowhead=s.endArrowhead??null),s.type==="text"){s.text=typeof a.text=="string"?a.text:"",s.fontSize=Number.isFinite(a.fontSize)?a.fontSize:20,s.fontFamily=a.fontFamily===2||a.fontFamily===3?a.fontFamily:1,s.textAlign=a.textAlign==="left"||a.textAlign==="right"?a.textAlign:"center",s.containerId=typeof a.containerId=="string"?a.containerId:null,s.billboard=a.billboard!==!1,e.push(Sa(s));continue}if(s.type==="image"){if(typeof a.fileId!="string")continue;s.billboard=!!a.billboard}e.push(s)}}return e}var V1=()=>window.goatcounter,H1=new Set,G1=[],$x=!1,W1=()=>$x;function q1(o){if(o!=="web"||location.hostname!==Nu.host)return;let e=navigator;if(e.doNotTrack==="1"||e.globalPrivacyControl)return;$x=!0,window.goatcounter={path:()=>location.pathname};let t=document.createElement("script");t.async=!0,t.src=Nu.script,t.dataset.goatcounter=Nu.endpoint,t.onload=()=>{for(let n of G1.splice(0))X1(n)},document.head.appendChild(t)}function X1(o){V1()?.count?.({path:`use-${o}`,title:`Used: ${o}`,event:!0})}function Y1(o){!$x||H1.has(o)||(H1.add(o),V1()?.count?X1(o):G1.push(o))}var K1="cubidraw:scene",Z1="cubidraw:prefs",$1="cubidraw:library";function Q1(o,e){let t=0,n=()=>{window.clearTimeout(t),t=window.setTimeout(o,e)};return n.flush=()=>{window.clearTimeout(t),o()},n}function ci(o){if(!o.trim())return{elements:[]};try{let e=JSON.parse(o);if(e&&typeof e=="object"&&Array.isArray(e.elements))return e}catch{}return null}function j1(o){let e="";for(let t=0;t<o.length;t+=32768)e+=String.fromCharCode(...o.subarray(t,t+32768));return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function DF(o){let e=atob(o.replace(/-/g,"+").replace(/_/g,"/")),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}async function J1(o,e){let t=new Blob([o]).stream().pipeThrough(e);return new Uint8Array(await new Response(t).arrayBuffer())}async function e_(o){let e=new TextEncoder().encode(JSON.stringify(o)),t;return"CompressionStream"in window?t="z"+j1(await J1(e,new CompressionStream("deflate-raw"))):t="j"+j1(e),`${location.origin}${location.pathname}#scene=${t}`}async function kF(){let o=/[#&]scene=([A-Za-z0-9_-]+)/.exec(location.hash);if(!o)return null;try{let e=o[1][0],t=DF(o[1].slice(1));return e==="z"&&(t=await J1(t,new DecompressionStream("deflate-raw"))),ci(new TextDecoder().decode(t))}catch{return null}}function LF(o,e){let t=URL.createObjectURL(e),n=document.createElement("a");n.href=t,n.download=o,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),4e3)}function BF(o,e){let t={get(s){try{return localStorage.getItem(s)}catch{return null}},set(s,l){try{return localStorage.setItem(s,l),!0}catch{return!1}}},n=null,r=window.claude,a=!1,i=Q1(()=>{!t.set(K1,JSON.stringify(o.serialize()))&&!a&&o.elements.length&&(a=!0,o.toast('This drawing is too big to autosave here. Use "Save to file".'))},500);return{kind:e?"sandbox":"web",canShareLink:!e,canSaveFiles:()=>!e||!!n,sceneFileName:()=>e?`drawing.${Lu}.json`:`drawing.${Lu}`,async saveFile(s,l){if(e){if(!n)return!1;try{return await n.save({filename:s,data:l}),!0}catch{return!1}}return LF(s,l),!0},async start(){try{let c=JSON.parse(t.get(Z1)??"{}");(c.theme==="dark"||c.theme==="light")&&o.setState({theme:c.theme});let f=JSON.parse(t.get($1)??"[]");Array.isArray(f)&&o.setLibrary(f)}catch{}let s=ci(t.get(K1)??""),l=e?null:await kF();if(l){let c=()=>{o.loadScene(l),history.replaceState(null,"",location.pathname+location.search),i()};s?.elements?.length?(o.loadScene(s),o.confirm({title:"Open shared drawing?",message:"This link carries a drawing. Opening it replaces the drawing saved in this browser.",confirmLabel:"Open shared drawing",onConfirm:c,onCancel:()=>history.replaceState(null,"",location.pathname+location.search)})):c()}else s&&o.loadScene(s);if(o.onChange=i,o.onViewChange=i,o.onPrefChange=()=>t.set(Z1,JSON.stringify({theme:o.state.theme})),o.onLibraryChange=()=>{t.set($1,JSON.stringify(o.library))||o.toast("The library is too big to keep in this browser")},o.renderer&&(o.renderer.onCameraChange=i),window.addEventListener("pagehide",()=>i.flush()),e&&r){r.use?.("downloads").then(c=>{n=c??null}).catch(()=>{});try{r.hot?.snapshot?.(()=>({scene:JSON.stringify(o.serialize())}));let c=f=>{let d=f?.scene,p=typeof d=="string"?ci(d):null;p?.elements?.length&&o.loadScene(p)};r.hot?.ready?r.hot.ready(c):c(r.hot?.data)}catch{}}}}}function NF(o,e){let t="",n=null,r=Q1(()=>{let a=JSON.stringify(o.serialize(),null,2)+`
`;a!==t&&(t=a,e.postMessage({type:"change",text:a}))},250);return window.addEventListener("message",a=>{let i=a.data;if(!(!i||typeof i!="object")){if(typeof i.text=="string"&&(i.text=i.text.replace(/\r\n/g,`
`)),i.type==="init"){t=i.text??"";let s=ci(t);s?o.loadScene(s):o.toast("This file is not a Cubidraw drawing"),(i.theme==="dark"||i.theme==="light")&&o.setState({theme:i.theme}),Array.isArray(i.library)&&o.setLibrary(i.library),o.onChange=r,o.onPrefChange=()=>e.postMessage({type:"prefs",theme:o.state.theme}),o.onLibraryChange=()=>e.postMessage({type:"library",items:o.library}),n?.()}else if(i.type==="command"&&typeof i.name=="string")o.runCommand(i.name);else if(i.type==="update"){let s=i.text??"";if(s===t)return;t=s;let l=ci(s);l&&o.replaceScene(l)}}}),window.addEventListener("blur",()=>r.flush()),{kind:"vscode",canShareLink:!1,canSaveFiles:()=>!0,sceneFileName:()=>`drawing.${Lu}`,async saveFile(a,i){let s=new Uint8Array(await i.arrayBuffer());return e.postMessage({type:"save-file",name:a,base64:btoa(Array.from(s,l=>String.fromCharCode(l)).join(""))}),!0},start(){return new Promise(a=>{n=a,e.postMessage({type:"ready"})})}}}function t_(o){let e=window;return typeof e.acquireVsCodeApi=="function"?NF(o,e.acquireVsCodeApi()):BF(o,!!e.claude)}var er=At(Nn(),1);function Pr(o,e,t){let n=o.origin.clone().sub(e),r=o.direction.dot(t),a=t.dot(t),i=o.direction.dot(n),s=t.dot(n),l=a-r*r;return Math.abs(l)<1e-6?null:(s-r*i)/l}function Go(o,e,t,n,r={}){let a=o.ray(t,n),i=new Map(e.map(x=>[x.id,x])),s=new A,l=new A,c=new Pt,f=null,d=1/0,p=a.direction.dot(o.forward),h=x=>o.height/2/(Math.tan(o.camera.fov*Math.PI/360)*Math.max(o.camera.near,x*p));for(let x=0;x<e.length;x++){let m=e[x];if(r.exclude?.has(m.id)||r.shapesOnly&&!ut(m))continue;let I=o.pose(m);c.copy(I.quat).invert(),s.copy(a.origin).sub(I.pos).applyQuaternion(c),l.copy(a.direction).applyQuaternion(c);let u=-1,g=null,y=0;if(ut(m)&&ri(m.type)){if(Math.abs(l.y)<1e-6)continue;let v=-s.y/l.y;if(v<=0)continue;let S=Gx(m.type,[m.size[0]/2,0,m.size[2]/2],s.x+l.x*v,s.z+l.z*v),b=8/h(v);if(m.backgroundColor==="transparent"&&!r.flatInterior?Math.abs(S)>b:S>b*.4)continue;u=v,g=new A(0,l.y>0?-1:1,0).applyQuaternion(I.quat),y=.02+x*1e-4}else if(ut(m)){let v=Vu(m.type,[Math.max(.01,m.size[0]/2),Math.max(.01,m.size[1]/2),Math.max(.01,m.size[2]/2)],[s.x,s.y,s.z],[l.x,l.y,l.z]);if(!v)continue;u=v.t,g=new A(v.n[0],v.n[1],v.n[2]).applyQuaternion(I.quat)}else if(pn(m)){let v=Ql(m),S=Math.max(9,5+m.strokeWidth),b=1/0;for(let E=0;E+5<v.length||v.length===3&&E===0;E+=3){let T=v[E],w=v[E+1],_=v[E+2],R=v.length===3,P=R?0:v[E+3]-T,N=R?0:v[E+4]-w,O=R?0:v[E+5]-_,Z=s.x-T,W=s.y-w,j=s.z-_,H=l.x*P+l.y*N+l.z*O,re=P*P+N*N+O*O,se=l.x*Z+l.y*W+l.z*j,Se=P*Z+N*W+O*j,Fe=re-H*H,Ke=Fe>1e-9?(Se-H*se)/Fe:0;Ke=Math.min(1,Math.max(0,Ke));let K=H*Ke-se;if(K<=0){if(R)break;continue}let oe=Math.hypot(Z+l.x*K-P*Ke,W+l.y*K-N*Ke,j+l.z*K-O*Ke),ye=h(K);if(oe*ye<=S+m.strokeWidth*ye/2&&K<b&&(b=K),R)break}if(b===1/0)continue;u=b,y=4}else{if(Math.abs(l.z)<1e-6)continue;let v=-s.z/l.z;if(v<=0)continue;let S=s.x+l.x*v,b=s.y+l.y*v,E=3;if(Math.abs(S)>m.size[0]/2+E||Math.abs(b)>m.size[1]/2+E)continue;u=v,g=new A(0,0,l.z<0?1:-1).applyQuaternion(I.quat),y=1}if(u-y<d){let v=m;if(m.type==="text"&&m.containerId&&!r.rawLabels&&(v=i.get(m.containerId)??m),r.exclude?.has(v.id))continue;d=u-y,f={el:v,t:u,point:a.origin.clone().addScaledVector(a.direction,u),normal:g}}}return f}function qu(o,e=""){let t=new A(1/0,1/0,1/0),n=new A(-1/0,-1/0,-1/0);for(let r of o)t.min(r),n.max(r);return{id:e,min:t,max:n}}function OF(o,e,t,n,r){if(o===1)return{a:new A((t.x+n.x)/2,e,(t.z+n.z)/2),b:new A((r.min.x+r.max.x)/2,e,(r.min.z+r.max.z)/2)};let a=Math.min(t.y,r.min.y);return o===0?{a:new A(e,a,Math.min(t.z,r.min.z)),b:new A(e,a,Math.max(n.z,r.max.z))}:{a:new A(Math.min(t.x,r.min.x),a,e),b:new A(Math.max(n.x,r.max.x),a,e)}}function tc(o,e,t,n,r){let a=new A,i=[],s=(p,h)=>[p,(p+h)/2,h];for(let p of n){let h=s(o.getComponent(p),e.getComponent(p)),x=r,m=0,I=!1;for(let u of t){let g=s(u.min.getComponent(p),u.max.getComponent(p));for(let y=0;y<3;y++)for(let v=0;v<3;v++){if(y===1!=(v===1))continue;let S=g[v]-h[y];Math.abs(S)<=x&&(x=Math.abs(S),m=S,I=!0)}}I&&(a.setComponent(p,m),i.push(p))}let l=[],c=o.clone().add(a),f=e.clone().add(a),d=new Set;for(let p of i){let h=s(c.getComponent(p),f.getComponent(p)),x=t.slice().sort((m,I)=>o_(c,f,m)-o_(c,f,I));for(let m of x){let I=s(m.min.getComponent(p),m.max.getComponent(p));for(let u=0;u<3;u++)for(let g=0;g<3;g++){if(u===1!=(g===1)||Math.abs(I[g]-h[u])>.02)continue;let y=`${p}:${Math.round(I[g]*10)}`;d.has(y)||l.length>=6||(d.add(y),l.push(OF(p,I[g],c,f,m)))}}}return{shift:a,guides:l}}function o_(o,e,t){let n=Math.max(0,t.min.x-e.x,o.x-t.max.x),r=Math.max(0,t.min.y-e.y,o.y-t.max.y),a=Math.max(0,t.min.z-e.z,o.z-t.max.z);return n+r+a}function oc(o,e,t,n){let r=0,a=null;for(let i=0;i<8;i++){let s=r,l=null;for(let c of n)o<c.min.x||o>c.max.x||e<c.min.z||e>c.max.z||c.min.y<r+Math.max(t,1)-.01&&c.max.y>r+.01&&c.max.y>s&&(s=c.max.y,l=c.id);if(!l)break;r=s,a=l}return{y:r,support:a}}function Xu(o,e,t){let n=new A;for(let r=0;r<4;r++){let a=!1;for(let i of t){let s=o.x+n.x,l=e.x+n.x,c=o.z+n.z,f=e.z+n.z;if(e.y<=i.min.y+.01||o.y>=i.max.y-.01)continue;let d=Math.min(l-i.min.x,i.max.x-s),p=Math.min(f-i.min.z,i.max.z-c);d<=.01||p<=.01||(d<p?n.x+=s+l<i.min.x+i.max.x?-d:d:n.z+=c+f<i.min.z+i.max.z?-p:p,a=!0)}if(!a)break}return n}var Qt=new A(0,1,0),Yu=new A;function Ku(o){let e=o;return!e||!e.tagName?!1:e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"||e.isContentEditable}var on=o=>Math.round(o/xa)*xa,Zu=class{constructor(e,t,n){this.ed=e;this.r=t;this.host=n;this.handles=[];this.frame=null;this.drag=null;this.multi=null;this.hoverBind=null;this.hover=null;this.guides=[];this.supportId=null;this.lastTool="";this.px=-1;this.py=-1;this.inside=!1;this.spaceDown=!1;this.lastDown={t:0,x:0,y:0};this.quietUntil=0;this.laser=[];this.laserRaf=0;this.textarea=null;this.textEdit=null;this.off=[];this.onEditorChange=()=>{this.multi&&this.ed.state.tool!==this.multi.tool&&this.finishLinear(this.multi.id,!0),this.ed.state.tool!==this.lastTool&&(this.lastTool=this.ed.state.tool,this.hover=null,this.guides=[]),this.r.sync(this.ed.elements,this.ed.state,this.ed.files,this.ed.doc),this.setCursor()};this.onDown=e=>{let{x:t,y:n}=this.pos(e);this.px=t,this.py=n,this.inside=!0;let r=performance.now(),a=r-this.lastDown.t<380&&Math.hypot(t-this.lastDown.x,n-this.lastDown.y)<6;this.lastDown={t:r,x:t,y:n};let i=document.activeElement;if(i instanceof HTMLElement&&i!==this.textarea&&i!==document.body&&i.blur(),this.textarea){this.finishText();return}let s=this.ed.state;(s.contextMenu||s.menuOpen)&&this.ed.setState({contextMenu:null,menuOpen:!1});try{this.host.setPointerCapture(e.pointerId)}catch{}if(e.button===2){this.drag={kind:"orbit",x:t,y:n,cx:e.clientX,cy:e.clientY,moved:!1};return}if(e.button===1||this.spaceDown||s.tool==="hand"){e.preventDefault(),this.drag={kind:"pan",x:t,y:n},this.setCursor();return}if(e.button===0)switch(this.multi&&!UF(s.tool)&&this.finishLinear(this.multi.id,!0),s.tool){case"selection":this.selectionDown(e,t,n);break;case"box":case"diamond":case"ellipsoid":case"cylinder":case"rectangle":case"rhombus":case"ellipse":this.shapeDown(s.tool,t,n,e);break;case"arrow":case"line":this.linearDown(s.tool,e,t,n,a);break;case"freedraw":this.freedrawDown(t,n);break;case"text":this.textDown(t,n);break;case"image":this.ed.openImagePicker();break;case"eraser":this.drag={kind:"erase",ids:new Set},this.eraseAt(t,n);break;case"laser":this.drag={kind:"laser"},this.addLaser(t,n);break;case"portal":this.shapeDown("box",t,n,e,!0);break}};this.onMove=e=>{let{x:t,y:n}=this.pos(e),r=this.drag;if(this.inside=!0,!r){this.px=t,this.py=n,this.multi?this.linearUpdate(this.multi.id,t,n,e):this.updateHover(t,n,e);return}switch(r.kind){case"pan":this.r.pan(t-r.x,n-r.y),r.x=t,r.y=n;break;case"orbit":!r.moved&&Math.hypot(e.clientX-r.cx,e.clientY-r.cy)>4&&(r.moved=!0),r.moved&&this.r.orbit(t-r.x,n-r.y),r.x=t,r.y=n;break;case"marquee":r.x1=t,r.y1=n,this.marqueeSelect(r);break;case"move":this.moveDrag(r,t,n,e);break;case"handle":this.handleDrag(r,t,n,e);break;case"create":this.shapeDrag(r,t,n,e);break;case"linear":!r.moved&&Math.hypot(t-r.x0,n-r.y0)>6&&(r.moved=!0),r.moved&&this.linearUpdate(r.id,t,n,e);break;case"freedraw":this.freedrawDrag(r,t,n);break;case"erase":this.eraseAt(t,n);break;case"laser":this.addLaser(t,n);break}this.px=t,this.py=n};this.onUp=e=>{let t=this.drag;this.drag=null,this.guides=[],this.supportId=null,this.multi||(this.hover=null);try{this.host.releasePointerCapture(e.pointerId)}catch{}if(t){switch(t.kind){case"orbit":t.moved||this.openContextMenu(e);break;case"marquee":this.r.requestRender();break;case"move":t.moved?this.ed.commit():!e.shiftKey&&t.wasSelected&&this.ed.state.selectedIds.length>1&&this.ed.select([t.clicked]);break;case"handle":this.ed.state.bindTargetId&&this.ed.setState({bindTargetId:null}),t.changed&&this.ed.commit();break;case"create":{if(!t.added)break;let n=this.ed.byId(t.el.id);if(!n||n.size[0]<2||n.size[2]<2){this.ed.setElements(this.ed.elements.filter(r=>r.id!==t.el.id));break}this.ed.commit(),this.ed.state.toolLocked||this.ed.setState({tool:"selection",selectedIds:[n.id]});break}case"linear":t.moved?this.finishLinear(t.id,!1):(this.multi={id:t.id,tool:this.ed.state.tool},this.ed.setState({multiPoint:!0}));break;case"freedraw":{this.ed.byId(t.id)&&this.ed.commit();break}case"erase":{let n=new Set(t.ids);for(let r of this.ed.elements)r.type==="text"&&r.containerId&&n.has(r.containerId)&&n.add(r.id);this.ed.state={...this.ed.state,pendingEraseIds:[]},n.size?this.ed.setElements(this.ed.elements.filter(r=>!n.has(r.id)),!0):this.ed.setState({});break}}this.setCursor(),this.r.requestRender()}};this.laserTick=()=>{let e=performance.now();for(;this.laser.length&&e-this.laser[0].t>900;)this.laser.shift();this.r.requestRender(),this.laserRaf=this.laser.length?requestAnimationFrame(this.laserTick):0};this.startTextEdit=(e,t)=>{this.finishText();let n=this.ed.byId(e);if(!n||n.type!=="text")return;let r=document.createElement("textarea");r.className="cd-text-editor",r.value=n.text,r.spellcheck=!1,r.wrap="off",r.dir="auto",this.host.appendChild(r),this.textarea=r,this.textEdit={id:e,isNew:t,bottom:n.containerId?null:n.pos[1]-n.size[1]/2},this.ed.setState({editingTextId:e,selectedIds:[]});for(let a of["pointerdown","pointermove","pointerup","dblclick","wheel"])r.addEventListener(a,i=>i.stopPropagation());r.addEventListener("input",()=>{let a=this.ed.byId(e),i=this.textEdit;if(!a||a.type!=="text"||!i)return;let s=Sa({...a,text:r.value});i.bottom!==null&&(s.pos=[a.pos[0],Math.round((i.bottom+s.size[1]/2)*1e3)/1e3,a.pos[2]]),this.replace(s),this.placeTextarea()}),r.addEventListener("keydown",a=>{a.stopPropagation(),(a.key==="Escape"||a.key==="Enter"&&(a.metaKey||a.ctrlKey))&&(a.preventDefault(),this.finishText())}),r.addEventListener("blur",()=>this.finishText()),this.placeTextarea(),requestAnimationFrame(()=>{this.textarea===r&&(r.focus(),t||r.select())})};this.placeTextarea=()=>{let e=this.textarea,t=this.textEdit;if(!e||!t)return;let n=this.ed.byId(t.id);if(!n||n.type!=="text")return;let r=this.r.pose(n),a=this.r.project(r.pos),i=this.r.pxPerUnit(r.pos),s=Math.max(4,n.fontSize*i),l=e.style;l.display=a.visible?"block":"none",l.font=`${s}px ${Bu[n.fontFamily]}`,l.lineHeight=String(_s),l.color=ni(n.strokeColor,this.ed.state.theme),l.textAlign=n.textAlign,l.padding=`0 ${s*.6}px`,l.width=`${n.size[0]*i+s*1.2+2}px`,l.height=`${Math.max(n.size[1]*i,s*_s)+2}px`,l.left=`${a.x}px`,l.top=`${a.y}px`};this.onDblClick=e=>{if(performance.now()<this.quietUntil||this.textarea||this.ed.state.tool!=="selection")return;let{x:t,y:n}=this.pos(e),r=Go(this.r,this.ed.elements,t,n,{rawLabels:!0,flatInterior:!0});if(!r){this.newTextAt(t,n);return}r.el.type==="text"?this.startTextEdit(r.el.id,!1):xt(r.el)?this.ed.go(r.el.sceneId):(ut(r.el)||r.el.type==="arrow")&&this.editLabel(r.el)};this.onWheel=e=>{e.preventDefault();let{x:t,y:n}=this.pos(e),r=e.deltaX,a=e.deltaY;e.deltaMode===1&&(r*=16,a*=16),e.ctrlKey||e.metaKey?this.r.setZoom(this.r.cam.zoom*Math.exp(-Math.max(-80,Math.min(80,a))*.012),t,n):e.altKey?this.r.orbit(-r,-a):e.shiftKey&&!r?this.r.pan(-a,0):this.r.pan(-r,-a),this.multi?this.linearUpdate(this.multi.id,t,n,e):this.drag||this.updateHover(t,n,e)};this.onDrop=async e=>{e.preventDefault();let t=[...e.dataTransfer?.files??[]],{x:n,y:r}=this.pos(e),a=this.groundPoint(n,r)??void 0;for(let i of t)if(i.type.startsWith("image/"))await this.ed.addImage(i,a);else if(/\.(cubidraw|json)$/i.test(i.name))try{let s=JSON.parse(await i.text());if(!Array.isArray(s?.elements))throw new Error("bad file");this.ed.replaceScene({...s,elements:li(s.elements)}),this.ed.toast(`Opened ${i.name}`)}catch{this.ed.toast("That file is not a Cubidraw drawing")}};this.onCopy=e=>{if(Ku(document.activeElement))return;let t=this.ed.copy();t&&(e.clipboardData?.setData("text/plain",t),e.preventDefault())};this.onCut=e=>{if(Ku(document.activeElement))return;let t=this.ed.copy();t&&(e.clipboardData?.setData("text/plain",t),e.preventDefault(),this.ed.deleteSelected())};this.onPaste=e=>{if(Ku(document.activeElement))return;e.preventDefault();let t=[...e.clipboardData?.files??[]].find(n=>n.type.startsWith("image/"));if(t){this.ed.addImage(t,this.pointerGround());return}this.ed.paste(e.clipboardData?.getData("text/plain")||null,this.pointerGround())};this.onKeyUp=e=>{e.key===" "&&(this.spaceDown=!1,this.setCursor())};this.onKeyDown=e=>{let t=this.ed,n=e.metaKey||e.ctrlKey,r=e.key.length===1?e.key.toLowerCase():e.key;if(n&&!e.shiftKey&&!e.altKey&&r==="l"){e.preventDefault(),t.confirmRequest||t.runCommand("lookup");return}if(Ku(e.target))return;if(t.confirmRequest){r==="Escape"&&t.closeConfirm(!1);return}if(t.state.dialog){r==="Escape"&&t.setState({dialog:null});return}if(r===" "){this.spaceDown=!0,this.setCursor(),e.preventDefault();return}if(n){let i=!0;r==="z"?e.shiftKey?t.undoRedo("redo"):t.undoRedo("undo"):r==="y"?t.undoRedo("redo"):r==="a"?t.selectAll():r==="d"?t.duplicateSelected():r==="g"?e.shiftKey?t.ungroupSelected():t.groupSelected():r==="="||r==="+"?this.r.setZoom(this.r.cam.zoom*1.2):r==="-"?this.r.setZoom(this.r.cam.zoom/1.2):r==="0"?this.r.setZoom(1):r==="'"?t.setState({gridOn:!t.state.gridOn}):r==="s"&&t.fileKeys?t.saveSceneFile():r==="o"&&t.fileKeys?t.openScenePicker():r==="e"&&e.shiftKey?t.setState({dialog:"export"}):r==="ArrowUp"&&e.shiftKey?t.goUp():r==="ArrowDown"&&e.shiftKey?t.goDown():i=!1,i&&e.preventDefault();return}if(r==="Escape"){this.multi?this.finishLinear(this.multi.id,!0):t.state.contextMenu||t.state.menuOpen?t.setState({contextMenu:null,menuOpen:!1}):t.state.selectedIds.length?t.setState({selectedIds:[]}):t.state.tool!=="selection"&&t.setTool("selection");return}if(r==="Enter"){if(this.multi){this.finishLinear(this.multi.id,!0);return}let i=t.selected;i.length===1&&(e.preventDefault(),i[0].type==="text"?this.startTextEdit(i[0].id,!1):xt(i[0])?t.go(i[0].sceneId):(ut(i[0])||i[0].type==="arrow")&&this.editLabel(i[0]));return}if(r==="Delete"||r==="Backspace"){e.preventDefault(),t.deleteSelected();return}if(r.startsWith("Arrow")||r==="PageUp"||r==="PageDown"){if(!t.state.selectedIds.length)return;e.preventDefault();let i=e.shiftKey?10:1,s=this.r.camera.matrixWorld.elements,l=Math.abs(s[0])>=Math.abs(s[2])?new A(Math.sign(s[0])||1,0,0):new A(0,0,Math.sign(s[2])||1),c=Qt.clone().cross(l),f=new A;r==="ArrowLeft"?f.copy(l).multiplyScalar(-i):r==="ArrowRight"?f.copy(l).multiplyScalar(i):r==="PageUp"||r==="ArrowUp"&&e.altKey?f.set(0,i,0):r==="PageDown"||r==="ArrowDown"&&e.altKey?f.set(0,-i,0):r==="ArrowUp"?f.copy(c).multiplyScalar(i):f.copy(c).multiplyScalar(-i),t.nudge(f);return}if(e.altKey&&e.shiftKey&&e.code==="KeyD"){e.preventDefault(),t.toggleTheme();return}if(e.altKey&&e.code==="KeyS"){e.preventDefault(),t.setState({objectSnap:!t.state.objectSnap}),t.toast(t.state.objectSnap?"Snapping to objects is on":"Snapping to objects is off");return}if(e.altKey)return;if(r==="?"){t.setState({dialog:"help"});return}if(e.shiftKey&&e.code==="Digit1"){this.r.zoomToFit();return}if(e.shiftKey&&e.code==="Digit2"){let i=t.selected;i.length&&this.r.zoomToFit(i);return}if(e.shiftKey)return;if(r==="q"){t.setState({toolLocked:!t.state.toolLocked});return}if(r==="f"){t.setFlatMode(!t.state.flatMode);return}if(r==="Home"){this.r.resetView();return}let a=x1[r];a&&(e.preventDefault(),t.setTool(t.shapeTool(a)))};this.paint=e=>{let t=this.ed.state,n=t.theme==="dark",r=n?"#3bc9db":m1,a=n?"#1b1b1f":"#ffffff";if(this.handles=[],this.frame=null,e.lineJoin="round",e.lineCap="round",t.bindTargetId){let l=this.ed.byId(t.bindTargetId),c=l&&this.frameOf([l]);c&&(e.strokeStyle=r,e.globalAlpha=.55,e.lineWidth=3,this.strokeBox(e,c,5),e.globalAlpha=1)}if(this.supportId&&this.supportId!==t.bindTargetId){let l=this.ed.byId(this.supportId),c=l&&this.frameOf([l]);c&&(e.strokeStyle=r,e.globalAlpha=.55,e.lineWidth=3,this.strokeBox(e,c,5),e.globalAlpha=1)}let i=t.editingTextId||t.tool!=="selection"?[]:this.ed.selected;if(i.length){let l=i.length===1?i[0]:null;if(e.strokeStyle=r,e.lineWidth=1,!l){e.globalAlpha=.55;for(let d of i){let p=this.frameOf([d]);p&&this.strokeBox(e,p)}e.globalAlpha=1,e.setLineDash([5,4])}let c=this.frameOf(i);if(this.frame=c,l&&Dt(l)||this.strokeBox(e,c,l?0:6),e.setLineDash([]),this.dropCue(e,c),l&&l.type==="arrow"){e.save(),e.globalAlpha=.5,e.lineWidth=2,e.setLineDash([2,5]);for(let d of[l.startBinding,l.endBinding]){let p=d&&this.ed.byId(d.elementId),h=p&&this.frameOf([p]);h&&this.strokeBox(e,h,4)}e.restore()}let f=this.drag;if(!f||f.kind==="handle"){let d=l?c:{c:c.c,q:c.q,h:c.h.clone().addScalar(6/this.r.pxPerUnit(c.c))};this.handles=this.buildHandles(i,d),l||(this.frame=d),this.drawHandles(e,r,a)}}let s=this.drag;if(s?.kind==="marquee"){let l=Math.min(s.x0,s.x1),c=Math.min(s.y0,s.y1),f=Math.abs(s.x1-s.x0),d=Math.abs(s.y1-s.y0);e.fillStyle=r,e.globalAlpha=.08,e.fillRect(l,c,f,d),e.globalAlpha=1,e.strokeStyle=r,e.lineWidth=1,e.strokeRect(l+.5,c+.5,f,d)}if(this.laser.length>1){let l=performance.now();for(let c=1;c<this.laser.length;c++){let f=this.laser[c-1],d=this.laser[c],p=1-(l-d.t)/900;p<=0||(e.strokeStyle="#ff3b30",e.globalAlpha=p,e.lineWidth=1.5+4.5*p,e.beginPath(),e.moveTo(f.x,f.y),e.lineTo(d.x,d.y),e.stroke())}e.globalAlpha=1}this.paintGuides(e),this.paintHover(e,r,a)};let r=(a,i,s,l)=>{a.addEventListener(i,s,l),this.off.push(()=>a.removeEventListener(i,s,l))};r(n,"pointerdown",this.onDown),r(n,"pointermove",this.onMove),r(n,"pointerup",this.onUp),r(n,"pointercancel",this.onUp),r(n,"pointerleave",()=>{this.inside=!1,!this.drag&&!this.multi&&this.hover&&(this.hover=null,this.r.requestOverlay())}),r(n,"dblclick",this.onDblClick),r(n,"wheel",this.onWheel,{passive:!1}),r(n,"contextmenu",a=>a.preventDefault()),r(n,"dragover",a=>a.preventDefault()),r(n,"drop",this.onDrop),r(window,"keydown",this.onKeyDown),r(window,"keyup",this.onKeyUp),r(window,"blur",()=>{this.spaceDown=!1,this.setCursor()}),r(document,"copy",this.onCopy),r(document,"cut",this.onCut),r(document,"paste",this.onPaste),t.overlayPainter=this.paint,t.frameCallbacks.add(this.placeTextarea),e.startTextEdit=this.startTextEdit,this.off.push(e.subscribe(this.onEditorChange)),this.onEditorChange()}dispose(){this.finishText();for(let e of this.off)e();this.r.overlayPainter=null,this.r.frameCallbacks.delete(this.placeTextarea),cancelAnimationFrame(this.laserRaf)}pos(e){let t=this.host.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}setCursor(){let e=this.ed.state.tool,t="default";this.drag?.kind==="pan"?t="grabbing":this.spaceDown||e==="hand"?t="grab":e==="text"?t="text":e==="eraser"?t="cell":e!=="selection"&&(t="crosshair"),this.host.style.cursor!==t&&(this.host.style.cursor=t)}replace(e,t=!1){this.ed.setElements(this.ed.elements.map(n=>n.id===e.id?e:n),t)}dragNormal(){let e=this.r.forward;return Math.abs(e.y)<.2?new A(e.x,0,e.z).normalize():Qt.clone()}groundPoint(e,t){let n=this.r.planePoint(e,t,Yu,Qt)??this.r.planePoint(e,t,this.r.cam.target,this.r.forward);return n&&this.ed.state.snapOn&&(n.x=on(n.x),n.z=on(n.z)),n}smart(e){return this.ed.state.objectSnap&&!this.ed.state.snapOn&&!(e.metaKey||e.ctrlKey)}snapTargets(e){let t=[];for(let n of this.ed.elements){if(e.has(n.id)||!(ut(n)||n.type==="image"))continue;let r=this.r.pose(n);t.push(qu(tn(n,r.pos,r.quat),n.id))}return t}pickNear(e,t){let n=Go(this.r,this.ed.elements,e,t,{shapesOnly:!0});if(n)return n;let r=null;for(let a=0;a<8;a++){let i=a/8*Math.PI*2,s=Go(this.r,this.ed.elements,e+Math.cos(i)*13,t+Math.sin(i)*13,{shapesOnly:!0});s&&(!r||s.t<r.t)&&(r=s)}return r}faceOutline(e,t){if(!ut(e)||!t)return null;let n=t.clone().applyQuaternion(jt(e.rot).invert()),r=w1(e.type,[e.size[0]/2,e.size[1]/2,e.size[2]/2],[n.x,n.y,n.z]);return r?r.map(a=>Yn(e,a)):null}nearestAnchor(e,t,n){let r=[],a=new A;for(let l of e)a.addScaledVector(l,1/e.length);if(r.push({p:a,label:"Centre"}),e.length<=8)e.forEach((l,c)=>{r.push({p:l,label:"Corner"}),r.push({p:l.clone().add(e[(c+1)%e.length]).multiplyScalar(.5),label:"Middle of edge"})});else for(let l=0;l<4;l++)r.push({p:e[Math.floor(l*e.length/4)],label:"Edge"});let i=null,s=12;for(let l of r){let c=this.r.project(l.p);if(!c.visible)continue;let f=Math.hypot(c.x-t,c.y-n);f<s&&(s=f,i=l)}return i?{p:i.p.clone(),label:i.label}:null}drawPoint(e,t,n,r=!0,a="face"){if(r){let l=a==="attach"?this.pickNear(e,t):Go(this.r,this.ed.elements,e,t,{shapesOnly:!0});if(l){let c=this.faceOutline(l.el,l.normal),f=l.point,d=a==="attach"?"attach":"face",p=a==="attach"?"Attach":"";if(a==="anchor"&&c){let h=this.nearestAnchor(c,e,t);h&&(f=h.p,d="anchor",p=h.label)}return this.hover={kind:d,p:f,n:(l.normal??Qt).clone(),el:l.el,face:c,label:p},{p:f,shape:l.el}}}let i,s=Qt;return n?(s=this.dragNormal(),i=this.r.planePoint(e,t,n,s)??this.r.planePoint(e,t,n,this.r.forward),i&&this.ed.state.snapOn&&(i.x=on(i.x),i.z=on(i.z))):i=this.groundPoint(e,t),i?(this.hover={kind:"plane",p:i,n:s.clone(),el:null,face:null,label:Math.abs(i.y)>1.5?`Height ${Math.round(i.y)}`:""},{p:i,shape:null}):(this.hover=null,null)}snapGround(e,t){let n=tc(e,e,t,[0,2],7/this.r.pxPerUnit(e));return e.add(n.shift),n.guides}updateHover(e,t,n){let r=this.ed.state.tool,a=n.metaKey||n.ctrlKey;if(this.guides=[],this.textarea)this.hover=null;else if(r==="arrow")this.drawPoint(e,t,null,!a,"attach");else if(r==="line")this.drawPoint(e,t,null,!a,"anchor");else if(r==="freedraw")this.drawPoint(e,t,null,!0);else if(zF(r)){let i=this.drawPoint(e,t,null,!0);i?.shape&&this.hover?this.hover.label="Draw on this face":i&&this.smart(n)&&(this.guides=this.snapGround(i.p,this.snapTargets(new Set)))}else if(r==="text"){let i=Go(this.r,this.ed.elements,e,t,{rawLabels:!0,flatInterior:!0});i&&(ut(i.el)||i.el.type==="arrow")?this.hover={kind:"attach",p:i.point,n:(i.normal??Qt).clone(),el:i.el,face:null,label:"Label this"}:i?this.hover=null:this.drawPoint(e,t,null,!1)}else this.hover=null;this.r.requestOverlay()}openContextMenu(e){let{x:t,y:n}=this.pos(e),r=Go(this.r,this.ed.elements,t,n);r&&!this.ed.state.selectedIds.includes(r.el.id)?this.ed.select([r.el.id]):r||this.ed.setState({selectedIds:[]}),this.ed.setState({contextMenu:{x:e.clientX,y:e.clientY},tool:"selection"})}handleAt(e,t){let n=null,r=11;for(let a of this.handles){if(a.kind==="open"){if(Math.abs(e-a.x)<30&&Math.abs(t-a.y)<13)return a;continue}let i=Math.hypot(a.x-e,a.y-t)-(a.kind==="point"?2:0);i<r&&(r=i,n=a)}return n}selectionDown(e,t,n){let r=this.handleAt(t,n);if(r?.kind==="open"){let s=this.ed.selected.find(xt);s&&this.ed.go(s.sceneId);return}if(r){this.startHandleDrag(r,t,n);return}let a=Go(this.r,this.ed.elements,t,n);if(a&&!a.el.locked){let s=this.ed.state.selectedIds,l=ec([a.el.id],this.ed.elements),c=s.includes(a.el.id);if(e.shiftKey){if(s=c?s.filter(f=>!l.includes(f)):[...s,...l],this.ed.setState({selectedIds:s}),c)return}else c||(s=l,this.ed.setState({selectedIds:s}));this.drag={kind:"move",x0:t,y0:n,grab:a.point.clone(),normal:this.dragNormal(),originals:null,moved:!1,clicked:a.el.id,wasSelected:c,box:null,others:[],rest:!1,level:0,skip:null,last:new A};return}let i=e.shiftKey?this.ed.state.selectedIds:[];!e.shiftKey&&this.ed.state.selectedIds.length&&this.ed.setState({selectedIds:[]}),this.drag={kind:"marquee",x0:t,y0:n,x1:t,y1:n,base:i}}marqueeSelect(e){let t=Math.min(e.x0,e.x1),n=Math.max(e.x0,e.x1),r=Math.min(e.y0,e.y1),a=Math.max(e.y0,e.y1),i=new Set(e.base);for(let c of this.ed.elements){if(vo(c)||c.locked)continue;let f=this.r.pose(c),d=!0;for(let p of tn(c,f.pos,f.quat)){let h=this.r.project(p);if(!h.visible||h.x<t||h.x>n||h.y<r||h.y>a){d=!1;break}}d&&i.add(c.id)}let s=ec([...i],this.ed.elements),l=this.ed.state.selectedIds;s.length!==l.length||s.some((c,f)=>c!==l[f])?this.ed.setState({selectedIds:s}):this.r.requestRender()}moveDrag(e,t,n,r){if(!e.moved){if(Math.hypot(t-e.x0,n-e.y0)<4)return;e.moved=!0;let h=this.ed.selected;if(r.altKey){let g=Jl(Kn(h,this.ed.elements));this.ed.state={...this.ed.state,selectedIds:g.filter(y=>!vo(y)).map(y=>y.id)},this.ed.setElements([...this.ed.elements,...g]),h=this.ed.selected}e.originals=new Map(h.map(g=>[g.id,g]));let x=[];for(let g of h){let y=this.r.pose(g);x.push(...tn(g,y.pos,y.quat))}let m=qu(x);e.box=m,e.others=this.snapTargets(new Set(e.originals.keys()));let I=h.some(g=>ut(g)||g.type==="image"||g.type==="text"),u=oc((m.min.x+m.max.x)/2,(m.min.z+m.max.z)/2,m.max.y-m.min.y,e.others).y;e.rest=I&&Math.abs(m.min.y-u)<1.5,e.level=m.min.y}let a=e.originals,i=e.box,s=this.r.ray(t,n),l=this.smart(r),c=7/this.r.pxPerUnit(e.grab),f=null,d=!1;if(this.guides=[],this.supportId=null,r.shiftKey){let h=Pr(s,e.grab,Qt);if(h!==null&&(f=new A(0,this.ed.state.snapOn?on(h):h,0),l)){let x={id:"",min:new A(i.min.x,0,i.min.z),max:new A(i.max.x,0,i.max.z)},m=tc(i.min.clone().add(f),i.max.clone().add(f),[...e.others,x],[1],c);f.add(m.shift),this.guides=m.guides}}else if(l&&e.rest&&e.normal.y>.9){let h=this.land(e,t,n);f=h.delta,this.supportId=h.support,d=!0}else{let h=this.r.planePoint(t,n,e.grab,e.normal,s);h&&(f=h.sub(e.grab),this.ed.state.snapOn&&(f.x=on(f.x),f.y=on(f.y),f.z=on(f.z)))}if(!f)return;if(l&&!r.shiftKey){let h=[0,1,2].filter(m=>Math.abs(e.normal.getComponent(m))<.5&&!(d&&m===1)),x=tc(i.min.clone().add(f),i.max.clone().add(f),e.others,h,c);if(x.shift.lengthSq()>0){let m=f.clone().add(x.shift),I=(i.min.x+i.max.x)/2+m.x,u=(i.min.z+i.max.z)/2+m.z,g=Xu(i.min.clone().add(m),i.max.clone().add(m),e.others).lengthSq()<.01;(!d||g&&Math.abs(oc(I,u,i.max.y-i.min.y,e.others).y-(i.min.y+m.y))<.05)&&(f=m,this.guides=x.guides)}}let p=f;this.ed.setElements(this.ed.elements.map(h=>{let x=a.get(h.id);if(!x)return h;let m=Rr(x,Yu,null,1,p);return Dt(m)&&(m.startBinding&&!a.has(m.startBinding.elementId)&&(m.startBinding=null),m.endBinding&&!a.has(m.endBinding.elementId)&&(m.endBinding=null)),m}))}land(e,t,n){let r=e.box,a=r.max.y-r.min.y,i=r.min.y,s=(r.min.x+r.max.x)/2,l=(r.min.z+r.max.z)/2,c=this.r.ray(t,n),f=Go(this.r,this.ed.elements,t,n,{shapesOnly:!0,exclude:new Set(e.originals.keys())}),d=u=>{let g=this.r.planePoint(t,n,new A(0,e.grab.y+(u-i),0),Qt,c);return g?new A(g.x-e.grab.x,u-i,g.z-e.grab.z):null},p=(u,g)=>{let y=oc(s+u.x,l+u.z,a,e.others);return Math.abs(y.y-g)<.05?y:null},h=u=>!!f&&f.t<e.grab.clone().add(u).sub(c.origin).dot(c.direction)-1,x=(u,g)=>(e.level=i+u.y,e.last=u.clone(),{delta:u,support:g}),m=u=>{let g=d(u);if(!g||h(g))return null;let y=new A(0,u-i,0),v=Xu(r.min.clone().add(g),r.max.clone().add(g),e.others);if(g.x+=v.x,g.z+=v.z,v.lengthSq()>0&&Xu(r.min.clone().add(g),r.max.clone().add(g),e.others).lengthSq()>.01)return null;let S=p(g,u);return S?{delta:g.setY(y.y),support:S.support}:null},I=[...new Set([0,...e.others.map(u=>Math.round(u.max.y*100)/100)])].sort((u,g)=>g-u);e.skip||(e.skip=new Set(I.filter(u=>u>i+.05&&!!m(u))));for(let u of I){let g=m(u);if(e.skip.has(u)){g||e.skip.delete(u);continue}if(g)return x(g.delta,g.support)}if(f&&f.normal){let u=f.normal,g=f.point;if(u.y>.6)return x(new A(g.x-s,g.y-i,g.z-l),f.el.id);if(u.y>-.6){let y=new A(u.x,0,u.z).normalize(),v=Math.abs(y.x)*(r.max.x-r.min.x)/2+Math.abs(y.z)*(r.max.z-r.min.z)/2,S=g.x+y.x*v,b=g.z+y.z*v;return x(new A(S-s,oc(S,b,a,e.others).y-i,b-l),f.el.id)}}return{delta:e.last.clone(),support:null}}frameOf(e){if(!e.length)return null;if(e.length===1){let r=e[0],a=this.r.pose(r),i=Fs(r);return{c:new A((i.min[0]+i.max[0])/2,(i.min[1]+i.max[1])/2,(i.min[2]+i.max[2])/2).applyQuaternion(a.quat).add(a.pos),q:a.quat.clone(),h:new A((i.max[0]-i.min[0])/2,(i.max[1]-i.min[1])/2,(i.max[2]-i.min[2])/2)}}let t=new A(1/0,1/0,1/0),n=new A(-1/0,-1/0,-1/0);for(let r of e){let a=this.r.pose(r);for(let i of tn(r,a.pos,a.quat))t.min(i),n.max(i)}return{c:t.clone().add(n).multiplyScalar(.5),q:new Pt,h:n.sub(t).multiplyScalar(.5)}}axes(e){return[new A(1,0,0).applyQuaternion(e),new A(0,1,0).applyQuaternion(e),new A(0,0,1).applyQuaternion(e)]}buildHandles(e,t){let n=[],r=e.length===1?e[0]:null,a=(u,g)=>{let y=this.r.project(g);y.visible&&n.push({...u,world:g,x:y.x,y:y.y})},i=this.axes(t.q),s=[t.h.x,t.h.y,t.h.z],l=this.r.pxPerUnit(t.c),c=Math.abs(i[0].y)*s[0]+Math.abs(i[1].y)*s[1]+Math.abs(i[2].y)*s[2],f=t.c.clone().addScaledVector(Qt,c),d=()=>{let u=this.r.project(f);if(!u.visible)return;let g=u.y;for(let y=0;y<8;y++){let v=t.c.clone().addScaledVector(i[0],(y&4?1:-1)*s[0]).addScaledVector(i[1],(y&2?1:-1)*s[1]).addScaledVector(i[2],(y&1?1:-1)*s[2]),S=this.r.project(v);S.visible&&S.y<g&&(g=S.y)}n.push({kind:"lift",world:f,x:u.x,y:g-26}),r&&xt(r)&&n.push({kind:"open",world:f,x:u.x+52,y:g-26})};if(r&&Dt(r)){if(r.points.forEach((u,g)=>a({kind:"point",index:g},Yn(r,u))),r.points.length<24)for(let u=0;u+1<r.points.length;u++){let g=r.points[u],y=r.points[u+1];a({kind:"mid",index:u},Yn(r,[(g[0]+y[0])/2,(g[1]+y[1])/2,(g[2]+y[2])/2]))}return d(),n}let p=[s[0]<.001,s[1]<.001,s[2]<.001],h=p[0]||p[1]||p[2],x=!!r&&(r.type==="text"||r.type==="image")&&r.billboard,m=(u,g,y)=>t.c.clone().addScaledVector(i[0],u*s[0]).addScaledVector(i[1],g*s[1]).addScaledVector(i[2],y*s[2]);for(let u of p[0]?[1]:[-1,1])for(let g of p[1]?[1]:[-1,1])for(let y of p[2]?[1]:[-1,1])a({kind:"corner",signs:[u,g,y]},m(u,g,y));let I=Math.max(s[0],s[1],s[2])*2*l;if(r&&(ut(r)||r.type==="image")&&I>46){for(let u of[0,1,2])if(!p[u])for(let g of[1,-1]){let y=t.c.clone().addScaledVector(i[u],g*s[u]);!h&&i[u].dot(this.r.camera.position.clone().sub(y))*g<=0||a({kind:"face",axis:u,sign:g},y)}}if(!x){let u=this.r.camera.position.clone().sub(t.c),g=r?[0,1,2]:[1];for(let y of g){let v=(y+1)%3,S=(y+2)%3,b=i[v].dot(u)>=0?1:-1,E=i[S].dot(u)>=0?1:-1,T=new A().addScaledVector(i[v],b*s[v]).addScaledVector(i[S],E*s[S]),w=T.lengthSq()>1e-8?T.clone().normalize():i[v].clone();a({kind:"rot",axis:y},t.c.clone().add(T).addScaledVector(w,26/l))}}return d(),n}startHandleDrag(e,t,n){let r=this.frame,a=this.ed.selected;if(!r||!a.length)return;let i=this.r.ray(t,n),s=new Map(a.map(d=>[d.id,d])),l=this.axes(r.q),c=e,f={};switch(e.kind){case"face":{let d=l[e.axis].clone().multiplyScalar(e.sign);f={dir:d,p0:e.world.clone(),s0:Pr(i,e.world,d)??0,size0:r.h.getComponent(e.axis)*2};break}case"corner":{let d=new A().addScaledVector(l[0],e.signs[0]*r.h.x).addScaledVector(l[1],e.signs[1]*r.h.y).addScaledVector(l[2],e.signs[2]*r.h.z),p=d.length();if(p<1e-6)return;let h=d.clone().divideScalar(p),x=r.c.clone().add(d);f={dir:h,corner:x,anchor:r.c.clone().sub(d),half:p,s0:Pr(i,x,h)??0};break}case"lift":{let d=[];for(let p of a){let h=this.r.pose(p);d.push(...tn(p,h.pos,h.quat))}f={p0:e.world.clone(),s0:Pr(i,e.world,Qt)??0,box:qu(d),others:this.snapTargets(new Set(s.keys()))};break}case"rot":{let d=l[e.axis].clone(),p=e.world.clone().sub(r.c);p.addScaledVector(d,-p.dot(d));let h=p.length()||1,x=p.clone().divideScalar(h),m=d.clone().cross(x),I=Math.abs(i.direction.dot(d))>.25,u=0;if(I){let E=this.r.planePoint(t,n,r.c,d,i);if(E){let T=E.sub(r.c);u=Math.atan2(T.dot(m),T.dot(x))}}let g=.05,y=this.r.project(e.world),v=this.r.project(r.c.clone().addScaledVector(d,e.world.clone().sub(r.c).dot(d)).addScaledVector(x,h*Math.cos(g)).addScaledVector(m,h*Math.sin(g))),S=(v.x-y.x)/g,b=(v.y-y.y)/g;f={a:d,r0:x,e2:m,usePlane:I,ang0:u,tx:S,ty:b,k2:Math.max(1,S*S+b*b)};break}case"point":f={index:e.index,world0:e.world.clone()};break;case"mid":{let d=a[0],p=d.points.slice(),h=p[e.index],x=p[e.index+1];p.splice(e.index+1,0,[(h[0]+x[0])/2,(h[1]+x[1])/2,(h[2]+x[2])/2]);let m={...d,points:p};s.set(d.id,m),this.replace(m),c={kind:"point",index:e.index+1,x:e.x,y:e.y,world:e.world},f={index:e.index+1,world0:e.world.clone()};break}}this.drag={kind:"handle",handle:c,frame:{c:r.c.clone(),q:r.q.clone(),h:r.h.clone()},originals:s,x0:t,y0:n,data:f,changed:!1}}handleDrag(e,t,n,r){let a=this.r.ray(t,n),i=e.frame,s=e.handle,l=e.data,c=this.ed.state.snapOn,f=null;switch(s.kind){case"face":{let p=Pr(a,l.p0,l.dir);if(p===null)return;let h=l.size0+(p-l.s0)*(r.altKey?2:1);c&&(h=on(h)),h=Math.max(1,h),f=x=>Gu(x,i.q,s.axis,s.sign,h,r.altKey);break}case"corner":{let p=Pr(a,l.corner,l.dir);if(p===null)return;let h=r.altKey?l.half:l.half*2,x=Math.max(.02,(h+(p-l.s0))/h),m=r.altKey?i.c:l.anchor;f=I=>Rr(I,m,null,x,null);break}case"lift":{let p=Pr(a,l.p0,Qt);if(p===null)return;let h=new A(0,c?on(p-l.s0):p-l.s0,0);if(this.guides=[],this.smart(r)){let x=l.box,m={id:"",min:new A(x.min.x,0,x.min.z),max:new A(x.max.x,0,x.max.z)},I=tc(x.min.clone().add(h),x.max.clone().add(h),[...l.others,m],[1],7/this.r.pxPerUnit(i.c));h.add(I.shift),this.guides=I.guides}f=x=>Rr(x,Yu,null,1,h);break}case"rot":{let p;if(l.usePlane){let x=this.r.planePoint(t,n,i.c,l.a,a);if(!x)return;let m=x.sub(i.c);p=Math.atan2(m.dot(l.e2),m.dot(l.r0))-l.ang0}else p=((t-e.x0)*l.tx+(n-e.y0)*l.ty)/l.k2;r.shiftKey&&(p=Math.round(p/(Math.PI/12))*(Math.PI/12));let h=new Pt().setFromAxisAngle(l.a,p);f=x=>Rr(x,i.c,h,1,null);break}case"point":this.pointDrag(e,t,n,r);return;default:return}let d=f;e.changed=!0,this.ed.setElements(this.ed.elements.map(p=>{let h=e.originals.get(p.id);return h?d(h):p}))}pointDrag(e,t,n,r){let a=[...e.originals.values()][0],i=e.data.index,s=i===0||i===a.points.length-1,l=null,c=null;if(r.shiftKey){let p=Pr(this.r.ray(t,n),e.data.world0,Qt);p!==null&&(l=e.data.world0.clone().addScaledVector(Qt,this.ed.state.snapOn?on(p):p))}else{let p=this.drawPoint(t,n,e.data.world0,!(r.metaKey||r.ctrlKey),s&&a.type==="arrow"?"attach":"anchor");p&&(l=p.p,s&&a.type==="arrow"&&p.shape&&(i===0?a.endBinding:a.startBinding)?.elementId!==p.shape.id&&(c=p.shape))}if(!l)return;let f=a.points.slice();f[i]=As(a,l);let d={...a,points:f};s&&a.type==="arrow"&&(i===0?d.startBinding=c?{elementId:c.id}:null:d.endBinding=c?{elementId:c.id}:null),e.changed=!0,(c?.id??null)!==this.ed.state.bindTargetId&&(this.ed.state={...this.ed.state,bindTargetId:c?.id??null}),this.replace(d)}shapeDown(e,t,n,r,a=!1){let i=Go(this.r,this.ed.elements,t,n,{shapesOnly:!0}),s,l,c,f,d=!1;if(i&&i.normal){s=i.point,l=i.normal.clone().normalize();let m;if(i.el.type==="box"){let I=jt(i.el.rot),u=new A(0,1,0).applyQuaternion(I);m=Math.abs(l.dot(u))<.9?u:new A(0,0,-1).applyQuaternion(I)}else m=Math.abs(l.y)<.9?Qt.clone():new A(0,0,-1);c=m.cross(l).normalize(),f=c.clone().cross(l)}else{let m=this.groundPoint(t,n);if(!m)return;s=m,l=Qt.clone(),c=new A(1,0,0),f=new A(0,0,1),d=!0}let p=d?this.snapTargets(new Set):[];d&&this.smart(r)&&this.snapGround(s,p),this.hover=null;let h=new Pt().setFromRotationMatrix(new ft().makeBasis(c,l,f)),x=a?{...ii("box",{...this.ed.state.style,backgroundColor:"transparent",strokeStyle:"solid"}),sceneId:Wt()}:ii(e,this.ed.state.style);this.drag={kind:"create",el:x,origin:s,ux:c,n:l,uz:f,q:h,ground:d,added:!1,others:p}}shapeDrag(e,t,n,r){let a=this.r.planePoint(t,n,e.origin,e.n);if(!a)return;let i=a.sub(e.origin),s=i.dot(e.ux),l=i.dot(e.uz);if(this.ed.state.snapOn&&e.ground&&(s=on(e.origin.x+s)-e.origin.x,l=on(e.origin.z+l)-e.origin.z),this.guides=[],e.ground&&this.smart(r)){let m=new A(e.origin.x+s,e.origin.y,e.origin.z+l);this.guides=this.snapGround(m,e.others),s=m.x-e.origin.x,l=m.z-e.origin.z}if(r.shiftKey){let m=Math.max(Math.abs(s),Math.abs(l));s=(s<0?-1:1)*m,l=(l<0?-1:1)*m}let c=Math.abs(s),f=Math.abs(l),d=e.origin.clone();r.altKey?(c*=2,f*=2):d.addScaledVector(e.ux,s/2).addScaledVector(e.uz,l/2);let p=en(e.el.type)?0:Math.min(c,f);d.addScaledVector(e.n,p/2);let h=m=>Math.round(m*1e3)/1e3,x={...e.el,size:[h(c),h(p),h(f)],pos:Xn(d),rot:ai(e.q)};if(e.added)this.replace(x);else{if(c<1&&f<1)return;e.added=!0,this.ed.setElements([...this.ed.elements,x])}}linearDown(e,t,n,r,a){if(this.multi){let l=this.multi.id;this.linearUpdate(l,n,r,t);let c=this.ed.byId(l);if(!c){this.multi=null;return}let f=c.points.length,d=this.r.project(Yn(c,c.points[f-1])),p=this.r.project(Yn(c,c.points[f-2]));if(a||Math.hypot(d.x-p.x,d.y-p.y)<6){this.finishLinear(l,!0);return}if(this.hoverBind){this.finishLinear(l,!1);return}this.replace({...c,points:[...c.points,c.points[f-1]]});return}let i=this.drawPoint(n,r,null,!(t.metaKey||t.ctrlKey),e==="arrow"?"attach":"anchor");if(!i)return;let s=k1(e,this.ed.state.style,i.p);e==="arrow"&&i.shape&&(s.startBinding={elementId:i.shape.id}),this.hoverBind=null,this.ed.setElements([...this.ed.elements,s]),this.drag={kind:"linear",id:s.id,x0:n,y0:r,moved:!1}}linearUpdate(e,t,n,r){let a=this.ed.byId(e);if(!a)return;let i=a.points.length,s=this.drawPoint(t,n,Yn(a,a.points[i-2]),!(r.metaKey||r.ctrlKey),a.type==="arrow"?"attach":"anchor");if(!s)return;let l=a.points.slice();l[i-1]=As(a,s.p);let c=a.type==="arrow"&&s.shape&&s.shape.id!==a.startBinding?.elementId?s.shape.id:null;a.type==="arrow"&&s.shape&&!c&&this.hover&&(this.hover.label=""),this.hoverBind=c,c!==this.ed.state.bindTargetId&&(this.ed.state={...this.ed.state,bindTargetId:c}),this.replace({...a,points:l})}finishLinear(e,t){this.multi=null,this.quietUntil=performance.now()+450;let n=this.ed.byId(e),r=this.hoverBind;if(this.hoverBind=null,this.ed.state={...this.ed.state,multiPoint:!1,bindTargetId:null},!n){this.ed.setState({});return}let a=t?n.points.slice(0,-1):n.points.slice(),i=(c,f)=>Math.hypot(c[0]-f[0],c[1]-f[1],c[2]-f[2])<.5;for(;a.length>1&&i(a[a.length-1],a[a.length-2]);)a=a.slice(0,-1);if(a.length<2){this.ed.setElements(this.ed.elements.filter(c=>c.id!==e)),this.ed.setState({});return}let s={...n,points:a,endBinding:n.type==="arrow"&&r&&!t?{elementId:r}:null},l=this.ed.state.toolLocked;this.ed.state={...this.ed.state,tool:l?this.ed.state.tool:"selection",selectedIds:l?[]:[e]},this.replace(s,!0)}freedrawDown(e,t){let n=Go(this.r,this.ed.elements,e,t,{shapesOnly:!0}),r,a;if(n&&n.normal)r=n.point,a=n.normal.clone();else{let s=this.r.planePoint(e,t,Yu,Qt)??this.r.planePoint(e,t,this.r.cam.target,this.r.forward);if(!s)return;r=s,a=Qt.clone()}let i=L1(this.ed.state.style,r);this.hover=null,this.ed.setElements([...this.ed.elements,i]),this.drag={kind:"freedraw",id:i.id,o:r.clone(),n:a,lx:e,ly:t}}freedrawDrag(e,t,n){if(Math.hypot(t-e.lx,n-e.ly)<2.5)return;let r=this.ed.byId(e.id);if(!r||r.type!=="freedraw")return;let a=Go(this.r,this.ed.elements,t,n,{shapesOnly:!0}),i;a&&a.normal?(i=a.point,e.o.copy(a.point),e.n.copy(a.normal)):i=this.r.planePoint(t,n,e.o,e.n),i&&(e.lx=t,e.ly=n,this.replace({...r,points:[...r.points,As(r,i)]}))}eraseAt(e,t){let n=this.drag;if(!n||n.kind!=="erase")return;let r=Go(this.r,this.ed.elements,e,t,{exclude:n.ids});!r||r.el.locked||(n.ids.add(r.el.id),this.ed.setState({pendingEraseIds:[...n.ids]}))}addLaser(e,t){this.laser.push({x:e,y:t,t:performance.now()}),this.laserRaf||this.laserTick()}textDown(e,t){let n=Go(this.r,this.ed.elements,e,t,{rawLabels:!0,flatInterior:!0});if(n){if(n.el.type==="text"){this.startTextEdit(n.el.id,!1);return}if(xt(n.el))return;if(ut(n.el)||n.el.type==="arrow"){this.editLabel(n.el);return}}this.newTextAt(e,t)}newTextAt(e,t){let n=this.groundPoint(e,t);if(!n)return;let r=Sa(jl(this.ed.state.style));r.pos=Xn(new A(n.x,n.y+r.size[1]/2+1,n.z)),this.ed.setElements([...this.ed.elements,r]),this.startTextEdit(r.id,!0)}editLabel(e){let t=O1(e,this.ed.elements);if(t){this.startTextEdit(t.id,!1);return}let n=this.ed.state.style,r=Sa({...jl(n),containerId:e.id,textAlign:"center",strokeColor:e.strokeColor==="transparent"?n.strokeColor:e.strokeColor});this.ed.setElements([...this.ed.elements,r]),this.startTextEdit(r.id,!0)}finishText(){let e=this.textEdit,t=this.textarea;if(!e||!t)return;this.textEdit=null,this.textarea=null,t.remove();let n=this.ed.byId(e.id),r=!n||!n.text.trim(),a=n&&!r?n.containerId??n.id:null,i=this.ed.state.tool==="text"&&!this.ed.state.toolLocked?"selection":this.ed.state.tool;this.ed.state={...this.ed.state,editingTextId:null,tool:i,selectedIds:a&&i==="selection"?[a]:[]},n&&r?this.ed.setElements(this.ed.elements.filter(s=>s.id!==n.id),!e.isNew):this.ed.setElements(this.ed.elements,!0),this.ed.setState({})}pointerGround(){if(!(!this.inside||this.px<0))return this.groundPoint(this.px,this.py)??void 0}strokeBox(e,t,n=0){let r=this.axes(t.q),a=n/this.r.pxPerUnit(t.c),i=[];for(let s=0;s<8;s++)i.push(t.c.clone().addScaledVector(r[0],(s&4?1:-1)*(t.h.x+a)).addScaledVector(r[1],(s&2?1:-1)*(t.h.y+a)).addScaledVector(r[2],(s&1?1:-1)*(t.h.z+a)));e.beginPath();for(let s=0;s<8;s++)for(let l of[1,2,4]){let c=s|l;if(c===s)continue;let f=this.r.projectSegment(i[s],i[c]);f&&(e.moveTo(f[0],f[1]),e.lineTo(f[2],f[3]))}e.stroke()}ring(e,t,n,r){let a=r/this.r.pxPerUnit(t),i=n.clone().normalize(),s=(Math.abs(i.y)<.9?new A(0,1,0):new A(1,0,0)).cross(i).normalize(),l=i.clone().cross(s);e.beginPath();let c=null;for(let f=0;f<=24;f++){let d=f/24*Math.PI*2,p=t.clone().addScaledVector(s,Math.cos(d)*a).addScaledVector(l,Math.sin(d)*a);if(c){let h=this.r.projectSegment(c,p);h&&(e.moveTo(h[0],h[1]),e.lineTo(h[2],h[3]))}c=p}e.stroke()}pill(e,t,n,r,a,i){e.font="700 11px Nunito, system-ui, sans-serif";let s=e.measureText(r).width+14;e.fillStyle=a,e.beginPath(),e.roundRect(t,n-10,s,20,10),e.fill(),e.fillStyle=i,e.textBaseline="middle",e.textAlign="left",e.fillText(r,t+7,n+.5)}paintHover(e,t,n){let r=this.hover;if(!r)return;let a=this.r.project(r.p);if(a.visible){if(e.save(),e.strokeStyle=t,e.fillStyle=t,e.setLineDash([]),r.kind==="attach"&&r.el&&r.el.id!==this.ed.state.bindTargetId){let i=this.frameOf([r.el]);i&&(e.globalAlpha=.55,e.lineWidth=3,this.strokeBox(e,i,5),e.globalAlpha=1)}if(r.face&&r.kind!=="attach"){let i=r.face.map(s=>this.r.project(s));i.every(s=>s.visible)&&(e.beginPath(),i.forEach((s,l)=>l?e.lineTo(s.x,s.y):e.moveTo(s.x,s.y)),e.closePath(),e.globalAlpha=.12,e.fill(),e.globalAlpha=.85,e.lineWidth=1.5,e.stroke(),e.globalAlpha=1)}if(r.kind==="anchor"?(e.beginPath(),e.arc(a.x,a.y,5.5,0,Math.PI*2),e.fill(),e.strokeStyle=n,e.lineWidth=1.5,e.stroke(),e.strokeStyle=t):(e.lineWidth=1.75,this.ring(e,r.p,r.n,9),e.beginPath(),e.arc(a.x,a.y,2.2,0,Math.PI*2),e.fill()),!r.el&&Math.abs(r.p.y)>1.5){let i=new A(r.p.x,0,r.p.z),s=this.r.projectSegment(r.p,i);s&&(e.globalAlpha=.7,e.lineWidth=1,e.setLineDash([3,4]),e.beginPath(),e.moveTo(s[0],s[1]),e.lineTo(s[2],s[3]),e.stroke(),e.setLineDash([]),this.ring(e,i,Qt,5),e.globalAlpha=1)}r.label&&this.pill(e,a.x+14,a.y-18,r.label,t,n),e.restore()}}paintGuides(e){if(this.guides.length){e.save(),e.strokeStyle="#e64980",e.lineWidth=1.25,e.setLineDash([]);for(let t of this.guides){let n=this.r.projectSegment(t.a,t.b);if(!(!n||Math.hypot(n[2]-n[0],n[3]-n[1])<4)){e.beginPath(),e.moveTo(n[0],n[1]),e.lineTo(n[2],n[3]);for(let[r,a]of[[n[0],n[1]],[n[2],n[3]]])e.moveTo(r-3,a-3),e.lineTo(r+3,a+3),e.moveTo(r-3,a+3),e.lineTo(r+3,a-3);e.stroke()}}e.restore()}}dropCue(e,t){let n=this.axes(t.q),r=[],a=1/0;for(let d=0;d<8;d++){let p=t.c.clone().addScaledVector(n[0],(d&4?1:-1)*t.h.x).addScaledVector(n[1],(d&2?1:-1)*t.h.y).addScaledVector(n[2],(d&1?1:-1)*t.h.z);p.y<a&&(a=p.y),r.push(p)}if(Math.abs(a)<1.5)return;let i=r.map(d=>[d.x,d.z]).sort((d,p)=>d[0]-p[0]||d[1]-p[1]),s=(d,p,h)=>(p[0]-d[0])*(h[1]-d[1])-(p[1]-d[1])*(h[0]-d[0]),l=[];for(let d of i){for(;l.length>=2&&s(l[l.length-2],l[l.length-1],d)<=0;)l.pop();l.push(d)}let c=l.length+1;for(let d=i.length-2;d>=0;d--){let p=i[d];for(;l.length>=c&&s(l[l.length-2],l[l.length-1],p)<=0;)l.pop();l.push(p)}l.pop(),e.save(),e.globalAlpha=.5,e.setLineDash([3,4]),e.beginPath();let f=(d,p)=>{let h=this.r.projectSegment(d,p);h&&(e.moveTo(h[0],h[1]),e.lineTo(h[2],h[3]))};for(let d=0;d<l.length;d++){let p=l[d],h=l[(d+1)%l.length];f(new A(p[0],0,p[1]),new A(h[0],0,h[1]))}f(new A(t.c.x,a,t.c.z),new A(t.c.x,0,t.c.z)),e.stroke(),e.restore()}drawHandles(e,t,n){let r=this.ed.selected.length===1?this.ed.selected[0]:null,a=r&&Dt(r)?r:null;for(let i of this.handles)switch(e.lineWidth=1.5,e.strokeStyle=t,e.fillStyle=n,e.globalAlpha=1,e.beginPath(),i.kind){case"corner":e.roundRect(i.x-4,i.y-4,8,8,2),e.fill(),e.stroke();break;case"face":e.arc(i.x,i.y,4,0,Math.PI*2),e.fillStyle=t,e.fill(),e.strokeStyle=n,e.stroke();break;case"rot":{e.arc(i.x,i.y,5.5,0,Math.PI*2),e.fill(),e.strokeStyle=Xl[i.axis],e.lineWidth=2,e.stroke(),e.beginPath(),e.arc(i.x,i.y,2,0,Math.PI*2),e.fillStyle=Xl[i.axis],e.fill();break}case"open":{e.font="700 11px Nunito, system-ui, sans-serif",e.roundRect(i.x-27,i.y-11,54,22,11),e.fillStyle=t,e.fill(),e.fillStyle=n,e.textAlign="center",e.textBaseline="middle",e.fillText("Open \u21B5",i.x,i.y+.5);break}case"lift":e.moveTo(i.x,i.y-9),e.lineTo(i.x+6,i.y-2),e.lineTo(i.x-6,i.y-2),e.closePath(),e.moveTo(i.x,i.y+9),e.lineTo(i.x+6,i.y+2),e.lineTo(i.x-6,i.y+2),e.closePath(),e.fillStyle=t,e.fill(),e.strokeStyle=n,e.lineWidth=1,e.stroke();break;case"point":{let s=!!a&&(i.index===0&&!!a.startBinding||i.index===a.points.length-1&&!!a.endBinding);e.arc(i.x,i.y,s?5.5:5,0,Math.PI*2),s&&(e.fillStyle=t),e.fill(),s&&(e.strokeStyle=n),e.stroke();break}case"mid":e.arc(i.x,i.y,4,0,Math.PI*2),e.fillStyle=t,e.globalAlpha=.4,e.fill(),e.globalAlpha=1;break}}};function UF(o){return o==="arrow"||o==="line"}function zF(o){return o==="box"||o==="diamond"||o==="ellipsoid"||o==="cylinder"||o==="portal"||en(o)}ie.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new tt(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};oo.line={uniforms:Du.merge([ie.common,ie.fog,ie.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Rs=class extends Ro{static get type(){return"LineMaterial"}constructor(e){super({uniforms:Du.clone(oo.line.uniforms),vertexShader:oo.line.vertexShader,fragmentShader:oo.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var n_=new zo,$u=new A,fi=class extends Tu{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Rt(e,3)),this.setAttribute("uv",new Rt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Tr(t,6,1);return this.setAttribute("instanceStart",new Jo(n,3,0)),this.setAttribute("instanceEnd",new Jo(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Tr(t,6,1);return this.setAttribute("instanceColorStart",new Jo(n,3,0)),this.setAttribute("instanceColorEnd",new Jo(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Cu(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zo);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),n_.setFromBufferAttribute(t),this.boundingBox.union(n_))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let a=0,i=e.count;a<i;a++)$u.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared($u)),$u.fromBufferAttribute(t,a),r=Math.max(r,n.distanceToSquared($u));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};var jx=new ot,r_=new A,a_=new A,ao=new ot,io=new ot,Zn=new ot,Qx=new A,Jx=new ft,so=new Fu,i_=new A,ju=new zo,Qu=new Fn,$n=new ot,jn,ui;function s_(o,e,t){return $n.set(0,0,-e,1).applyMatrix4(o.projectionMatrix),$n.multiplyScalar(1/$n.w),$n.x=ui/t.width,$n.y=ui/t.height,$n.applyMatrix4(o.projectionMatrixInverse),$n.multiplyScalar(1/$n.w),Math.abs(Math.max($n.x,$n.y))}function HF(o,e){let t=o.matrixWorld,n=o.geometry,r=n.attributes.instanceStart,a=n.attributes.instanceEnd,i=Math.min(n.instanceCount,r.count);for(let s=0,l=i;s<l;s++){so.start.fromBufferAttribute(r,s),so.end.fromBufferAttribute(a,s),so.applyMatrix4(t);let c=new A,f=new A;jn.distanceSqToSegment(so.start,so.end,f,c),f.distanceTo(c)<ui*.5&&e.push({point:f,pointOnLine:c,distance:jn.origin.distanceTo(f),object:o,face:null,faceIndex:s,uv:null,uv1:null})}}function VF(o,e,t){let n=e.projectionMatrix,a=o.material.resolution,i=o.matrixWorld,s=o.geometry,l=s.attributes.instanceStart,c=s.attributes.instanceEnd,f=Math.min(s.instanceCount,l.count),d=-e.near;jn.at(1,Zn),Zn.w=1,Zn.applyMatrix4(e.matrixWorldInverse),Zn.applyMatrix4(n),Zn.multiplyScalar(1/Zn.w),Zn.x*=a.x/2,Zn.y*=a.y/2,Zn.z=0,Qx.copy(Zn),Jx.multiplyMatrices(e.matrixWorldInverse,i);for(let p=0,h=f;p<h;p++){if(ao.fromBufferAttribute(l,p),io.fromBufferAttribute(c,p),ao.w=1,io.w=1,ao.applyMatrix4(Jx),io.applyMatrix4(Jx),ao.z>d&&io.z>d)continue;if(ao.z>d){let y=ao.z-io.z,v=(ao.z-d)/y;ao.lerp(io,v)}else if(io.z>d){let y=io.z-ao.z,v=(io.z-d)/y;io.lerp(ao,v)}ao.applyMatrix4(n),io.applyMatrix4(n),ao.multiplyScalar(1/ao.w),io.multiplyScalar(1/io.w),ao.x*=a.x/2,ao.y*=a.y/2,io.x*=a.x/2,io.y*=a.y/2,so.start.copy(ao),so.start.z=0,so.end.copy(io),so.end.z=0;let m=so.closestPointToPointParameter(Qx,!0);so.at(m,i_);let I=t1.lerp(ao.z,io.z,m),u=I>=-1&&I<=1,g=Qx.distanceTo(i_)<ui*.5;if(u&&g){so.start.fromBufferAttribute(l,p),so.end.fromBufferAttribute(c,p),so.start.applyMatrix4(i),so.end.applyMatrix4(i);let y=new A,v=new A;jn.distanceSqToSegment(so.start,so.end,v,y),t.push({point:v,pointOnLine:y,distance:jn.origin.distanceTo(v),object:o,face:null,faceIndex:p,uv:null,uv1:null})}}}var Ju=class extends Lt{constructor(e=new fi,t=new Rs({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let i=0,s=0,l=t.count;i<l;i++,s+=2)r_.fromBufferAttribute(t,i),a_.fromBufferAttribute(n,i),r[s]=s===0?0:r[s-1],r[s+1]=r[s]+r_.distanceTo(a_);let a=new Tr(r,2,1);return e.setAttribute("instanceDistanceStart",new Jo(a,1,0)),e.setAttribute("instanceDistanceEnd",new Jo(a,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let a=e.params.Line2!==void 0&&e.params.Line2.threshold||0;jn=e.ray;let i=this.matrixWorld,s=this.geometry,l=this.material;ui=l.linewidth+a,s.boundingSphere===null&&s.computeBoundingSphere(),Qu.copy(s.boundingSphere).applyMatrix4(i);let c;if(n)c=ui*.5;else{let d=Math.max(r.near,Qu.distanceToPoint(jn.origin));c=s_(r,d,l.resolution)}if(Qu.radius+=c,jn.intersectsSphere(Qu)===!1)return;s.boundingBox===null&&s.computeBoundingBox(),ju.copy(s.boundingBox).applyMatrix4(i);let f;if(n)f=ui*.5;else{let d=Math.max(r.near,ju.distanceToPoint(jn.origin));f=s_(r,d,l.resolution)}ju.expandByScalar(f),jn.intersectsBox(ju)!==!1&&(n?HF(this,t):VF(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(jx),this.material.uniforms.resolution.value.set(jx.z,jx.w))}};var Dr=oo.line;Dr&&!Dr.uniforms.depthBias&&(Dr.uniforms.depthBias={value:0},Dr.uniforms.planeOn={value:0},Dr.uniforms.planeN={value:new A(0,0,1)},Dr.uniforms.planeD={value:0},Dr.uniforms.planeLift={value:0},Dr.vertexShader=Dr.vertexShader.replace("#include <logdepthbuf_vertex>",`if ( planeOn > 0.5 ) {
				vec2 pNdc = gl_Position.xy / gl_Position.w;
				vec3 pDir = vec3( pNdc.x / projectionMatrix[ 0 ][ 0 ], pNdc.y / projectionMatrix[ 1 ][ 1 ], - 1.0 );
				float pDen = dot( pDir, planeN );
				if ( abs( pDen ) > 1e-5 ) {
					float pT = planeD / pDen;
					if ( pT > 0.0 ) {
						float pNdcZ = ( - projectionMatrix[ 2 ][ 2 ] * pT + projectionMatrix[ 3 ][ 2 ] ) / pT;
						gl_Position.z = ( pNdcZ - planeLift ) * gl_Position.w;
					}
				}
			}
			#include <logdepthbuf_vertex>`).replace("uniform float linewidth;",`uniform float linewidth;
uniform float depthBias;
uniform float planeOn;
uniform vec3 planeN;
uniform float planeD;
uniform float planeLift;`).replace("vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );",`vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );
			if ( start.z < - 1.0 ) start.xyz *= 1.0 - min( 0.5, depthBias / ( - start.z ) );
			if ( end.z < - 1.0 ) end.xyz *= 1.0 - min( 0.5, depthBias / ( - end.z ) );`));var d_=32,l_=Math.tan(d_*Math.PI/360),c_=new A(0,1,0),eg=4e-6,tg=.32,og=.98,ng=.1,f_=30,GF=`
uniform float uLift;
varying vec3 vWorldNormal;
void main() {
  vWorldNormal = normalize( mat3( modelMatrix ) * normal );
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
  // a hair closer in depth only: decides which of several flat shapes in one plane is on top
  gl_Position.z -= uLift * gl_Position.w;
}`,WF=`
uniform vec3 uColor;
uniform float uOpacity;
uniform float uShade;
varying vec3 vWorldNormal;
void main() {
  vec3 n = normalize( vWorldNormal );
  if ( ! gl_FrontFacing ) n = - n;
  float l = dot( n, normalize( vec3( 0.35, 1.0, 0.55 ) ) ) * 0.5 + 0.5;
  gl_FragColor = vec4( uColor * mix( 1.0 - uShade, 1.0, l ), uOpacity );
  #include <colorspace_fragment>
}`,qF=`
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4( position, 1.0 );
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,XF=`
uniform vec3 uColor;
uniform vec3 uAxisX;
uniform vec3 uAxisZ;
uniform vec3 uCenter;
uniform float uFade;
uniform float uAlpha;
varying vec3 vWorld;
float gridLine( vec2 p, float size ) {
  vec2 c = p / size;
  vec2 g = abs( fract( c - 0.5 ) - 0.5 ) / fwidth( c );
  return 1.0 - min( min( g.x, g.y ), 1.0 );
}
void main() {
  vec2 p = vWorld.xz;
  float fade = 1.0 - smoothstep( uFade * 0.4, uFade, distance( vWorld, uCenter ) );
  float density = max( fwidth( p.x ), fwidth( p.y ) ) / 20.0;
  float minor = gridLine( p, 20.0 ) * ( 1.0 - smoothstep( 0.12, 0.45, density ) );
  float major = gridLine( p, 100.0 ) * ( 1.0 - smoothstep( 0.6, 2.2, density ) );
  float a = max( minor * 0.45, major ) * uAlpha;
  vec3 col = uColor;
  float ax = 1.0 - min( abs( p.y ) / fwidth( p.y ), 1.0 );
  float az = 1.0 - min( abs( p.x ) / fwidth( p.x ), 1.0 );
  col = mix( col, uAxisX, ax );
  col = mix( col, uAxisZ, az );
  a = max( a, max( ax, az ) * 0.5 ) * fade;
  if ( a < 0.004 ) discard;
  gl_FragColor = vec4( col, a );
  #include <colorspace_fragment>
}`,ag=class{constructor(e,t){this.mat=e;this.baseWidth=t;this.bias=e.uniforms.depthBias.value,this.mesh=new Ju(new fi,e),this.mesh.frustumCulled=!1,this.mesh.visible=!1}set(e,t){if(!e.length){this.mesh.visible=!1;return}this.mesh.visible=!0;let n=this.mesh.geometry.getAttribute("instanceStart");if(n&&!t&&n.data.array.length===e.length){n.data.array.set(e),n.data.needsUpdate=!0;return}this.mesh.geometry.dispose();let r=new fi;if(r.setPositions(e),t){let a=new Tr(t,2,1);r.setAttribute("instanceDistanceStart",new Jo(a,1,0)),r.setAttribute("instanceDistanceEnd",new Jo(a,1,1))}this.mesh.geometry=r}dispose(){this.mesh.geometry.dispose(),this.mat.dispose()}};function rg(o,e){let t=0;for(let s of o)t+=Math.max(0,s.length/3-1);let n=new Float32Array(t*6),r=e?new Float32Array(t*2):void 0,a=0,i=0;for(let s of o){let l=0;for(let c=0;c+5<s.length;c+=3)if(n[a++]=s[c],n[a++]=s[c+1],n[a++]=s[c+2],n[a++]=s[c+3],n[a++]=s[c+4],n[a++]=s[c+5],r){let f=Math.hypot(s[c+3]-s[c],s[c+4]-s[c+1],s[c+5]-s[c+2]);r[i++]=l,l+=f,r[i++]=l}}return{seg:n,dist:r}}var u_=new WeakMap,YF=1;function KF(o){if(!o)return 0;let e=u_.get(o);return e||(e=YF++,u_.set(o,e)),e}var ZF=new Set(["pos","rot","groupIds","locked","startBinding","endBinding"]);function $F(o,e){let t=o,n=e;for(let r in t)if(!(ZF.has(r)||t[r]===n[r])){if(r==="size"){let a=o.size,i=e.size;if(a[0]===i[0]&&a[1]===i[1]&&a[2]===i[2])continue}return!1}return!0}var ed=class{constructor(e){this.container=e;this.scene=new wu;this.camera=new To(d_,1,1,1e5);this.cam={target:new A(0,0,0),theta:tg,phi:og,zoom:1};this.width=1;this.height=1;this.elements=[];this.overlayPainter=null;this.onZoom=null;this.onCameraChange=null;this.frameCallbacks=new Set;this.root=new qn;this.objs=new Map;this.byId=new Map;this.files={};this.textures=new Map;this.state=null;this.layerOf=new Map;this.doc=null;this.ctx={byId:this.byId,layerOf:this.layerOf,mini:!1};this.texEpoch=0;this.theme="light";this.paperHex="#ffffff";this.raf=0;this.dirty=!0;this.overlayDirty=!1;this.viewProj=new ft;this.forwardV=new A(0,0,-1);this.raycaster=new Au;this.anim=0;this.disposed=!1;this.frame=()=>{if(this.raf=0,!this.disposed)if(this.dirty){this.dirty=!1,this.overlayDirty=!1,this.draw(),this.drawOverlay();for(let e of this.frameCallbacks)e()}else this.overlayDirty&&(this.overlayDirty=!1,this.drawOverlay())};this.gl=new Mu({antialias:!0,alpha:!0}),this.gl.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let t="position:absolute;inset:0;width:100%;height:100%;display:block;";this.gl.domElement.style.cssText=t,this.overlay=document.createElement("canvas"),this.overlay.style.cssText=t+"pointer-events:none;",e.appendChild(this.gl.domElement),e.appendChild(this.overlay),this.gridMat=new Ro({vertexShader:qF,fragmentShader:XF,uniforms:{uColor:{value:new He("#000000")},uAxisX:{value:new He("#e03131")},uAxisZ:{value:new He("#1971c2")},uCenter:{value:new A},uFade:{value:3e3},uAlpha:{value:.14}},transparent:!1,blending:Ix,blendSrc:Nl,blendDst:us,blendSrcAlpha:yx,blendDstAlpha:us,depthWrite:!1,depthTest:!1,side:no});let n=new Er(1,1);n.rotateX(-Math.PI/2),this.grid=new Lt(n,this.gridMat),this.grid.frustumCulled=!1,this.grid.renderOrder=-1e3,this.scene.add(this.grid),this.scene.add(this.root),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e),this.resize()}dispose(){this.disposed=!0,cancelAnimationFrame(this.raf),cancelAnimationFrame(this.anim),this.ro.disconnect();for(let e of this.objs.values())this.disposeObj(e);this.objs.clear();for(let e of this.textures.values())e.tex?.dispose();this.gridMat.dispose(),this.grid.geometry.dispose(),this.gl.dispose(),this.gl.domElement.remove(),this.overlay.remove()}resize(){let e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight);this.width=e,this.height=t,this.gl.setSize(e,t,!1);let n=Math.min(window.devicePixelRatio||1,2);this.overlay.width=Math.round(e*n),this.overlay.height=Math.round(t*n),this.applyCamera()}get distance(){return this.height/(2*l_)/this.cam.zoom}applyCamera(){let e=this.cam,t=this.distance,n=Math.sin(e.phi);this.camera.aspect=this.width/this.height,this.camera.position.set(e.target.x+t*n*Math.sin(e.theta),e.target.y+t*Math.cos(e.phi),e.target.z+t*n*Math.cos(e.theta)),this.camera.near=Math.max(.5,t*.02),this.camera.far=t*60+8e3,this.camera.up.copy(c_),this.camera.lookAt(e.target),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0),this.viewProj.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.camera.getWorldDirection(this.forwardV),this.requestRender()}cameraChanged(){this.applyCamera(),this.onCameraChange?.()}get forward(){return this.forwardV}getCamera(){let e=this.cam.target,t=n=>Math.round(n*1e3)/1e3;return{target:[t(e.x),t(e.y),t(e.z)],theta:t(this.cam.theta),phi:t(this.cam.phi),zoom:t(this.cam.zoom)}}homeCamera(){this.setCamera({target:[0,0,0],theta:tg,phi:og,zoom:1})}transition(e,t){let n=this.container;n.style.transformOrigin=t?`${t.x}px ${t.y}px`:"50% 50%",n.style.animation="none",n.offsetWidth,n.style.animation=`cd-zoom-${e} 380ms cubic-bezier(.2, .8, .2, 1)`}setCamera(e){!e||!Array.isArray(e.target)||(this.cam.target.set(e.target[0]||0,e.target[1]||0,e.target[2]||0),Number.isFinite(e.theta)&&(this.cam.theta=e.theta),Number.isFinite(e.phi)&&(this.cam.phi=Math.min(Math.PI-.02,Math.max(.02,e.phi))),Number.isFinite(e.zoom)&&(this.cam.zoom=Math.min(f_,Math.max(ng,e.zoom))),this.applyCamera(),this.onZoom?.(this.cam.zoom))}pan(e,t){let n=1/this.cam.zoom,r=this.camera.matrixWorld.elements;this.cam.target.x+=(-e*r[0]+t*r[4])*n,this.cam.target.y+=(-e*r[1]+t*r[5])*n,this.cam.target.z+=(-e*r[2]+t*r[6])*n,this.cameraChanged()}orbit(e,t){this.cam.theta-=e*.006,this.cam.phi=Math.min(Math.PI-.02,Math.max(.02,this.cam.phi-t*.006)),this.cameraChanged()}setZoom(e,t=this.width/2,n=this.height/2){let r=Math.min(f_,Math.max(ng,e)),a=r/this.cam.zoom;if(a===1)return;let i=this.planePoint(t,n,this.cam.target,this.forwardV);i&&this.cam.target.sub(i).divideScalar(a).add(i),this.cam.zoom=r,this.cameraChanged(),this.onZoom?.(r)}setView(e,t){cancelAnimationFrame(this.anim);let n=this.cam.theta,r=this.cam.phi,a=(e-n)%(Math.PI*2);a>Math.PI&&(a-=Math.PI*2),a<-Math.PI&&(a+=Math.PI*2);let i=Math.min(Math.PI-.02,Math.max(.02,t)),s=performance.now(),l=()=>{let c=Math.min(1,(performance.now()-s)/260),f=1-Math.pow(1-c,3);this.cam.theta=n+a*f,this.cam.phi=r+(i-r)*f,this.cameraChanged(),c<1&&!this.disposed&&(this.anim=requestAnimationFrame(l))};l()}resetView(){this.cam.target.set(0,0,0),this.cam.zoom=1,this.onZoom?.(1),this.setView(tg,og)}zoomToFit(e=this.elements){let t=new zo;for(let a of e){let i=this.pose(a),s=Fs(a);for(let l of[s.min[0],s.max[0]])for(let c of[s.min[1],s.max[1]])for(let f of[s.min[2],s.max[2]])t.expandByPoint(new A(l,c,f).applyQuaternion(i.quat).add(i.pos))}if(t.isEmpty()){this.resetView();return}let n=t.getBoundingSphere(new Fn);this.cam.target.copy(n.center);let r=Math.max(20,n.radius);this.cam.zoom=Math.min(2,Math.max(ng,Math.min(this.width,this.height)*.42/r)),this.cameraChanged(),this.onZoom?.(this.cam.zoom)}ray(e,t){return this.raycaster.setFromCamera(new tt(e/this.width*2-1,-(t/this.height)*2+1),this.camera),this.raycaster.ray.clone()}project(e){let t=new ot(e.x,e.y,e.z,1).applyMatrix4(this.viewProj);return t.w<=1e-4?{x:0,y:0,visible:!1}:{x:(t.x/t.w*.5+.5)*this.width,y:(-t.y/t.w*.5+.5)*this.height,visible:!0}}projectSegment(e,t){let n=new ot(e.x,e.y,e.z,1).applyMatrix4(this.viewProj),r=new ot(t.x,t.y,t.z,1).applyMatrix4(this.viewProj),a=this.camera.near;return n.w<a&&r.w<a?null:(n.w<a?n.lerp(r,(a-n.w)/(r.w-n.w)):r.w<a&&r.lerp(n,(a-r.w)/(n.w-r.w)),[(n.x/n.w*.5+.5)*this.width,(-n.y/n.w*.5+.5)*this.height,(r.x/r.w*.5+.5)*this.width,(-r.y/r.w*.5+.5)*this.height])}pxPerUnit(e){let t=Math.max(this.camera.near,(e.x-this.camera.position.x)*this.forwardV.x+(e.y-this.camera.position.y)*this.forwardV.y+(e.z-this.camera.position.z)*this.forwardV.z);return this.height/2/(l_*t)}planePoint(e,t,n,r,a=this.ray(e,t)){let i=a.direction.dot(r);if(Math.abs(i)<1e-5)return null;let s=n.clone().sub(a.origin).dot(r)/i;return s<=0||s>this.distance*40+2e4?null:a.origin.clone().addScaledVector(a.direction,s)}viewCenterOnGround(){let e=this.planePoint(this.width/2,this.height/2,new A,c_);return e&&e.distanceTo(this.cam.target)<this.distance*4?e:new A(this.cam.target.x,0,this.cam.target.z)}pose(e){return this.poseIn(e,this.mainSpace())}mainSpace(){return{camPos:this.camera.position,camQuat:this.camera.quaternion,byId:this.byId,scale:1,matrix:null,quat:null}}poseIn(e,t){if(e.type==="text"&&e.containerId){let n=t.byId.get(e.containerId);if(n)return{pos:this.labelPos(n,t.camPos),quat:t.camQuat.clone()}}return(e.type==="text"||e.type==="image")&&e.billboard?{pos:ro(e.pos),quat:t.camQuat.clone()}:{pos:ro(e.pos),quat:jt(e.rot)}}labelPos(e,t){if(ut(e)){let n=ro(e.pos),r=t.clone().sub(n).normalize(),a=r.clone().applyQuaternion(jt(e.rot).invert()),i=R1(e.type,[e.size[0]/2,e.size[1]/2,e.size[2]/2],[a.x,a.y,a.z]);return n.addScaledVector(r,i+9)}if(Dt(e)){let n=Yn(e,N1(e));return n.addScaledVector(t.clone().sub(n).normalize(),9)}return ro(e.pos)}sync(e,t,n,r=this.doc){this.doc=r;let a=ni(t.viewBackgroundColor,t.theme);if(a!==this.paperHex||t.theme!==this.theme){this.paperHex=a,this.theme=t.theme;for(let c of this.objs.values())c.stale=!0;let l=t.theme==="dark";this.gridMat.uniforms.uColor.value.set(l?"#ffffff":"#000000"),this.gridMat.uniforms.uAlpha.value=l?.16:.13}this.gl.setClearColor(new He(a),1),this.grid.visible=t.gridOn,this.elements=e,this.files=n,this.state=t,this.byId=new Map(e.map(l=>[l.id,l])),this.layerOf=this.layers(e),this.ctx={byId:this.byId,layerOf:this.layerOf,mini:!1};let i=t.pendingEraseIds.length?new Set(t.pendingEraseIds):null,s=new Set;for(let l of e){s.add(l.id);let c=!!i&&(i.has(l.id)||l.type==="text"&&!!l.containerId&&i.has(l.containerId)),f=`${c?1:0}|${this.contextKey(l)}`,d=this.objs.get(l.id);d&&(d.stale||d.key!==f||d.el!==l&&!$F(d.el,l))&&(this.disposeObj(d),d=void 0),d||(d=this.build(l,l.opacity/100*(c?.25:1)),d.key=f,this.objs.set(l.id,d),this.root.add(d.group)),d.el=l,d.group.visible=l.id!==t.editingTextId}for(let[l,c]of this.objs)s.has(l)||(this.disposeObj(c),this.objs.delete(l));this.requestRender()}layers(e){let t=new Map,n=[];for(let r of e){if(!ut(r)||!en(r.type))continue;let a=new A(0,1,0).applyQuaternion(jt(r.rot)),i=ro(r.pos),s=Math.hypot(r.size[0],r.size[2])/2,l=0;for(let c of n)c.rank<l||Math.abs(c.n.dot(a))<.996||Math.abs(i.clone().sub(c.c).dot(c.n))<1.5&&i.distanceTo(c.c)<s+c.r&&(l=c.rank+1);l=Math.min(l,40),n.push({c:i,n:a,r:s,rank:l}),l&&t.set(r.id,l)}return t}contextKey(e){if(xt(e)){let n=this.doc?.scenes[e.sceneId];return`P${KF(n?.elements)}|${n?.name??""}|${this.texEpoch}`}let t=this.layerOf.get(e.id);if(t)return`L${t}`;if(e.type==="text"&&e.containerId){let n=this.byId.get(e.containerId);return n&&Dt(n)?"plate":""}return e.type==="image"?this.textures.get(e.fileId)?.tex?"ready":"wait":""}disposeObj(e){this.root.remove(e.group);for(let t of e.kids??[])this.disposeObj(t);for(let t of e.lines)t.dispose();for(let t of e.trash)t.dispose()}refreshText(){for(let e of this.objs.values())e.el.type==="text"&&(e.stale=!0);this.state&&this.sync(this.elements,this.state,this.files)}requestRender(){this.dirty=!0,!this.raf&&!this.disposed&&(this.raf=requestAnimationFrame(this.frame))}requestOverlay(){this.overlayDirty=!0,!this.raf&&!this.disposed&&(this.raf=requestAnimationFrame(this.frame))}tick(e,t){let n=this.poseIn(e.el,t);e.group.position.copy(n.pos),e.group.quaternion.copy(n.quat);let r=t.matrix?n.pos.clone().applyMatrix4(t.matrix):n.pos,a=t.quat?t.quat.clone().multiply(n.quat):n.quat,i=this.pxPerUnit(r)*t.scale;for(let s of e.lines)s.mat.linewidth=Math.min(64,Math.max(t.matrix?.6:.8,s.baseWidth*i)),t.matrix&&(s.mat.uniforms.depthBias.value=s.bias*t.scale);if(e.update&&e.update(t.camPos.clone().sub(n.pos).applyQuaternion(n.quat.clone().invert())),e.planeMats){let s=new A(0,1,0).applyQuaternion(a).transformDirection(this.camera.matrixWorldInverse),l=r.clone().applyMatrix4(this.camera.matrixWorldInverse).dot(s);for(let c of e.planeMats){let f=c.uniforms;f.planeN.value.copy(s),f.planeD.value=l}}if(e.tag&&e.tag.quaternion.copy(n.quat).invert().multiply(t.camQuat),e.kids&&e.mini){let s=e.mini.scale,l=new ft().compose(r,a,new A(1,1,1)).multiply(new ft().compose(e.mini.group.position,new Pt,new A(s,s,s))),c={camPos:this.camera.position.clone().applyMatrix4(l.clone().invert()),camQuat:a.clone().invert().multiply(this.camera.quaternion),byId:e.mini.byId,scale:t.scale*s,matrix:l,quat:a};for(let f of e.kids)this.tick(f,c)}}draw(){let e=this.mainSpace();for(let n of this.objs.values())n.group.visible&&this.tick(n,e);let t=this.distance*2.4+700;this.grid.position.set(this.cam.target.x,0,this.cam.target.z),this.grid.scale.set(t*2.2,1,t*2.2),this.gridMat.uniforms.uCenter.value.set(this.cam.target.x,0,this.cam.target.z),this.gridMat.uniforms.uFade.value=t,this.gl.render(this.scene,this.camera)}drawOverlay(){let e=this.overlay.getContext("2d");if(!e)return;let t=this.overlay.width/this.width;e.setTransform(t,0,0,t,0,0),e.clearRect(0,0,this.width,this.height),this.overlayPainter?.(e)}color(e){return new He(ni(e,this.theme))}lineMat(e,t,n,r){let a=new Rs({color:e.getHex(),linewidth:1,worldUnits:!1,transparent:t<1,opacity:t,depthWrite:t>=1});return n&&(a.dashed=!0,a.dashSize=n[0],a.gapSize=n[1]),a.uniforms.depthBias.value=r,a}fillMat(e,t,n,r=-1){let a=r>=0;return new Ro({vertexShader:GF,fragmentShader:WF,uniforms:{uColor:{value:e},uOpacity:{value:t},uShade:{value:n},uLift:{value:a?r:0}},side:no,transparent:t<1,depthWrite:t>=1,polygonOffset:!a,polygonOffsetFactor:1,polygonOffsetUnits:2})}planeLineMat(e,t,n,r,a){let i=this.lineMat(t,n,r,0),s=i.uniforms;return s.planeOn.value=1,s.planeLift.value=a,(e.planeMats??(e.planeMats=[])).push(i),i}build(e,t){let n={el:e,group:new qn,lines:[],trash:[],key:""};return ut(e)?(this.buildShape(n,e,t),xt(e)&&this.buildPortal(n,e,t)):Dt(e)?this.buildLinear(n,e,t):e.type==="freedraw"?this.buildFreedraw(n,e,t):e.type==="text"?this.buildText(n,e,t):this.buildImage(n,e,t),n}addLines(e,t,n,r,a){let i=new ag(t,n);return i.set(r,a),e.group.add(i.mesh),e.lines.push(i),i}dashOf(e){return e.strokeStyle==="dashed"?[8,8+e.strokeWidth]:e.strokeStyle==="dotted"?[1.5,6+e.strokeWidth]:null}buildShape(e,t,n){let r=en(t.type),a={...t,size:[Math.max(.02,t.size[0]),r?0:Math.max(.02,t.size[1]),Math.max(.02,t.size[2])]},i=Dx(a.seed),s=C1(a,i),l=[a.size[0]/2,a.size[1]/2,a.size[2]/2],c=r?(2*(this.ctx.layerOf.get(a.id)??0)+1)*eg:-1,f=1.4+a.roughness*1.3+a.strokeWidth*.4;if(a.backgroundColor!=="transparent"){let x=a.fillStyle==="solid",m;s.fill?(m=new Vo,m.setAttribute("position",new Rt(s.fill.positions,3)),m.setAttribute("normal",new Rt(s.fill.normals,3))):a.type==="ellipsoid"?(m=new Gl(1,44,28),m.scale(l[0],l[1],l[2])):(m=new bu(1,1,2,56,1),m.scale(l[0],l[1],l[2]));let I=this.fillMat(x?this.color(a.backgroundColor):new He(this.paperHex),n,x?.2:0,c),u=new Lt(m,I);if(u.frustumCulled=!1,e.group.add(u),e.trash.push(m,I),s.hachure.length){let g=r?this.planeLineMat(e,this.color(a.backgroundColor),n,null,c+.6*eg):this.lineMat(this.color(a.backgroundColor),n,null,.7);this.addLines(e,g,Math.max(.6,a.strokeWidth/2),new Float32Array(s.hachure))}}if(a.strokeColor==="transparent")return;let d=this.dashOf(a),p=a.strokeWidth+(d?.5:0),h=this.color(a.strokeColor);if(s.strokes.length){let{seg:x,dist:m}=rg(s.strokes,!!d);this.addLines(e,r?this.planeLineMat(e,h,n,d,c+eg):this.lineMat(h,n,d,f),p,x,m)}if(a.type==="ellipsoid"||a.type==="cylinder"){let x=E1(a,i),m=new Float32Array(T1(a.type,x)*6),I=this.addLines(e,this.lineMat(h,n,null,f),p,m),u=a.type==="ellipsoid"?A1:F1;e.update=g=>{u(l,[g.x,g.y,g.z],x,m),I.set(m)}}}buildLinear(e,t,n){if(t.points.length<2||t.strokeColor==="transparent")return;let r=Dx(t.seed),a=this.dashOf(t),i=!a,s=this.color(t.strokeColor),l=t.strokeWidth+(a?.5:0),c=1.4+t.roughness*1.3+t.strokeWidth*.4,f=[];if(t.round&&t.points.length>2)f=_1(t.points,r,t.roughness,i);else for(let w=0;w+1<t.points.length;w++)f.push(...ga(t.points[w],t.points[w+1],r,t.roughness,i));let{seg:d,dist:p}=rg(f,!!a);this.addLines(e,this.lineMat(s,n,a,c),l,d,p);let h=Ql(t),x=h.length/3,m=0;for(let w=3;w<h.length;w+=3)m+=Math.hypot(h[w]-h[w-3],h[w+1]-h[w-2],h[w+2]-h[w-1]);let I=[],u=(w,_)=>{if(!w||x<2)return;let R=_?x-1:0,P=new A(h[R*3],h[R*3+1],h[R*3+2]),N=new A;for(let j=1;j<x;j++){let H=_?x-1-j:j;if(N.set(P.x-h[H*3],P.y-h[H*3+1],P.z-h[H*3+2]),N.lengthSq()>1e-6)break}if(N.lengthSq()<1e-8)return;N.normalize();let O=Math.min((w==="arrow"?25:15)*(.7+.3*t.strokeWidth),m*.5),Z=[];for(let j=0;j<12;j++)Z.push((r()*2-1)*t.roughness*1.2);if(w==="dot"){let j=O*.32,H=new Gl(j,18,12),re=new Pn({color:s,transparent:n<1,opacity:n}),se=new Lt(H,re);se.position.copy(P).addScaledVector(N,-j),e.group.add(se),e.trash.push(H,re);return}let W={tip:P,dir:N,type:w,size:O,jit:Z};if(w==="triangle"){let j=new Vo;W.tri=new Ao(new Float32Array(9),3),j.setAttribute("position",W.tri);let H=new Pn({color:s,side:no,transparent:n<1,opacity:n}),re=new Lt(j,H);re.frustumCulled=!1,e.group.add(re),e.trash.push(j,H)}I.push(W)};if(u(t.startArrowhead,!1),u(t.endArrowhead,!0),!I.length)return;let g=I.reduce((w,_)=>w+(_.type==="arrow"?4:_.type==="triangle"?3:2),0),y=new Float32Array(g*6),v=this.addLines(e,this.lineMat(s,n,null,c),l,y),S=new A,b=new A,E=new A,T=new A;e.update=w=>{let _=0,R=(P,N,O,Z)=>{y[_++]=P.x+(O?O[Z]:0),y[_++]=P.y+(O?O[Z+1]:0),y[_++]=P.z+(O?O[Z+2]:0),y[_++]=N.x+(O?O[Z+3]:0),y[_++]=N.y+(O?O[Z+4]:0),y[_++]=N.z+(O?O[Z+5]:0)};for(let P of I){if(S.copy(w).sub(P.tip).cross(P.dir),S.lengthSq()<1e-8&&S.set(P.dir.y,-P.dir.x,0),S.lengthSq()<1e-8&&S.set(1,0,0),S.normalize(),P.type==="bar"){E.copy(P.tip).addScaledVector(S,P.size/2),T.copy(P.tip).addScaledVector(S,-P.size/2),R(E,T,null,0),R(E,T,P.jit,0);continue}let N=(P.type==="arrow"?20:25)*Math.PI/180;if(b.copy(P.tip).addScaledVector(P.dir,-P.size*Math.cos(N)),E.copy(b).addScaledVector(S,P.size*Math.sin(N)),T.copy(b).addScaledVector(S,-P.size*Math.sin(N)),P.type==="arrow")R(E,P.tip,null,0),R(T,P.tip,null,0),R(E,P.tip,P.jit,0),R(T,P.tip,P.jit,6);else{R(P.tip,E,null,0),R(E,T,null,0),R(T,P.tip,null,0);let O=P.tri;O.setXYZ(0,P.tip.x,P.tip.y,P.tip.z),O.setXYZ(1,E.x,E.y,E.z),O.setXYZ(2,T.x,T.y,T.z),O.needsUpdate=!0}}v.set(y)}}buildFreedraw(e,t,n){if(!t.points.length||t.strokeColor==="transparent")return;let r;if(t.points.length===1){let i=t.points[0];r=[i[0],i[1],i[2],i[0]+.02,i[1],i[2]]}else t.points.length===2?r=[...t.points[0],...t.points[1]]:r=Cs(t.points,3);let{seg:a}=rg([r],!1);this.addLines(e,this.lineMat(this.color(t.strokeColor),n,null,1.2+t.strokeWidth*.6),t.strokeWidth*2.2,a)}buildPortal(e,t,n){let r=this.doc?.scenes[t.sceneId],a=ni(t.strokeColor==="transparent"?"#1e1e1e":t.strokeColor,this.theme),i=Zx(r?.name??"untitled",15,2,"center",a,this.paperHex),s=new Vl(i.canvas);s.colorSpace=Io,s.anisotropy=Math.min(8,this.gl.capabilities.getMaxAnisotropy());let l=new Er(i.w,i.h),c=new Pn({map:s,transparent:!0,depthWrite:!1,side:no,opacity:n}),f=new Lt(l,c);if(f.renderOrder=2,f.position.set(0,t.size[1]/2+i.h/2+7,0),e.group.add(f),e.tag=f,e.trash.push(l,c,s),this.ctx.mini)return;let d=(r?.elements??[]).slice(0,500),p=new A(1/0,1/0,1/0),h=new A(-1/0,-1/0,-1/0);for(let y of d)if(!vo(y))for(let v of tn(y))p.min(v),h.max(v);if(!Number.isFinite(p.x))return;let x=Math.min(0,p.y),m=.8,I=Math.min(1.5,m*Math.min(t.size[0]/Math.max(1,h.x-p.x),t.size[1]/Math.max(1,h.y-x),t.size[2]/Math.max(1,h.z-p.z))),u=new qn;u.scale.setScalar(I),u.position.set(-((p.x+h.x)/2)*I,-t.size[1]/2+t.size[1]*(1-m)/2-x*I,-((p.z+h.z)/2)*I),e.group.add(u);let g=this.ctx;this.ctx={byId:new Map(d.map(y=>[y.id,y])),layerOf:this.layers(d),mini:!0},e.kids=d.map(y=>{let v=this.build(y,y.opacity/100*n);return u.add(v.group),v}),e.mini={group:u,scale:I,byId:this.ctx.byId},this.ctx=g}buildText(e,t,n){let r=t.containerId?this.ctx.byId.get(t.containerId):void 0,a=r&&Dt(r)?this.paperHex:null,i=Zx(t.text||" ",t.fontSize,t.fontFamily,t.textAlign,ni(t.strokeColor,this.theme),a),s=new Vl(i.canvas);s.colorSpace=Io,s.anisotropy=Math.min(8,this.gl.capabilities.getMaxAnisotropy());let l=new Er(i.w,i.h),c=new Pn({map:s,transparent:!0,depthWrite:!1,side:no,opacity:n}),f=new Lt(l,c);f.renderOrder=2,e.group.add(f),e.trash.push(l,c,s)}buildImage(e,t,n){let r=new Er(Math.max(1,t.size[0]),Math.max(1,t.size[1])),a=this.textures.get(t.fileId),i=this.files[t.fileId];if(!a&&i){let c={tex:null};a=c,this.textures.set(t.fileId,c);let f=new Image;f.onload=()=>{if(this.disposed)return;let d=new Fo(f);d.colorSpace=Io,d.anisotropy=Math.min(8,this.gl.capabilities.getMaxAnisotropy()),d.needsUpdate=!0,c.tex=d,this.texEpoch++,this.state&&this.sync(this.elements,this.state,this.files)},f.src=i.dataURL}let s=a?.tex?new Pn({map:a.tex,transparent:!0,side:no,opacity:n,alphaTest:.02}):new Pn({color:this.color("#ced4da"),transparent:!0,opacity:.5*n,side:no,depthWrite:!1}),l=new Lt(r,s);e.group.add(l),e.trash.push(r,s)}exportPNG(e){let t=this.gl.getPixelRatio(),n=this.grid.visible;this.gl.setPixelRatio(Math.min(4,Math.max(1,e.scale))),this.gl.setSize(this.width,this.height,!1),this.grid.visible=n&&e.grid,this.gl.setClearColor(new He(this.paperHex),e.background?1:0),this.draw();let r=this.gl.domElement.toDataURL("image/png");return this.gl.setPixelRatio(t),this.gl.setSize(this.width,this.height,!1),this.grid.visible=n,this.gl.setClearColor(new He(this.paperHex),1),this.requestRender(),r}thumbnail(e,t=132){let n={target:this.cam.target.clone(),theta:this.cam.theta,phi:this.cam.phi,zoom:this.cam.zoom},r=[];for(let[p,h]of this.objs)!e.has(p)&&h.group.visible&&(h.group.visible=!1,r.push(h.group));let a=this.grid.visible;this.grid.visible=!1;let i=this.onZoom,s=this.onCameraChange;this.onZoom=null,this.onCameraChange=null,this.cam.theta=.6,this.cam.phi=1,this.zoomToFit(this.elements.filter(p=>e.has(p.id))),this.gl.setClearColor(new He(this.paperHex),0),this.draw();let l=document.createElement("canvas");l.width=l.height=t*2;let c=this.gl.domElement,f=Math.min(c.width,c.height);l.getContext("2d").drawImage(c,(c.width-f)/2,(c.height-f)/2,f,f,0,0,l.width,l.height);let d=l.toDataURL("image/png");for(let p of r)p.visible=!0;return this.grid.visible=a,this.cam.target.copy(n.target),this.cam.theta=n.theta,this.cam.phi=n.phi,this.cam.zoom=n.zoom,this.gl.setClearColor(new He(this.paperHex),1),this.applyCamera(),this.onZoom=i,this.onCameraChange=s,d}};var Ps=At(Nn(),1);var p_={outline:{xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},filled:{xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"currentColor",stroke:"none"}};var Y=(o,e,t,n)=>{let r=(0,Ps.forwardRef)(({color:a="currentColor",size:i=24,stroke:s=2,title:l,className:c,children:f,...d},p)=>(0,Ps.createElement)("svg",{ref:p,...p_[o],width:i,height:i,color:a==="currentColor"?void 0:a,className:["tabler-icon",`tabler-icon-${e}`,c].filter(Boolean).join(" "),...o==="filled"?{fill:a}:{strokeWidth:s,stroke:a},...d},[l&&(0,Ps.createElement)("title",{key:"svg-title"},l),...n.map(([h,x])=>(0,Ps.createElement)(h,x)),...Array.isArray(f)?f:[f]]));return r.displayName=`${t}`,r};var jF=[["path",{d:"M4 6l16 0",key:"svg-0"}],["path",{d:"M8 12l8 0",key:"svg-1"}],["path",{d:"M6 18l12 0",key:"svg-2"}]],ig=Y("outline","align-center","AlignCenter",jF);var QF=[["path",{d:"M4 6l16 0",key:"svg-0"}],["path",{d:"M4 12l10 0",key:"svg-1"}],["path",{d:"M4 18l14 0",key:"svg-2"}]],sg=Y("outline","align-left","AlignLeft",QF);var JF=[["path",{d:"M4 6l16 0",key:"svg-0"}],["path",{d:"M10 12l10 0",key:"svg-1"}],["path",{d:"M6 18l14 0",key:"svg-2"}]],lg=Y("outline","align-right","AlignRight",JF);var eR=[["path",{d:"M9 14l-4 -4l4 -4",key:"svg-0"}],["path",{d:"M5 10h11a4 4 0 1 1 0 8h-1",key:"svg-1"}]],cg=Y("outline","arrow-back-up","ArrowBackUp",eR);var tR=[["path",{d:"M15 14l4 -4l-4 -4",key:"svg-0"}],["path",{d:"M19 10h-11a4 4 0 1 0 0 8h1",key:"svg-1"}]],fg=Y("outline","arrow-forward-up","ArrowForwardUp",tR);var oR=[["path",{d:"M5 12l14 0",key:"svg-0"}],["path",{d:"M15 16l4 -4",key:"svg-1"}],["path",{d:"M15 8l4 4",key:"svg-2"}]],ug=Y("outline","arrow-narrow-right","ArrowNarrowRight",oR);var nR=[["path",{d:"M12 5l0 14",key:"svg-0"}],["path",{d:"M18 11l-6 -6",key:"svg-1"}],["path",{d:"M6 11l6 -6",key:"svg-2"}]],nc=Y("outline","arrow-up","ArrowUp",nR);var rR=[["path",{d:"M6 20a2 2 0 1 0 -4 0a2 2 0 0 0 4 0",key:"svg-0"}],["path",{d:"M16 4a2 2 0 1 0 -4 0a2 2 0 0 0 4 0",key:"svg-1"}],["path",{d:"M16 20a2 2 0 1 0 -4 0a2 2 0 0 0 4 0",key:"svg-2"}],["path",{d:"M11 12a2 2 0 1 0 -4 0a2 2 0 0 0 4 0",key:"svg-3"}],["path",{d:"M21 12a2 2 0 1 0 -4 0a2 2 0 0 0 4 0",key:"svg-4"}],["path",{d:"M5.058 18.306l2.88 -4.606",key:"svg-5"}],["path",{d:"M10.061 10.303l2.877 -4.604",key:"svg-6"}],["path",{d:"M10.065 13.705l2.876 4.6",key:"svg-7"}],["path",{d:"M15.063 5.7l2.881 4.61",key:"svg-8"}]],rc=Y("outline","binary-tree","BinaryTree",rR);var aR=[["path",{d:"M5 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14",key:"svg-0"}],["path",{d:"M9 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14",key:"svg-1"}],["path",{d:"M5 8h4",key:"svg-2"}],["path",{d:"M9 16h4",key:"svg-3"}],["path",{d:"M13.803 4.56l2.184 -.53c.562 -.135 1.133 .19 1.282 .732l3.695 13.418a1.02 1.02 0 0 1 -.634 1.219l-.133 .041l-2.184 .53c-.562 .135 -1.133 -.19 -1.282 -.732l-3.695 -13.418a1.02 1.02 0 0 1 .634 -1.219l.133 -.041",key:"svg-4"}],["path",{d:"M14 9l4 -1",key:"svg-5"}],["path",{d:"M16 16l3.923 -.98",key:"svg-6"}]],di=Y("outline","books","Books",aR);var iR=[["path",{d:"M7 5a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -10",key:"svg-0"}],["path",{d:"M17 17v2a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2h2",key:"svg-1"}]],td=Y("outline","box-multiple","BoxMultiple",iR);var sR=[["path",{d:"M9 6l6 6l-6 6",key:"svg-0"}]],dg=Y("outline","chevron-right","ChevronRight",sR);var lR=[["path",{d:"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",key:"svg-0"}]],pg=Y("outline","circle","Circle",lR);var cR=[["path",{d:"M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2",key:"svg-0"}],["path",{d:"M9 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2",key:"svg-1"}]],hg=Y("outline","clipboard","Clipboard",cR);var fR=[["path",{d:"M7 8l-4 4l4 4",key:"svg-0"}],["path",{d:"M17 8l4 4l-4 4",key:"svg-1"}],["path",{d:"M14 4l-4 16",key:"svg-2"}]],mg=Y("outline","code","Code",fR);var uR=[["path",{d:"M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666",key:"svg-0"}],["path",{d:"M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1",key:"svg-1"}]],kr=Y("outline","copy","Copy",uR);var dR=[["path",{d:"M21 16.008v-8.018a1.98 1.98 0 0 0 -1 -1.717l-7 -4.008a2.016 2.016 0 0 0 -2 0l-7 4.008c-.619 .355 -1 1.01 -1 1.718v8.018c0 .709 .381 1.363 1 1.717l7 4.008a2.016 2.016 0 0 0 2 0l7 -4.008c.619 -.355 1 -1.01 1 -1.718",key:"svg-0"}],["path",{d:"M12 22v-10",key:"svg-1"}],["path",{d:"M12 12l8.73 -5.04",key:"svg-2"}],["path",{d:"M3.27 6.96l8.73 5.04",key:"svg-3"}]],Ds=Y("outline","cube","Cube",dR);var pR=[["path",{d:"M5 6a7 3 0 1 0 14 0a7 3 0 1 0 -14 0",key:"svg-0"}],["path",{d:"M5 6v12c0 1.657 3.134 3 7 3s7 -1.343 7 -3v-12",key:"svg-1"}]],od=Y("outline","cylinder","Cylinder",pR);var hR=[["path",{d:"M6 4h10l4 4v10a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2",key:"svg-0"}],["path",{d:"M10 14a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",key:"svg-1"}],["path",{d:"M14 4l0 4l-6 0l0 -4",key:"svg-2"}]],xg=Y("outline","device-floppy","DeviceFloppy",hR);var mR=[["path",{d:"M6 5h12l3 5l-8.5 9.5a.7 .7 0 0 1 -1 0l-8.5 -9.5l3 -5",key:"svg-0"}],["path",{d:"M10 12l-2 -2.2l.6 -1",key:"svg-1"}]],gg=Y("outline","diamond","Diamond",mR);var xR=[["path",{d:"M13 12v.01",key:"svg-0"}],["path",{d:"M3 21h18",key:"svg-1"}],["path",{d:"M5 21v-16a2 2 0 0 1 2 -2h6m4 10.5v7.5",key:"svg-2"}],["path",{d:"M21 7h-7m3 -3l-3 3l3 3",key:"svg-3"}]],ac=Y("outline","door-enter","DoorEnter",xR);var gR=[["path",{d:"M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2",key:"svg-0"}],["path",{d:"M7 11l5 5l5 -5",key:"svg-1"}],["path",{d:"M12 4l0 12",key:"svg-2"}]],ic=Y("outline","download","Download",gR);var IR=[["path",{d:"M19 20h-10.5l-4.21 -4.3a1 1 0 0 1 0 -1.41l10 -10a1 1 0 0 1 1.41 0l5 5a1 1 0 0 1 0 1.41l-9.2 9.3",key:"svg-0"}],["path",{d:"M18 13.3l-6.3 -6.3",key:"svg-1"}]],Ig=Y("outline","eraser","Eraser",IR);var yR=[["path",{d:"M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",key:"svg-0"}],["path",{d:"M4 8v-2a2 2 0 0 1 2 -2h2",key:"svg-1"}],["path",{d:"M4 16v2a2 2 0 0 0 2 2h2",key:"svg-2"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v2",key:"svg-3"}],["path",{d:"M16 20h2a2 2 0 0 0 2 -2v-2",key:"svg-4"}]],yg=Y("outline","focus-centered","FocusCentered",yR);var vR=[["path",{d:"M5 19l2.757 -7.351a1 1 0 0 1 .936 -.649h12.307a1 1 0 0 1 .986 1.164l-.996 5.211a2 2 0 0 1 -1.964 1.625h-14.026a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2h4l3 3h7a2 2 0 0 1 2 2v2",key:"svg-0"}]],vg=Y("outline","folder-open","FolderOpen",vR);var SR=[["path",{d:"M4 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",key:"svg-0"}],["path",{d:"M11 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",key:"svg-1"}],["path",{d:"M18 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",key:"svg-2"}],["path",{d:"M4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",key:"svg-3"}],["path",{d:"M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",key:"svg-4"}],["path",{d:"M18 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",key:"svg-5"}],["path",{d:"M4 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",key:"svg-6"}],["path",{d:"M11 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",key:"svg-7"}],["path",{d:"M18 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",key:"svg-8"}]],nd=Y("outline","grid-dots","GridDots",SR);var _R=[["path",{d:"M8 13v-7.5a1.5 1.5 0 0 1 3 0v6.5",key:"svg-0"}],["path",{d:"M11 5.5v-2a1.5 1.5 0 1 1 3 0v8.5",key:"svg-1"}],["path",{d:"M14 5.5a1.5 1.5 0 0 1 3 0v6.5",key:"svg-2"}],["path",{d:"M17 7.5a1.5 1.5 0 0 1 3 0v8.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7a69.74 69.74 0 0 1 -.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47",key:"svg-3"}]],Sg=Y("outline","hand-stop","HandStop",_R);var MR=[["path",{d:"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",key:"svg-0"}],["path",{d:"M12 17l0 .01",key:"svg-1"}],["path",{d:"M12 13.5a1.5 1.5 0 0 1 1 -1.5a2.6 2.6 0 1 0 -3 -4",key:"svg-2"}]],rd=Y("outline","help","Help",MR);var wR=[["path",{d:"M5 12l-2 0l9 -9l9 9l-2 0",key:"svg-0"}],["path",{d:"M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7",key:"svg-1"}],["path",{d:"M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6",key:"svg-2"}]],_a=Y("outline","home","Home",wR);var bR=[["path",{d:"M12 4l0 5",key:"svg-0"}],["path",{d:"M12 15l0 5",key:"svg-1"}],["path",{d:"M6 11a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -2",key:"svg-2"}]],_g=Y("outline","layout-align-center","LayoutAlignCenter",bR);var CR=[["path",{d:"M4 4l0 16",key:"svg-0"}],["path",{d:"M8 11a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -2",key:"svg-1"}]],Mg=Y("outline","layout-align-left","LayoutAlignLeft",CR);var ER=[["path",{d:"M20 4l0 16",key:"svg-0"}],["path",{d:"M4 11a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -2",key:"svg-1"}]],wg=Y("outline","layout-align-right","LayoutAlignRight",ER);var TR=[["path",{d:"M14 15.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0",key:"svg-0"}],["path",{d:"M3 19v-10.5a3.5 3.5 0 0 1 7 0v10.5",key:"svg-1"}],["path",{d:"M3 13h7",key:"svg-2"}],["path",{d:"M21 12v7",key:"svg-3"}]],bg=Y("outline","letter-case","LetterCase",TR);var AR=[["path",{d:"M4 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",key:"svg-0"}],["path",{d:"M16 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",key:"svg-1"}],["path",{d:"M7.5 16.5l9 -9",key:"svg-2"}]],Cg=Y("outline","line","Line",AR);var FR=[["path",{d:"M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -6",key:"svg-0"}],["path",{d:"M11 16a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",key:"svg-1"}],["path",{d:"M8 11v-5a4 4 0 0 1 8 0",key:"svg-2"}]],Eg=Y("outline","lock-open","LockOpen",FR);var RR=[["path",{d:"M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6",key:"svg-0"}],["path",{d:"M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0",key:"svg-1"}],["path",{d:"M8 11v-4a4 4 0 1 1 8 0v4",key:"svg-2"}]],Tg=Y("outline","lock","Lock",RR);var PR=[["path",{d:"M4 13v-8a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v8a2 2 0 0 0 6 0v-8a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v8a8 8 0 0 1 -16 0",key:"svg-0"}],["path",{d:"M4 8l5 0",key:"svg-1"}],["path",{d:"M15 8l4 0",key:"svg-2"}]],Ag=Y("outline","magnet","Magnet",PR);var DR=[["path",{d:"M4 6l16 0",key:"svg-0"}],["path",{d:"M4 12l16 0",key:"svg-1"}],["path",{d:"M4 18l16 0",key:"svg-2"}]],Fg=Y("outline","menu-2","Menu2",DR);var kR=[["path",{d:"M5 12l14 0",key:"svg-0"}]],Rg=Y("outline","minus","Minus",kR);var LR=[["path",{d:"M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008",key:"svg-0"}]],Pg=Y("outline","moon","Moon",LR);var BR=[["path",{d:"M12.859 21.652l8.845 -8.949a.984 .984 0 0 0 0 -1.407l-8.845 -8.948a1.233 1.233 0 0 0 -1.718 0l-8.845 8.949a.984 .984 0 0 0 0 1.407l8.845 8.949a1.234 1.234 0 0 0 1.718 -.001",key:"svg-0"}],["path",{d:"M2 12c.004 .086 .103 .178 .296 .246l8.845 2.632c.459 .163 1.259 .163 1.718 0l8.845 -2.632c.195 -.07 .294 -.156 .296 -.243",key:"svg-1"}],["path",{d:"M12 2.12v19.76",key:"svg-2"}]],Dg=Y("outline","octahedron","Octahedron",BR);var NR=[["path",{d:"M12 3l8 4.5l0 9l-8 4.5l-8 -4.5l0 -9l8 -4.5",key:"svg-0"}],["path",{d:"M12 12l8 -4.5",key:"svg-1"}],["path",{d:"M12 12l0 9",key:"svg-2"}],["path",{d:"M12 12l-8 -4.5",key:"svg-3"}],["path",{d:"M16 5.25l-8 4.5",key:"svg-4"}]],Qn=Y("outline","package","Package",NR);var OR=[["path",{d:"M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4",key:"svg-0"}],["path",{d:"M13.5 6.5l4 4",key:"svg-1"}]],pi=Y("outline","pencil","Pencil",OR);var UR=[["path",{d:"M15 8h.01",key:"svg-0"}],["path",{d:"M12.5 21h-6.5a3 3 0 0 1 -3 -3v-12a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v6.5",key:"svg-1"}],["path",{d:"M3 16l5 -5c.928 -.893 2.072 -.893 3 0l4 4",key:"svg-2"}],["path",{d:"M14 14l1 -1c.653 -.629 1.413 -.815 2.13 -.559",key:"svg-3"}],["path",{d:"M19 16v6",key:"svg-4"}],["path",{d:"M22 19l-3 3l-3 -3",key:"svg-5"}]],kg=Y("outline","photo-down","PhotoDown",UR);var zR=[["path",{d:"M15 8h.01",key:"svg-0"}],["path",{d:"M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12",key:"svg-1"}],["path",{d:"M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5",key:"svg-2"}],["path",{d:"M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3",key:"svg-3"}]],Lg=Y("outline","photo","Photo",zR);var HR=[["path",{d:"M12 5l0 14",key:"svg-0"}],["path",{d:"M5 12l14 0",key:"svg-1"}]],hi=Y("outline","plus","Plus",HR);var VR=[["path",{d:"M16.044 13.488l-1.266 -1.266l3.113 -2.09a1.2 1.2 0 0 0 -.309 -2.228l-13.582 -3.904l3.904 13.563a1.2 1.2 0 0 0 2.228 .308l2.09 -3.093l1.678 1.678",key:"svg-0"}],["path",{d:"M19 16l-2 3h4l-2 3",key:"svg-1"}]],ad=Y("outline","pointer-bolt","PointerBolt",VR);var GR=[["path",{d:"M7.904 17.563a1.2 1.2 0 0 0 2.228 .308l2.09 -3.093l4.907 4.907a1.067 1.067 0 0 0 1.509 0l1.047 -1.047a1.067 1.067 0 0 0 0 -1.509l-4.907 -4.907l3.113 -2.09a1.2 1.2 0 0 0 -.309 -2.228l-13.582 -3.904l3.904 13.563",key:"svg-0"}]],Bg=Y("outline","pointer","Pointer",GR);var WR=[["path",{d:"M3 7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",key:"svg-0"}],["path",{d:"M3 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",key:"svg-1"}],["path",{d:"M8.6 8.6l10.4 10.4",key:"svg-2"}],["path",{d:"M8.6 15.4l10.4 -10.4",key:"svg-3"}]],Ng=Y("outline","scissors","Scissors",WR);var qR=[["path",{d:"M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0",key:"svg-0"}],["path",{d:"M21 21l-6 -6",key:"svg-1"}]],Ma=Y("outline","search","Search",qR);var XR=[["path",{d:"M3 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",key:"svg-0"}],["path",{d:"M15 6a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",key:"svg-1"}],["path",{d:"M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",key:"svg-2"}],["path",{d:"M8.7 10.7l6.6 -3.4",key:"svg-3"}],["path",{d:"M8.7 13.3l6.6 3.4",key:"svg-4"}]],Og=Y("outline","share","Share",XR);var YR=[["path",{d:"M3 12c0 1.657 4.03 3 9 3s9 -1.343 9 -3",key:"svg-0"}],["path",{d:"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",key:"svg-1"}]],Ug=Y("outline","sphere","Sphere",YR);var KR=[["path",{d:"M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14",key:"svg-0"}]],zg=Y("outline","square","Square",KR);var ZR=[["path",{d:"M12 4l-8 4l8 4l8 -4l-8 -4",key:"svg-0"}],["path",{d:"M4 12l8 4l8 -4",key:"svg-1"}],["path",{d:"M4 16l8 4l8 -4",key:"svg-2"}]],sc=Y("outline","stack-2","Stack2",ZR);var $R=[["path",{d:"M4 8l8 4l8 -4l-8 -4l-8 4",key:"svg-0"}],["path",{d:"M12 16l-4 -2l-4 2l8 4l8 -4l-4 -2l-4 2",fill:"currentColor",key:"svg-1"}],["path",{d:"M8 10l-4 2l4 2m8 0l4 -2l-4 -2",key:"svg-2"}]],Hg=Y("outline","stack-back","StackBack",$R);var jR=[["path",{d:"M12 4l-8 4l8 4l8 -4l-8 -4",fill:"currentColor",key:"svg-0"}],["path",{d:"M8 14l-4 2l8 4l8 -4l-4 -2",key:"svg-1"}],["path",{d:"M8 10l-4 2l8 4l8 -4l-4 -2",key:"svg-2"}]],Vg=Y("outline","stack-front","StackFront",jR);var QR=[["path",{d:"M7 9.5l-3 1.5l8 4l8 -4l-3 -1.5",key:"svg-0"}],["path",{d:"M4 15l8 4l8 -4",key:"svg-1"}],["path",{d:"M12 11v-7",key:"svg-2"}],["path",{d:"M9 7l3 -3l3 3",key:"svg-3"}]],lc=Y("outline","stack-pop","StackPop",QR);var JR=[["path",{d:"M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0",key:"svg-0"}],["path",{d:"M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7",key:"svg-1"}]],Gg=Y("outline","sun","Sun",JR);var eP=[["path",{d:"M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",key:"svg-0"}],["path",{d:"M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0",key:"svg-1"}],["path",{d:"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",key:"svg-2"}]],Wg=Y("outline","target","Target",eP);var tP=[["path",{d:"M4 7l16 0",key:"svg-0"}],["path",{d:"M10 11l0 6",key:"svg-1"}],["path",{d:"M14 11l0 6",key:"svg-2"}],["path",{d:"M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12",key:"svg-3"}],["path",{d:"M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3",key:"svg-4"}]],wa=Y("outline","trash","Trash",tP);var oP=[["path",{d:"M12 3l-4 7h8l-4 -7",key:"svg-0"}],["path",{d:"M14 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0",key:"svg-1"}],["path",{d:"M4 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4",key:"svg-2"}]],qg=Y("outline","triangle-square-circle","TriangleSquareCircle",oP);var nP=[["path",{d:"M4 20l3 0",key:"svg-0"}],["path",{d:"M14 20l7 0",key:"svg-1"}],["path",{d:"M6.9 15l6.9 0",key:"svg-2"}],["path",{d:"M10.2 6.3l5.8 13.7",key:"svg-3"}],["path",{d:"M5 20l6 -16l2 0l7 16",key:"svg-4"}]],Xg=Y("outline","typography","Typography",nP);var rP=[["path",{d:"M18 6l-12 12",key:"svg-0"}],["path",{d:"M6 6l12 12",key:"svg-1"}]],ba=Y("outline","x","X",rP);var aP=[["path",{d:"M8 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0",key:"svg-0"}],["path",{d:"M16 16l-2.5 -2.5",key:"svg-1"}],["path",{d:"M3 7v-2a2 2 0 0 1 2 -2h2",key:"svg-2"}],["path",{d:"M3 17v2a2 2 0 0 0 2 2h2",key:"svg-3"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"svg-4"}],["path",{d:"M17 21h2a2 2 0 0 0 2 -2v-2",key:"svg-5"}]],cc=Y("outline","zoom-scan","ZoomScan",aP);var sd=At(Nn(),1);var S_=At(Nn(),1);var qt=At(Nn(),1);var me=At(Po(),1);function g_({value:o,onDone:e}){let[t,n]=(0,qt.useState)(o),r=(0,qt.useRef)(null);return(0,qt.useEffect)(()=>{r.current?.focus(),r.current?.select()},[]),(0,me.jsx)("input",{ref:r,className:"cd-name-input",value:t,"aria-label":"Name of the drawing",spellCheck:!1,onChange:a=>n(a.target.value),onClick:a=>a.stopPropagation(),onBlur:()=>e(t),onKeyDown:a=>{a.stopPropagation(),a.key==="Enter"&&e(t),a.key==="Escape"&&e(null)}})}function I_({ed:o}){let[e,t]=(0,qt.useState)(!1),n=Yl(o.doc,o.currentId),r=n.length>3?n.slice(-2):n,a=o.parentId?o.doc.scenes[o.parentId]:null;return(0,qt.useEffect)(()=>t(!1),[o.currentId]),(0,me.jsxs)("div",{className:"cd-island cd-nav",children:[(0,me.jsx)("button",{className:`cd-btn ${o.state.treeOpen?"active":""}`,title:"All drawings in this file",onMouseDown:Ne,onClick:()=>o.setState({treeOpen:!o.state.treeOpen}),children:(0,me.jsx)(rc,{})}),(0,me.jsxs)("button",{className:"cd-btn cd-up",title:a?`Up to "${a.name}" (${qe}+Shift+\u2191)`:`Shrink this whole drawing into a cube inside a new, bigger drawing (${qe}+Shift+\u2191). Undo brings it back`,onMouseDown:Ne,onClick:()=>o.goUp(),children:[a?(0,me.jsx)(nc,{}):(0,me.jsx)(Qn,{}),(0,me.jsx)("span",{children:a?"Up":"Shrink"})]}),(0,me.jsxs)("div",{className:"cd-crumbs",children:[n.length>r.length&&(0,me.jsx)("span",{className:"cd-crumb-more",title:Lx(o.doc,o.currentId),children:"\u2026"}),r.map((i,s)=>{let l=s===r.length-1,c=o.doc.scenes[i]?.name??"?";return(0,me.jsxs)("span",{className:"cd-crumb-wrap",children:[(s>0||n.length>r.length)&&(0,me.jsx)(dg,{className:"cd-crumb-sep"}),l&&e?(0,me.jsx)(g_,{value:c,onDone:f=>{t(!1),f!==null&&o.renameScene(i,f)}}):(0,me.jsx)("button",{className:`cd-crumb ${l?"current":""}`,title:l?"Double-click to rename":`Go to "${c}"`,onMouseDown:Ne,onClick:()=>{l||o.go(i)},onDoubleClick:()=>{l&&t(!0)},children:c})]},i)})]}),(0,me.jsx)("button",{className:"cd-btn",title:`Look up or create a drawing (${qe}+L)`,onMouseDown:Ne,onClick:()=>o.runCommand("lookup"),children:(0,me.jsx)(Ma,{})})]})}function y_({ed:o}){let[e,t]=(0,qt.useState)(null),n=(0,qt.useMemo)(()=>Uu(o.doc),[o.doc]);return o.state.treeOpen?(0,me.jsxs)("div",{className:"cd-island cd-tree",onWheel:r=>r.stopPropagation(),children:[(0,me.jsxs)("h3",{children:["Drawings",(0,me.jsx)("button",{className:"cd-btn",style:{width:28,height:28},title:"Close",onClick:()=>o.setState({treeOpen:!1}),children:(0,me.jsx)(ba,{})})]}),(0,me.jsx)("div",{className:"cd-tree-rows",children:n.map(r=>(0,me.jsxs)("div",{className:`cd-tree-row ${r.id===o.currentId?"current":""}`,style:{paddingLeft:6+r.depth*14},role:"button",tabIndex:0,title:r.path,onClick:()=>o.go(r.id),onDoubleClick:()=>t(r.id),onKeyDown:a=>{a.key==="Enter"&&o.go(r.id)},children:[r.depth===0?(0,me.jsx)(_a,{}):(0,me.jsx)(Ds,{}),e===r.id?(0,me.jsx)(g_,{value:r.name,onDone:a=>{t(null),a!==null&&o.renameScene(r.id,a)}}):(0,me.jsx)("span",{className:"cd-tree-name",children:r.name}),(0,me.jsxs)("span",{className:"cd-tree-actions",children:[(0,me.jsx)("button",{title:"New drawing inside this one",onClick:a=>{a.stopPropagation(),o.newChild(r.id)},children:(0,me.jsx)(hi,{})}),(0,me.jsx)("button",{title:"Rename",onClick:a=>{a.stopPropagation(),t(r.id)},children:(0,me.jsx)(pi,{})}),r.depth>0&&(0,me.jsx)("button",{title:"Delete this drawing and everything inside it",onClick:a=>{a.stopPropagation(),o.deleteScene(r.id)},children:(0,me.jsx)(wa,{})})]})]},r.id))}),(0,me.jsxs)("button",{className:"cd-pill",onMouseDown:Ne,onClick:()=>o.runCommand("lookup"),children:[(0,me.jsx)(Ma,{})," Look up ",(0,me.jsxs)("span",{className:"cd-short",children:[qe,"+L"]})]})]}):null}function dP(o,e,t){if(!t)return 2;if(o===t)return 0;if(o.startsWith(t))return 1;if(e.startsWith(t))return 2;if(o.includes(t))return 3;let n=0;for(let r of o)r===t[n]&&n++;return n===t.length?4:-1}function v_({ed:o}){let e=o.isTop?"":Lx(o.doc,o.currentId),[t,n]=(0,qt.useState)(e),[r,a]=(0,qt.useState)(0),i=(0,qt.useRef)(null),s=(0,qt.useRef)(null),l=(0,qt.useMemo)(()=>Uu(o.doc),[o.doc]);(0,qt.useEffect)(()=>{i.current?.focus(),i.current?.select()},[]);let c=t.trim().toLowerCase(),f=t.split(".").map(Ar).filter(Boolean).join("."),d=(0,qt.useMemo)(()=>{let m=l.map(u=>({row:u,s:dP(u.path.toLowerCase(),u.name.toLowerCase(),c)})).filter(u=>u.s>=0).sort((u,g)=>u.s-g.s||u.row.depth-g.row.depth||u.row.path.localeCompare(g.row.path)).map(u=>({kind:"go",id:u.row.id,path:u.row.path,depth:u.row.depth})),I=l.some(u=>u.path.toLowerCase()===f.toLowerCase());return f&&!I?[...m,{kind:"create",id:"",path:f,depth:0}]:m},[l,c,f]),p=Math.min(r,Math.max(0,d.length-1));(0,qt.useEffect)(()=>{s.current?.querySelector(".active")?.scrollIntoView({block:"nearest"})},[p]);let h=()=>o.setState({dialog:null}),x=m=>{m&&(h(),m.kind==="create"?o.openPath(m.path):o.go(m.id))};return(0,me.jsx)("div",{className:"cd-backdrop cd-lookup-backdrop",onPointerDown:m=>{m.target===m.currentTarget&&h()},children:(0,me.jsxs)("div",{className:"cd-island cd-lookup",role:"dialog","aria-label":"Look up a drawing",children:[(0,me.jsxs)("div",{className:"cd-lookup-field",children:[(0,me.jsx)(Ma,{}),(0,me.jsx)("input",{ref:i,value:t,placeholder:"Type a path, like backend.api","aria-label":"Path of the drawing",spellCheck:!1,autoComplete:"off",onChange:m=>{n(m.target.value),a(0)},onKeyDown:m=>{m.stopPropagation(),m.key==="ArrowDown"?(m.preventDefault(),a(Math.min(d.length-1,p+1))):m.key==="ArrowUp"?(m.preventDefault(),a(Math.max(0,p-1))):m.key==="Enter"?(m.preventDefault(),x(d[p])):m.key==="Tab"?(m.preventDefault(),d[p]&&(n(d[p].path),a(0))):(m.key==="Escape"||(m.metaKey||m.ctrlKey)&&m.key.toLowerCase()==="l")&&(m.preventDefault(),h())}})]}),(0,me.jsxs)("div",{className:"cd-lookup-list",ref:s,children:[d.map((m,I)=>(0,me.jsxs)("button",{className:`cd-lookup-item ${I===p?"active":""}`,onMouseEnter:()=>a(I),onMouseDown:Ne,onClick:()=>x(m),children:[m.kind==="create"?(0,me.jsx)(hi,{}):m.depth===0?(0,me.jsx)(_a,{}):(0,me.jsx)(Ds,{}),(0,me.jsx)("span",{className:"cd-lookup-path",children:m.kind==="create"?(0,me.jsxs)(me.Fragment,{children:["Create ",(0,me.jsx)("b",{children:m.path})]}):m.path}),m.kind==="go"&&m.id===o.currentId&&(0,me.jsx)("span",{className:"cd-short",children:"here"}),m.kind==="create"&&(0,me.jsx)("span",{className:"cd-short",children:"new drawing"})]},m.kind+m.id+m.path)),!d.length&&(0,me.jsx)("div",{className:"cd-empty",style:{padding:12},children:"Type a name to create a drawing."})]}),(0,me.jsxs)("div",{className:"cd-lookup-foot",children:[(0,me.jsxs)("span",{children:[(0,me.jsx)("kbd",{children:"\u2191"}),(0,me.jsx)("kbd",{children:"\u2193"})," choose"]}),(0,me.jsxs)("span",{children:[(0,me.jsx)("kbd",{children:"\u21B5"})," open or create"]}),(0,me.jsxs)("span",{children:[(0,me.jsx)("kbd",{children:"Tab"})," complete"]}),(0,me.jsxs)("span",{children:["dots make levels: ",(0,me.jsx)("b",{children:"a.b.c"})]})]})]})})}var Te=At(Po(),1),Ne=o=>o.preventDefault(),pP=[{tool:"hand",icon:(0,Te.jsx)(Sg,{}),label:"Hand (pan)",keys:"H"},{tool:"selection",icon:(0,Te.jsx)(Bg,{}),label:"Selection",keys:"V or 1",badge:"1"}],hP=[{tool:"box",icon:(0,Te.jsx)(Ds,{}),label:"Box",keys:"R or 2",badge:"2"},{tool:"diamond",icon:(0,Te.jsx)(Dg,{}),label:"Diamond",keys:"D or 3",badge:"3"},{tool:"ellipsoid",icon:(0,Te.jsx)(Ug,{}),label:"Sphere",keys:"O or 4",badge:"4"}],mP=[{tool:"rectangle",icon:(0,Te.jsx)(zg,{}),label:"Rectangle",keys:"R or 2",badge:"2"},{tool:"rhombus",icon:(0,Te.jsx)(gg,{}),label:"Diamond",keys:"D or 3",badge:"3"},{tool:"ellipse",icon:(0,Te.jsx)(pg,{}),label:"Ellipse",keys:"O or 4",badge:"4"}],xP=[{tool:"arrow",icon:(0,Te.jsx)(ug,{}),label:"Arrow",keys:"A or 5",badge:"5"},{tool:"line",icon:(0,Te.jsx)(Cg,{}),label:"Line",keys:"L or 6",badge:"6"},{tool:"freedraw",icon:(0,Te.jsx)(pi,{}),label:"Draw",keys:"P or 7",badge:"7"},{tool:"text",icon:(0,Te.jsx)(Xg,{}),label:"Text",keys:"T or 8",badge:"8"},{tool:"image",icon:(0,Te.jsx)(Lg,{}),label:"Insert image",keys:"9",badge:"9"},{tool:"eraser",icon:(0,Te.jsx)(Ig,{}),label:"Eraser",keys:"E or 0",badge:"0"}];function gP(o){let e=o.state;if(e.multiPoint)return"Click to add points. Press Enter or Escape, or double-click, to finish";switch(e.tool){case"box":case"diamond":case"ellipsoid":case"cylinder":return"Drag on the ground or on any face of a shape. Shift for equal sides, Alt to draw from the centre";case"rectangle":case"rhombus":case"ellipse":return"Drag a flat shape onto the ground or onto any face. Shift for equal sides. Rotate it afterwards to stand it up";case"arrow":return"Point at a shape until it lights up, then drag to another shape: the arrow stays attached to both";case"line":return"Drag for a single line, or click to place several points. Corners, edges and centres of faces catch the line";case"freedraw":return"Draw on the ground or straight onto a shape";case"text":return"Click to place text, or click a shape to label it";case"eraser":return"Drag across things to erase them";case"laser":return"Drag to point at things. Nothing is drawn";case"portal":return"Drag out a cube that holds its own drawing. Double-click it afterwards to go inside";case"hand":return"Drag to pan. Right-drag or Alt + scroll to orbit";default:return o.selected.length===1&&xt(o.selected[0])?"This cube holds a drawing. Double-click it, or press Enter, to go inside":e.selectedIds.length?"Drag to move: it snaps beside other shapes and climbs on top of them. Shift-drag lifts. Hold Ctrl/Cmd to move freely":"Right-drag or Alt + scroll to orbit. Scroll to pan. Ctrl/Cmd + scroll or pinch to zoom"}}function __({ed:o,host:e}){let t=o.state,[n,r]=(0,S_.useState)(!1),a=s=>{r(!1),o.setTool(s)},i=s=>(0,Te.jsxs)("button",{className:`cd-btn ${t.tool===s.tool?"active":""}`,title:`${s.label} (${s.keys})`,"aria-label":s.label,onMouseDown:Ne,onClick:()=>a(s.tool),children:[s.icon,s.badge&&(0,Te.jsx)("span",{className:"cd-key",children:s.badge})]},s.tool);return(0,Te.jsxs)("div",{className:"cd-top",children:[(0,Te.jsxs)("div",{className:"cd-top-left",children:[(0,Te.jsx)(M_,{ed:o,host:e}),(0,Te.jsx)(I_,{ed:o})]}),(0,Te.jsxs)("div",{className:"cd-top-mid",children:[(0,Te.jsxs)("div",{className:"cd-island cd-toolbar",children:[(0,Te.jsx)("button",{className:`cd-btn ${t.toolLocked?"active":""}`,title:"Keep the chosen tool active after drawing (Q)",onMouseDown:Ne,onClick:()=>o.setState({toolLocked:!t.toolLocked}),children:t.toolLocked?(0,Te.jsx)(Tg,{}):(0,Te.jsx)(Eg,{})}),(0,Te.jsx)("div",{className:"cd-divider"}),pP.map(i),(0,Te.jsxs)("div",{className:"cd-seg",role:"group","aria-label":"Draw flat or solid shapes",title:"Draw flat 2D shapes or solid 3D shapes (F)",children:[(0,Te.jsx)("button",{className:t.flatMode?"active":"",onMouseDown:Ne,onClick:()=>o.setFlatMode(!0),children:"2D"}),(0,Te.jsx)("button",{className:t.flatMode?"":"active",onMouseDown:Ne,onClick:()=>o.setFlatMode(!1),children:"3D"})]}),(t.flatMode?mP:hP).map(i),xP.map(i),(0,Te.jsx)("div",{className:"cd-divider"}),(0,Te.jsxs)("div",{className:"cd-more",children:[(0,Te.jsx)("button",{className:`cd-btn ${n||t.tool==="cylinder"||t.tool==="laser"||t.tool==="portal"?"active":""}`,title:"More tools",onMouseDown:Ne,onClick:()=>r(!n),children:t.tool==="cylinder"?(0,Te.jsx)(od,{}):t.tool==="laser"?(0,Te.jsx)(ad,{}):t.tool==="portal"?(0,Te.jsx)(Qn,{}):(0,Te.jsx)(qg,{})}),n&&(0,Te.jsxs)("div",{className:"cd-island cd-popover",children:[(0,Te.jsxs)("button",{className:"cd-item",onMouseDown:Ne,onClick:()=>a("cylinder"),children:[(0,Te.jsx)(od,{})," Cylinder ",(0,Te.jsx)("span",{className:"cd-short",children:"C"})]}),(0,Te.jsxs)("button",{className:"cd-item",onMouseDown:Ne,onClick:()=>a("portal"),children:[(0,Te.jsx)(Qn,{})," Cube with a drawing inside ",(0,Te.jsx)("span",{className:"cd-short",children:"N"})]}),(0,Te.jsxs)("button",{className:"cd-item",onMouseDown:Ne,onClick:()=>a("laser"),children:[(0,Te.jsx)(ad,{})," Laser pointer ",(0,Te.jsx)("span",{className:"cd-short",children:"K"})]})]})]})]}),(0,Te.jsx)("div",{className:"cd-hint",children:gP(o)})]}),(0,Te.jsxs)("div",{className:"cd-top-right",children:[e.kind!=="vscode"&&(0,Te.jsxs)("button",{className:"cd-pill primary",onMouseDown:Ne,onClick:()=>o.setState({dialog:"share"}),children:[(0,Te.jsx)(Og,{})," ",(0,Te.jsx)("span",{children:"Share"})]}),(0,Te.jsxs)("button",{className:`cd-pill ${t.libraryOpen?"active":""}`,onMouseDown:Ne,onClick:()=>o.setState({libraryOpen:!t.libraryOpen}),children:[(0,Te.jsx)(di,{})," ",(0,Te.jsx)("span",{children:"Library"})]})]})]})}var U=At(Po(),1),IP=typeof navigator<"u"&&/Mac|iPhone|iPad/.test(navigator.platform),qe=IP?"\u2318":"Ctrl";async function w_(o){let e=o.copy();if(e)try{await navigator.clipboard.writeText(e)}catch{}}async function yP(o){let e=null;try{e=await navigator.clipboard.readText()}catch{e=null}o.paste(e||null)}function vP(o){o.setState({menuOpen:!1,contextMenu:null}),o.confirm({title:"Clear the canvas?",message:"This removes everything from the drawing. You can still undo it.",confirmLabel:"Clear canvas",onConfirm:()=>o.resetScene()})}function M_({ed:o,host:e}){let t=o.state,n=()=>o.setState({menuOpen:!1}),r=a=>()=>{n(),a()};return(0,U.jsxs)("div",{className:"cd-menu-wrap",children:[(0,U.jsx)("button",{className:`cd-btn soft ${t.menuOpen?"active":""}`,style:{width:36,height:36},title:"Menu",onMouseDown:Ne,onClick:()=>o.setState({menuOpen:!t.menuOpen,contextMenu:null}),children:(0,U.jsx)(Fg,{})}),t.menuOpen&&(0,U.jsxs)("div",{className:"cd-island cd-menu",children:[e.kind!=="vscode"&&(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.openScenePicker()),children:[(0,U.jsx)(vg,{})," Open ",(0,U.jsxs)("span",{className:"cd-short",children:[qe,"+O"]})]}),e.canSaveFiles()&&(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.saveSceneFile()),children:[(0,U.jsx)(xg,{})," ",e.kind==="vscode"?"Save a copy":"Save to file",e.kind!=="vscode"&&(0,U.jsxs)("span",{className:"cd-short",children:[qe,"+S"]})]}),(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.setState({dialog:"export"})),children:[(0,U.jsx)(kg,{})," Export image ",(0,U.jsxs)("span",{className:"cd-short",children:[qe,"+Shift+E"]})]}),(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.runCommand("lookup")),children:[(0,U.jsx)(Ma,{})," Look up a drawing ",(0,U.jsxs)("span",{className:"cd-short",children:[qe,"+L"]})]}),(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.setState({treeOpen:!t.treeOpen})),children:[(0,U.jsx)(rc,{})," ",t.treeOpen?"Hide the list of drawings":"Show all drawings"]}),(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.setState({dialog:"help"})),children:[(0,U.jsx)(rd,{})," Help and shortcuts ",(0,U.jsx)("span",{className:"cd-short",children:"?"})]}),(0,U.jsxs)("button",{className:"cd-item danger",onClick:()=>vP(o),children:[(0,U.jsx)(wa,{})," Reset the canvas"]}),(0,U.jsx)("div",{className:"cd-sep"}),(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.renderer?.zoomToFit()),children:[(0,U.jsx)(cc,{})," Zoom to fit ",(0,U.jsx)("span",{className:"cd-short",children:"Shift+1"})]}),(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.renderer?.resetView()),children:[(0,U.jsx)(_a,{})," Reset view ",(0,U.jsx)("span",{className:"cd-short",children:"Home"})]}),(0,U.jsxs)("button",{className:"cd-item",onClick:()=>o.setState({gridOn:!t.gridOn}),children:[(0,U.jsx)(nd,{})," ",t.gridOn?"Hide grid":"Show grid"," ",(0,U.jsxs)("span",{className:"cd-short",children:[qe,"+'"]})]}),(0,U.jsxs)("button",{className:"cd-item",onClick:()=>o.setState({objectSnap:!t.objectSnap}),children:[(0,U.jsx)(Wg,{})," ",t.objectSnap?"Snapping to objects: on":"Snap to objects"," ",(0,U.jsx)("span",{className:"cd-short",children:"Alt+S"})]}),(0,U.jsxs)("button",{className:"cd-item",onClick:()=>o.setState({snapOn:!t.snapOn}),children:[(0,U.jsx)(Ag,{})," ",t.snapOn?"Snapping to grid: on":"Snap to grid"]}),(0,U.jsxs)("button",{className:"cd-item",onClick:()=>o.toggleTheme(),children:[t.theme==="dark"?(0,U.jsx)(Gg,{}):(0,U.jsx)(Pg,{})," ",t.theme==="dark"?"Light mode":"Dark mode",(0,U.jsx)("span",{className:"cd-short",children:"Alt+Shift+D"})]}),(0,U.jsx)("div",{className:"cd-sep"}),(0,U.jsx)("div",{className:"cd-label",children:"Canvas background"}),(0,U.jsx)("div",{className:"cd-row",style:{padding:"0 9px 6px"},children:d1.map(a=>(0,U.jsx)("button",{className:`cd-swatch ${t.viewBackgroundColor===a?"active":""}`,style:{background:a},title:a,onClick:()=>o.setState({viewBackgroundColor:a})},a))}),(0,U.jsxs)("div",{className:"cd-label",style:{marginBottom:2},children:[ql,", a 3D sketching whiteboard"]})]})]})}function b_({ed:o}){let e=o.renderer,t=o.state.zoom;return(0,U.jsxs)("div",{className:"cd-footer",children:[(0,U.jsxs)("div",{className:"cd-island cd-group",children:[(0,U.jsx)("button",{className:"cd-btn",title:`Zoom out (${qe} + -)`,onMouseDown:Ne,onClick:()=>e?.setZoom(t/1.2),children:(0,U.jsx)(Rg,{})}),(0,U.jsxs)("button",{className:"cd-zoom",title:"Reset zoom",onMouseDown:Ne,onClick:()=>e?.setZoom(1),children:[Math.round(t*100),"%"]}),(0,U.jsx)("button",{className:"cd-btn",title:`Zoom in (${qe} + +)`,onMouseDown:Ne,onClick:()=>e?.setZoom(t*1.2),children:(0,U.jsx)(hi,{})})]}),(0,U.jsxs)("div",{className:"cd-island cd-group",children:[(0,U.jsx)("button",{className:"cd-btn",title:`Undo (${qe} + Z)`,disabled:!o.canUndo,onMouseDown:Ne,onClick:()=>o.undo(),children:(0,U.jsx)(cg,{})}),(0,U.jsx)("button",{className:"cd-btn",title:`Redo (${qe} + Shift + Z)`,disabled:!o.canRedo,onMouseDown:Ne,onClick:()=>o.redo(),children:(0,U.jsx)(fg,{})})]})]})}function SP({ed:o}){let e=(0,sd.useRef)(null);return(0,sd.useEffect)(()=>{let t=o.renderer,n=e.current;if(!t||!n)return;let r=()=>{let c=t.camera.matrixWorldInverse.elements,f=o.state.theme==="dark",d=46,p=30,h=[],x=["x","y","z"];for(let m=0;m<3;m++){let I=c[m*4],u=c[m*4+1],g=c[m*4+2];for(let y of[1,-1]){let v=d+I*p*y,S=d-u*p*y,b=Xl[m],E=`${y>0?"+":"-"}${x[m]}`,T="";y>0?(T+=`<line x1="${d}" y1="${d}" x2="${v}" y2="${S}" stroke="${b}" stroke-width="2" stroke-linecap="round"/>`,T+=`<circle class="nub" data-view="${E}" cx="${v}" cy="${S}" r="8.5" fill="${b}"/>`,T+=`<text x="${v}" y="${S+3.5}" text-anchor="middle" fill="#fff">${x[m].toUpperCase()}</text>`):T+=`<circle class="nub" data-view="${E}" cx="${v}" cy="${S}" r="6.5" fill="${f?"#232329":"#ffffff"}" stroke="${b}" stroke-width="1.6" opacity="0.85"/>`,h.push({x:v,y:S,z:g*y,html:T})}}h.sort((m,I)=>m.z-I.z),n.innerHTML=h.map(m=>m.html).join("")};t.frameCallbacks.add(r),r();let a=null,i=c=>{let f=c.target.getAttribute?.("data-view")??null;a={x:c.clientX,y:c.clientY,view:f,moved:!1},n.setPointerCapture(c.pointerId),c.preventDefault()},s=c=>{if(!a)return;let f=c.clientX-a.x,d=c.clientY-a.y;!a.moved&&Math.hypot(f,d)<3||(a.moved=!0,t.orbit(f*1.6,d*1.6),a.x=c.clientX,a.y=c.clientY)},l=()=>{let c=a;if(a=null,!c||c.moved||!c.view)return;let f=Math.PI/2,p={"+x":[f,f],"-x":[-f,f],"+z":[0,f],"-z":[Math.PI,f],"+y":[t.cam.theta,.02],"-y":[t.cam.theta,Math.PI-.02]}[c.view];p&&t.setView(p[0],p[1])};return n.addEventListener("pointerdown",i),n.addEventListener("pointermove",s),n.addEventListener("pointerup",l),n.addEventListener("pointercancel",l),()=>{t.frameCallbacks.delete(r),n.removeEventListener("pointerdown",i),n.removeEventListener("pointermove",s),n.removeEventListener("pointerup",l),n.removeEventListener("pointercancel",l)}},[o]),(0,U.jsx)("svg",{ref:e,className:"cd-gizmo",viewBox:"0 0 92 92",role:"img","aria-label":"View direction. Drag to orbit, click an axis to look along it",children:(0,U.jsx)("title",{children:"Drag to orbit. Click an axis to look along it"})})}function C_({ed:o}){return(0,U.jsxs)("div",{className:"cd-br",children:[(0,U.jsx)(SP,{ed:o}),(0,U.jsxs)("div",{className:"cd-island cd-group",children:[(0,U.jsx)("button",{className:"cd-btn",title:"Reset view (Home)",onMouseDown:Ne,onClick:()=>o.renderer?.resetView(),children:(0,U.jsx)(_a,{})}),(0,U.jsx)("button",{className:"cd-btn",title:"Zoom to fit (Shift + 1)",onMouseDown:Ne,onClick:()=>o.renderer?.zoomToFit(),children:(0,U.jsx)(yg,{})}),(0,U.jsx)("button",{className:"cd-btn",title:"Help and shortcuts (?)",onMouseDown:Ne,onClick:()=>o.setState({dialog:"help"}),children:(0,U.jsx)(rd,{})})]})]})}function E_(){return(0,U.jsxs)("div",{className:"cd-welcome",children:[(0,U.jsxs)("svg",{width:"74",height:"74",viewBox:"0 0 74 74",fill:"none",stroke:"var(--accent)",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,U.jsx)("path",{d:"M37 7c9 4 17 9 26 14-8 6-17 10-26 15-9-5-17-9-26-15 9-5 17-10 26-14z"}),(0,U.jsx)("path",{d:"M11 22c1 10 0 20 1 30 8 5 16 10 25 15 0-10 1-20 0-30M63 21c1 11 0 21-1 31-8 5-16 9-25 15"}),(0,U.jsx)("path",{d:"M17 31l14 8M17 39l14 8M17 47l14 8",strokeWidth:"1.3",opacity:".7"})]}),(0,U.jsx)("h1",{children:ql}),(0,U.jsx)("p",{children:"Pick a tool and start sketching in 3D"}),(0,U.jsx)("table",{children:(0,U.jsxs)("tbody",{children:[(0,U.jsxs)("tr",{children:[(0,U.jsx)("td",{children:"Orbit"}),(0,U.jsx)("td",{children:"right-drag, or Alt + scroll"})]}),(0,U.jsxs)("tr",{children:[(0,U.jsx)("td",{children:"Pan"}),(0,U.jsx)("td",{children:"scroll, or Space + drag"})]}),(0,U.jsxs)("tr",{children:[(0,U.jsx)("td",{children:"Zoom"}),(0,U.jsxs)("td",{children:[qe," + scroll, or pinch"]})]}),(0,U.jsxs)("tr",{children:[(0,U.jsx)("td",{children:"Label a shape"}),(0,U.jsx)("td",{children:"double-click it"})]})]})})]})}function T_({ed:o}){let e=o.state.contextMenu;if(!e)return null;let t=o.selected,n=()=>o.setState({contextMenu:null}),r=s=>()=>{n(),s()},a=Math.min(e.x,window.innerWidth-220),i=Math.min(e.y,window.innerHeight-(t.length?330:220));return(0,U.jsxs)("div",{className:"cd-island cd-ctx",style:{left:Math.max(4,a),top:Math.max(4,i)},onContextMenu:s=>s.preventDefault(),children:[t.length>0&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>{w_(o).then(()=>o.deleteSelected())}),children:[(0,U.jsx)(Ng,{})," Cut ",(0,U.jsxs)("span",{className:"cd-short",children:[qe,"+X"]})]}),(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>void w_(o)),children:[(0,U.jsx)(kr,{})," Copy ",(0,U.jsxs)("span",{className:"cd-short",children:[qe,"+C"]})]})]}),(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>void yP(o)),children:[(0,U.jsx)(hg,{})," Paste ",(0,U.jsxs)("span",{className:"cd-short",children:[qe,"+V"]})]}),t.length>0?(0,U.jsxs)(U.Fragment,{children:[t.length===1&&xt(t[0])&&(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.goDown()),children:[(0,U.jsx)(ac,{})," Go inside ",(0,U.jsx)("span",{className:"cd-short",children:"Enter"})]}),(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.nestSelection()),children:[(0,U.jsx)(Qn,{})," Put inside a new cube"]}),(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.duplicateSelected()),children:[(0,U.jsx)(td,{})," Duplicate ",(0,U.jsxs)("span",{className:"cd-short",children:[qe,"+D"]})]}),t.length>1&&(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.groupSelected()),children:[(0,U.jsx)(sc,{})," Group ",(0,U.jsxs)("span",{className:"cd-short",children:[qe,"+G"]})]}),t.some(s=>s.groupIds.length>0)&&(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.ungroupSelected()),children:[(0,U.jsx)(lc,{})," Ungroup"]}),(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.addSelectionToLibrary()),children:[(0,U.jsx)(di,{})," Add to library"]}),(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.renderer?.zoomToFit(o.selected)),children:[(0,U.jsx)(cc,{})," Zoom to selection ",(0,U.jsx)("span",{className:"cd-short",children:"Shift+2"})]}),(0,U.jsx)("div",{className:"cd-sep"}),(0,U.jsxs)("button",{className:"cd-item danger",onClick:r(()=>o.deleteSelected()),children:[(0,U.jsx)(wa,{})," Delete"]})]}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.selectAll()),children:[(0,U.jsx)(td,{})," Select all ",(0,U.jsxs)("span",{className:"cd-short",children:[qe,"+A"]})]}),(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.goUp()),children:[o.isTop?(0,U.jsx)(Qn,{}):(0,U.jsx)(nc,{})," ",o.isTop?"Shrink this drawing into a cube":"Up one level"]}),(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.runCommand("lookup")),children:[(0,U.jsx)(Ma,{})," Look up a drawing ",(0,U.jsxs)("span",{className:"cd-short",children:[qe,"+L"]})]}),(0,U.jsx)("div",{className:"cd-sep"}),(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.setState({gridOn:!o.state.gridOn})),children:[(0,U.jsx)(nd,{})," ",o.state.gridOn?"Hide grid":"Show grid"]}),(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.renderer?.zoomToFit()),children:[(0,U.jsx)(cc,{})," Zoom to fit"]}),(0,U.jsxs)("button",{className:"cd-item",onClick:r(()=>o.renderer?.resetView()),children:[(0,U.jsx)(_a,{})," Reset view"]})]})]})}function A_({ed:o}){if(!o.state.libraryOpen)return null;let e=o.state.selectedIds.length>0;return(0,U.jsxs)("div",{className:"cd-island cd-library",onWheel:t=>t.stopPropagation(),children:[(0,U.jsxs)("h3",{children:["Library",(0,U.jsx)("button",{className:"cd-btn",style:{width:28,height:28},title:"Close",onClick:()=>o.setState({libraryOpen:!1}),children:(0,U.jsx)(ba,{})})]}),(0,U.jsxs)("button",{className:"cd-pill",disabled:!e,onMouseDown:Ne,onClick:()=>o.addSelectionToLibrary(),children:[(0,U.jsx)(hi,{})," Add selected shapes"]}),o.library.length===0?(0,U.jsx)("div",{className:"cd-empty",children:"Nothing here yet. Select something you drew and add it, then click it here any time to drop a copy into the scene."}):(0,U.jsx)("div",{className:"cd-lib-grid",children:o.library.map(t=>(0,U.jsxs)("div",{className:"cd-lib-item",role:"button",tabIndex:0,title:"Add to the scene",onClick:()=>o.insertLibraryItem(t),onKeyDown:n=>{n.key==="Enter"&&o.insertLibraryItem(t)},children:[(0,U.jsx)("img",{src:t.thumb,alt:t.name,draggable:!1}),(0,U.jsx)("button",{className:"cd-lib-x",title:"Remove from library",onClick:n=>{n.stopPropagation(),o.removeLibraryItem(t.id)},children:(0,U.jsx)(ba,{})})]},t.id))})]})}var Jn=At(Nn(),1);var ve=At(Po(),1);function fc({title:o,small:e,onClose:t,children:n}){return(0,ve.jsx)("div",{className:"cd-backdrop",onPointerDown:r=>{r.target===r.currentTarget&&t()},children:(0,ve.jsxs)("div",{className:`cd-island cd-dialog ${e?"small":""}`,role:"dialog","aria-label":o,children:[(0,ve.jsxs)("h2",{children:[o,(0,ve.jsx)("button",{className:"cd-btn",title:"Close",onClick:t,children:(0,ve.jsx)(ba,{})})]}),n]})})}function F_(o){let[e,t]=o.split(","),n=/:(.*?);/.exec(e)?.[1]??"image/png",r=atob(t),a=new Uint8Array(r.length);for(let i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return new Blob([a],{type:n})}var _P=({children:o})=>(0,ve.jsx)("kbd",{children:o});function MP({ed:o}){let e=t=>t.map(([n,r])=>(0,ve.jsxs)("div",{children:[(0,ve.jsx)("span",{children:n}),(0,ve.jsx)(_P,{children:r})]},n));return(0,ve.jsxs)(fc,{title:"Help and shortcuts",onClose:()=>o.setState({dialog:null}),children:[(0,ve.jsxs)("div",{className:"cd-keys",children:[(0,ve.jsx)("h4",{children:"Moving around"}),e([["Orbit","Right-drag / Alt + scroll"],["Pan","Scroll / Space + drag / H"],["Zoom",`${qe} + scroll / pinch`],["Zoom to fit","Shift + 1"],["Zoom to selection","Shift + 2"],["Reset view","Home"],["Look along an axis","Click the compass"],["Show or hide grid",`${qe} + '`]]),(0,ve.jsx)("h4",{children:"Drawings inside drawings"}),e([["Look up or create a drawing",`${qe} + L`],["Go inside a cube","Double-click / Enter"],["Up one level",`${qe} + Shift + \u2191`],["Shrink the top drawing into a cube",`${qe} + Shift + \u2191 at the top`],["Into the selected cube",`${qe} + Shift + \u2193`],["New cube with a drawing inside","N"],["Make a level in lookup","Type a dot: a.b.c"]]),(0,ve.jsx)("h4",{children:"Tools"}),e([["Selection","V or 1"],["Flat 2D or solid 3D shapes","F"],["Box / rectangle","R or 2"],["Diamond","D or 3"],["Sphere / ellipse","O or 4"],["Arrow","A or 5"],["Line","L or 6"],["Draw","P or 7"],["Text","T or 8"],["Insert image","9"],["Eraser","E or 0"],["Cylinder","C"],["Laser pointer","K"],["Hand","H"],["Keep tool active","Q"]]),(0,ve.jsx)("h4",{children:"Drawing"}),e([["Draw on a shape","Start on one of its faces"],["Attach an arrow","Start or end on a shape"],["Equal sides","Shift while dragging"],["Draw from the centre","Alt while dragging"],["Several line points","Click, click, then Enter"],["Label a shape or arrow","Double-click / Enter"],["Finish editing text",`Esc / ${qe} + Enter`]]),(0,ve.jsx)("h4",{children:"Editing"}),e([["Move along the ground","Drag"],["Stack on another shape","Drag onto it"],["Snap beside or in line with shapes","Drag near them"],["Move without snapping",`Hold ${qe}`],["Snap to objects on / off","Alt + S"],["Lift up or down","Shift + drag / \u25B2\u25BC handle"],["Resize one side","Drag a face dot"],["Scale","Drag a corner"],["Rotate (15\xB0 steps: Shift)","Drag a coloured dot"],["Duplicate",`${qe} + D / Alt + drag`],["Nudge","Arrow keys (Shift: 10)"],["Nudge up or down","PageUp / PageDown"],["Delete","Delete / Backspace"],["Group / ungroup",`${qe} + G / ${qe} + Shift + G`],["Select all",`${qe} + A`],["Copy / cut / paste",`${qe} + C / X / V`],["Undo / redo",`${qe} + Z / ${qe} + Shift + Z`],["Light or dark mode","Alt + Shift + D"]])]}),W1()&&(0,ve.jsx)("p",{style:{margin:"16px 0 0",color:"var(--muted)",fontSize:12},children:"This site counts visits and which tools get used, anonymously and without cookies (GoatCounter). Your drawings never leave your browser."})]})}function wP({ed:o,host:e}){let[t,n]=(0,Jn.useState)(!0),[r,a]=(0,Jn.useState)(!1),[i,s]=(0,Jn.useState)(2),[l,c]=(0,Jn.useState)(""),f=(0,Jn.useMemo)(()=>o.renderer?.exportPNG({scale:i,background:t,grid:r})??"",[o,t,r,i]),d=typeof ClipboardItem<"u"&&!!navigator.clipboard?.write,p=async()=>{o.onUsage?.("export-image");let x=await e.saveFile("cubidraw.png",F_(f));c(x?"":'Could not save from here. Right-click the picture and choose "Save image as".'),x&&e.kind==="web"&&o.setState({dialog:null})},h=async()=>{o.onUsage?.("export-image");try{await navigator.clipboard.write([new ClipboardItem({"image/png":F_(f)})]),o.toast("Image copied")}catch{c('Could not copy from here. Right-click the picture and choose "Copy image".')}};return(0,ve.jsxs)(fc,{title:"Export image",onClose:()=>o.setState({dialog:null}),children:[f&&(0,ve.jsx)("img",{className:"cd-preview",src:f,alt:"Preview of the exported picture"}),(0,ve.jsxs)("div",{className:"cd-opts",children:[(0,ve.jsxs)("label",{children:[(0,ve.jsx)("input",{type:"checkbox",checked:t,onChange:x=>n(x.target.checked)})," Background"]}),(0,ve.jsxs)("label",{children:[(0,ve.jsx)("input",{type:"checkbox",checked:r,onChange:x=>a(x.target.checked)})," Grid"]}),(0,ve.jsx)("span",{children:"Scale"}),[1,2,3].map(x=>(0,ve.jsxs)("button",{className:`cd-choice ${i===x?"active":""}`,onClick:()=>s(x),children:[x,"\xD7"]},x))]}),(0,ve.jsx)("p",{style:{margin:"12px 0 0",color:"var(--muted)"},children:l||"The picture shows the scene from the current camera angle."}),(0,ve.jsxs)("div",{className:"cd-actions",children:[d&&(0,ve.jsxs)("button",{className:"cd-pill",onClick:h,children:[(0,ve.jsx)(kr,{})," Copy to clipboard"]}),e.canSaveFiles()&&(0,ve.jsxs)("button",{className:"cd-pill primary",onClick:p,children:[(0,ve.jsx)(ic,{})," Save PNG"]})]})]})}function bP({ed:o,host:e}){let[t,n]=(0,Jn.useState)("");(0,Jn.useEffect)(()=>{if(!e.canShareLink)return;let i=!0;return e_(o.serialize()).then(s=>{i&&n(s)}),()=>{i=!1}},[o,e]);let r=async(i,s)=>{try{await navigator.clipboard.writeText(i),o.toast(s)}catch{o.toast("Could not copy from here")}},a=()=>o.setState({dialog:null});return e.canShareLink?(0,ve.jsxs)(fc,{title:"Share this drawing",small:!0,onClose:a,children:[(0,ve.jsx)("p",{children:"Anyone who opens this link gets their own copy of the drawing. Nothing is uploaded: the drawing travels inside the link itself."}),(0,ve.jsx)("input",{className:"cd-link",readOnly:!0,value:t||"Making the link\u2026",onFocus:i=>i.target.select(),"aria-label":"Link to this drawing"}),t.length>6e4&&(0,ve.jsx)("p",{style:{marginTop:10,color:"var(--danger)"},children:"This link is very long (pictures make it big) and some apps will cut it short. Saving to a file is safer."}),(0,ve.jsxs)("div",{className:"cd-actions",children:[(0,ve.jsxs)("button",{className:"cd-pill",onClick:()=>{a(),o.saveSceneFile()},children:[(0,ve.jsx)(ic,{})," Save to file"]}),(0,ve.jsxs)("button",{className:"cd-pill primary",disabled:!t,onClick:()=>{o.onUsage?.("share-link"),r(t,"Link copied")},children:[(0,ve.jsx)(kr,{})," Copy link"]})]})]}):(0,ve.jsxs)(fc,{title:"Share this drawing",small:!0,onClose:a,children:[(0,ve.jsxs)("p",{children:["To share the app itself, use the Share button of the page it is hosted on. To send someone this drawing, copy it and have them paste it into their own canvas (",qe," + V), or save it as a file they can open from the menu."]}),(0,ve.jsxs)("div",{className:"cd-actions",children:[e.canSaveFiles()&&(0,ve.jsxs)("button",{className:"cd-pill",onClick:()=>{a(),o.saveSceneFile()},children:[(0,ve.jsx)(ic,{})," Save to file"]}),(0,ve.jsxs)("button",{className:"cd-pill primary",onClick:()=>r(JSON.stringify(o.serialize()),"Drawing copied. Paste it into another canvas"),children:[(0,ve.jsx)(kr,{})," Copy drawing"]})]})]})}function R_({ed:o,host:e}){let t=o.confirmRequest;if(t)return(0,ve.jsxs)(fc,{title:t.title,small:!0,onClose:()=>o.closeConfirm(!1),children:[(0,ve.jsx)("p",{children:t.message}),(0,ve.jsxs)("div",{className:"cd-actions",children:[(0,ve.jsx)("button",{className:"cd-pill",onClick:()=>o.closeConfirm(!1),children:"Cancel"}),(0,ve.jsx)("button",{className:"cd-pill danger",onClick:()=>o.closeConfirm(!0),children:t.confirmLabel})]})]});switch(o.state.dialog){case"help":return(0,ve.jsx)(MP,{ed:o});case"export":return(0,ve.jsx)(wP,{ed:o,host:e});case"share":return(0,ve.jsx)(bP,{ed:o,host:e});case"lookup":return(0,ve.jsx)(v_,{ed:o});default:return null}}var Lr=At(Nn(),1);var q=At(Po(),1);function lo({title:o,children:e}){return(0,q.jsxs)("div",{children:[(0,q.jsx)("div",{className:"cd-sec-title",children:o}),e]})}function Ln({value:o,options:e,onChange:t}){return(0,q.jsx)("div",{className:"cd-row",children:e.map(n=>(0,q.jsx)("button",{className:`cd-choice ${n.value===o?"active":""}`,title:n.title,onMouseDown:Ne,onClick:()=>t(n.value),children:n.icon},String(n.value)))})}function P_({colors:o,value:e,onChange:t}){let[n,r]=(0,Lr.useState)(!1),[a,i]=(0,Lr.useState)(e);(0,Lr.useEffect)(()=>i(e),[e]);let s=(l,c,f)=>(0,q.jsx)("button",{className:`cd-swatch ${l==="transparent"?"none":""} ${l===e&&!f?"active":""}`,style:l==="transparent"?void 0:{background:l},title:l,onMouseDown:Ne,onClick:f??(()=>t(l))},c);return(0,q.jsxs)("div",{className:"cd-colors",children:[(0,q.jsxs)("div",{className:"cd-row",children:[o.map(l=>s(l,l)),(0,q.jsx)("div",{className:"cd-swatch-sep"}),s(e,"current",()=>r(!n))]}),n&&(0,q.jsxs)("div",{className:"cd-color-pop",children:[p1.map(l=>s(l,`m${l}`)),(0,q.jsx)("input",{value:a,spellCheck:!1,"aria-label":"Hex colour",onChange:l=>{i(l.target.value);let c=l.target.value.trim();Px(c)&&t(c.startsWith("#")?c:`#${c}`)}})]})]})}function Yg({value:o,onCommit:e,label:t}){let n=String(Math.round(o*10)/10),[r,a]=(0,Lr.useState)(n);return(0,Lr.useEffect)(()=>a(n),[n]),(0,q.jsx)("input",{className:"cd-num",value:r,"aria-label":t,inputMode:"decimal",onChange:s=>a(s.target.value),onBlur:()=>{let s=parseFloat(r);Number.isFinite(s)&&s!==Math.round(o*10)/10?e(s):a(n)},onKeyDown:s=>{s.key==="Enter"&&s.target.blur()}})}function CP({ed:o,sceneId:e}){let t=o.doc.scenes[e]?.name??"",[n,r]=(0,Lr.useState)(t);return(0,Lr.useEffect)(()=>r(t),[t]),(0,q.jsx)("input",{className:"cd-num",style:{height:29,fontFamily:"inherit",fontSize:13},value:n,"aria-label":"Name of the drawing inside",spellCheck:!1,onChange:a=>r(a.target.value),onBlur:()=>{n.trim()&&n!==t?o.renameScene(e,n):r(t)},onKeyDown:a=>{a.key==="Enter"&&a.target.blur()}})}var Bt=o=>(0,q.jsx)("svg",{viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:o}),Nt={hachure:Bt((0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("rect",{x:"3",y:"3",width:"14",height:"14",rx:"2"}),(0,q.jsx)("path",{d:"M4 12 12 4M5.5 16 16 5.5M10 16.5 16.5 10"})]})),cross:Bt((0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("rect",{x:"3",y:"3",width:"14",height:"14",rx:"2"}),(0,q.jsx)("path",{d:"M4 12 12 4M5.5 16 16 5.5M10 16.5 16.5 10M8 4l8 8M4 8l8 8M4.5 14l2 2"})]})),solid:Bt((0,q.jsx)("rect",{x:"3",y:"3",width:"14",height:"14",rx:"2",fill:"currentColor"})),w1:Bt((0,q.jsx)("path",{d:"M4 10h12",strokeWidth:"1.25"})),w2:Bt((0,q.jsx)("path",{d:"M4 10h12",strokeWidth:"2.75"})),w4:Bt((0,q.jsx)("path",{d:"M4 10h12",strokeWidth:"4.5"})),sSolid:Bt((0,q.jsx)("path",{d:"M3 10h14"})),sDashed:Bt((0,q.jsx)("path",{d:"M3 10h14",strokeDasharray:"3.5 3"})),sDotted:Bt((0,q.jsx)("path",{d:"M3 10h14",strokeDasharray:"0.5 3.2",strokeWidth:"2"})),r0:Bt((0,q.jsx)("path",{d:"M3 13c4-8 10-8 14 0"})),r1:Bt((0,q.jsx)("path",{d:"M3 12c2-6 4 3 6-2s4-6 8 1M3.5 13c3-5 3 2 6-1s4-6 7 0",strokeWidth:"1.1"})),r2:Bt((0,q.jsx)("path",{d:"M3 12c1-7 3 5 5-2s2 6 4-1 3-3 5 2M3 14c2-8 2 4 5-3s3 7 5-1 2 0 4 1",strokeWidth:"1.1"})),sharp:Bt((0,q.jsx)("path",{d:"M4 16V4h12"})),round:Bt((0,q.jsx)("path",{d:"M4 16v-6a6 6 0 0 1 6-6h6"})),hNone:Bt((0,q.jsx)("path",{d:"M3 10h14"})),hArrow:Bt((0,q.jsx)("path",{d:"M3 10h14M12 6l5 4-5 4"})),hTri:Bt((0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("path",{d:"M3 10h9"}),(0,q.jsx)("path",{d:"M11.5 6.5 17 10l-5.5 3.5z",fill:"currentColor"})]})),hBar:Bt((0,q.jsx)("path",{d:"M3 10h13M16 5.5v9"})),hDot:Bt((0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("path",{d:"M3 10h10"}),(0,q.jsx)("circle",{cx:"14.5",cy:"10",r:"2.5",fill:"currentColor"})]})),cam:Bt((0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("circle",{cx:"10",cy:"10",r:"3"}),(0,q.jsx)("path",{d:"M2.5 10s3-5.5 7.5-5.5S17.5 10 17.5 10s-3 5.5-7.5 5.5S2.5 10 2.5 10z"})]})),pin:Bt((0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("rect",{x:"4",y:"5",width:"12",height:"9",rx:"1.5",transform:"skewX(-12)"}),(0,q.jsx)("path",{d:"M10 14v3"})]}))},D_=[{value:null,title:"None",icon:Nt.hNone},{value:"arrow",title:"Arrow",icon:Nt.hArrow},{value:"triangle",title:"Triangle",icon:Nt.hTri},{value:"bar",title:"Bar",icon:Nt.hBar},{value:"dot",title:"Dot",icon:Nt.hDot}],EP=o=>(0,q.jsx)("span",{style:{display:"inline-flex",transform:"scaleX(-1)"},children:o});function k_({ed:o}){let e=o.state,t=o.selected,n=e.tool!=="selection"&&e.tool!=="hand"&&e.tool!=="eraser"&&e.tool!=="laser"&&e.tool!=="image";if(!t.length&&!n||e.editingTextId)return null;let r=new Set(t.length?t.map(S=>S.type):[e.tool]),a=t.length?o.elements.filter(S=>S.type==="text"&&S.containerId&&e.selectedIds.includes(S.containerId)):[],i=(...S)=>S.some(b=>r.has(b)),s=i("box","diamond","ellipsoid","cylinder","rectangle","rhombus","ellipse"),l=i("arrow","line"),c=i("text")||a.length>0,f=t[0],d=t.find(S=>S.type==="text")??a[0],p=t.find(S=>S.type==="arrow"),h=t.filter(S=>(S.type==="text"||S.type==="image")&&!vo(S)),x=S=>{let b=S==="fontFamily"||S==="fontSize"||S==="textAlign"?d:S==="startArrowhead"||S==="endArrowhead"?p:f;return b&&S in b?b[S]:e.style[S]},m=S=>o.applyStyle(S),I=x("backgroundColor"),u=t.length===1&&!vo(t[0])?t[0]:null,g=!!u&&(u.type==="text"||u.type==="image")&&u.billboard,y=u?new Ho().setFromQuaternion(jt(u.rot),"YXZ"):null,v=S=>S*180/Math.PI;return(0,q.jsxs)("div",{className:"cd-island cd-panel",onWheel:S=>S.stopPropagation(),children:[!(r.size===1&&r.has("image"))&&(0,q.jsx)(lo,{title:"Stroke",children:(0,q.jsx)(P_,{colors:f1,value:x("strokeColor"),onChange:S=>m({strokeColor:S})})}),s&&(0,q.jsx)(lo,{title:"Background",children:(0,q.jsx)(P_,{colors:u1,value:I,onChange:S=>m({backgroundColor:S})})}),s&&I!=="transparent"&&(0,q.jsx)(lo,{title:"Fill",children:(0,q.jsx)(Ln,{value:x("fillStyle"),onChange:S=>m({fillStyle:S}),options:[{value:"hachure",title:"Hachure",icon:Nt.hachure},{value:"cross-hatch",title:"Cross-hatch",icon:Nt.cross},{value:"solid",title:"Solid",icon:Nt.solid}]})}),(s||l||i("freedraw"))&&(0,q.jsx)(lo,{title:"Stroke width",children:(0,q.jsx)(Ln,{value:x("strokeWidth"),onChange:S=>m({strokeWidth:S}),options:[{value:1,title:"Thin",icon:Nt.w1},{value:2,title:"Bold",icon:Nt.w2},{value:4,title:"Extra bold",icon:Nt.w4}]})}),(s||l)&&(0,q.jsx)(lo,{title:"Stroke style",children:(0,q.jsx)(Ln,{value:x("strokeStyle"),onChange:S=>m({strokeStyle:S}),options:[{value:"solid",title:"Solid",icon:Nt.sSolid},{value:"dashed",title:"Dashed",icon:Nt.sDashed},{value:"dotted",title:"Dotted",icon:Nt.sDotted}]})}),(s||l)&&(0,q.jsx)(lo,{title:"Sloppiness",children:(0,q.jsx)(Ln,{value:x("roughness"),onChange:S=>m({roughness:S}),options:[{value:0,title:"Architect",icon:Nt.r0},{value:1,title:"Artist",icon:Nt.r1},{value:2,title:"Cartoonist",icon:Nt.r2}]})}),(i("box","diamond","rectangle","rhombus")||l)&&(0,q.jsx)(lo,{title:"Edges",children:(0,q.jsx)(Ln,{value:x("round"),onChange:S=>m({round:S}),options:[{value:!1,title:"Sharp",icon:Nt.sharp},{value:!0,title:"Round",icon:Nt.round}]})}),i("arrow")&&(0,q.jsxs)(lo,{title:"Arrowheads",children:[(0,q.jsx)("div",{className:"cd-row",style:{marginBottom:5},children:(0,q.jsx)(Ln,{value:x("startArrowhead"),onChange:S=>m({startArrowhead:S}),options:D_.map(S=>({...S,title:`Start: ${S.title}`,icon:EP(S.icon)}))})}),(0,q.jsx)(Ln,{value:x("endArrowhead"),onChange:S=>m({endArrowhead:S}),options:D_.map(S=>({...S,title:`End: ${S.title}`}))})]}),c&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(lo,{title:"Font family",children:(0,q.jsx)(Ln,{value:x("fontFamily"),onChange:S=>m({fontFamily:S}),options:[{value:1,title:"Hand-drawn",icon:(0,q.jsx)(pi,{})},{value:2,title:"Normal",icon:(0,q.jsx)(bg,{})},{value:3,title:"Code",icon:(0,q.jsx)(mg,{})}]})}),(0,q.jsx)(lo,{title:"Font size",children:(0,q.jsx)(Ln,{value:x("fontSize"),onChange:S=>m({fontSize:S}),options:[{value:16,title:"Small",icon:"S"},{value:20,title:"Medium",icon:"M"},{value:28,title:"Large",icon:"L"},{value:36,title:"Very large",icon:"XL"}]})}),(0,q.jsx)(lo,{title:"Text align",children:(0,q.jsx)(Ln,{value:x("textAlign"),onChange:S=>m({textAlign:S}),options:[{value:"left",title:"Left",icon:(0,q.jsx)(sg,{})},{value:"center",title:"Centre",icon:(0,q.jsx)(ig,{})},{value:"right",title:"Right",icon:(0,q.jsx)(lg,{})}]})})]}),h.length>0&&(0,q.jsx)(lo,{title:"Facing",children:(0,q.jsx)(Ln,{value:h[0].billboard,onChange:S=>o.setBillboard(S),options:[{value:!0,title:"Always face the camera",icon:Nt.cam},{value:!1,title:"Fixed in space (can be rotated)",icon:Nt.pin}]})}),u&&xt(u)&&(0,q.jsxs)(lo,{title:"Drawing inside this cube",children:[(0,q.jsx)(CP,{ed:o,sceneId:u.sceneId},u.sceneId),(0,q.jsxs)("button",{className:"cd-pill primary",style:{width:"100%",marginTop:7,justifyContent:"center"},onMouseDown:Ne,onClick:()=>o.go(u.sceneId),children:[(0,q.jsx)(ac,{})," Go inside"]})]}),(0,q.jsx)(lo,{title:"Opacity",children:(0,q.jsx)("input",{className:"cd-range",type:"range",min:0,max:100,step:10,value:x("opacity"),"aria-label":"Opacity",onChange:S=>m({opacity:Number(S.target.value)})})}),u&&(0,q.jsxs)(lo,{title:"Position, size, rotation",children:[(0,q.jsxs)("div",{className:"cd-fields",children:[(0,q.jsx)("span",{title:"Position",children:"P"}),[0,1,2].map(S=>(0,q.jsx)(Yg,{label:`Position ${"XYZ"[S]}`,value:u.pos[S],onCommit:b=>o.setPosition(S,b)},S))]}),!pn(u)&&u.type!=="text"&&(0,q.jsxs)("div",{className:"cd-fields",children:[(0,q.jsx)("span",{title:"Size: width, height, depth",children:"S"}),[0,1,2].map(S=>u.type==="image"&&S===2||en(u.type)&&S===1?(0,q.jsx)("span",{},S):(0,q.jsx)(Yg,{label:`Size ${"WHD"[S]}`,value:u.size[S],onCommit:b=>o.setSize(S,b)},S))]}),y&&!g&&(0,q.jsxs)("div",{className:"cd-fields",children:[(0,q.jsx)("span",{title:"Rotation in degrees",children:"R"}),[0,1,2].map(S=>(0,q.jsx)(Yg,{label:`Rotation ${"XYZ"[S]}`,value:v([y.x,y.y,y.z][S]),onCommit:b=>o.setRotation(S,b)},S))]})]}),t.length>1&&(0,q.jsx)(lo,{title:"Align",children:[0,1,2].map(S=>(0,q.jsxs)("div",{className:"cd-row",style:{marginBottom:4},children:[(0,q.jsx)("span",{className:"cd-axis",style:{width:14},children:"XYZ"[S]}),(0,q.jsx)("button",{className:"cd-choice",title:`Align to lowest ${"XYZ"[S]}`,onMouseDown:Ne,onClick:()=>o.align(S,"min"),children:(0,q.jsx)(Mg,{})}),(0,q.jsx)("button",{className:"cd-choice",title:`Centre on ${"XYZ"[S]}`,onMouseDown:Ne,onClick:()=>o.align(S,"center"),children:(0,q.jsx)(_g,{})}),(0,q.jsx)("button",{className:"cd-choice",title:`Align to highest ${"XYZ"[S]}`,onMouseDown:Ne,onClick:()=>o.align(S,"max"),children:(0,q.jsx)(wg,{})})]},S))}),t.length>0&&(0,q.jsx)(lo,{title:"Actions",children:(0,q.jsxs)("div",{className:"cd-row",children:[(0,q.jsx)("button",{className:"cd-choice",title:"Duplicate (Ctrl/Cmd + D)",onMouseDown:Ne,onClick:()=>o.duplicateSelected(),children:(0,q.jsx)(kr,{})}),(0,q.jsx)("button",{className:"cd-choice",title:"Delete",onMouseDown:Ne,onClick:()=>o.deleteSelected(),children:(0,q.jsx)(wa,{})}),t.length>1&&(0,q.jsx)("button",{className:"cd-choice",title:"Group (Ctrl/Cmd + G)",onMouseDown:Ne,onClick:()=>o.groupSelected(),children:(0,q.jsx)(sc,{})}),t.some(S=>S.groupIds.length>0)&&(0,q.jsx)("button",{className:"cd-choice",title:"Ungroup (Ctrl/Cmd + Shift + G)",onMouseDown:Ne,onClick:()=>o.ungroupSelected(),children:(0,q.jsx)(lc,{})}),(0,q.jsx)("button",{className:"cd-choice",title:"Add to library",onMouseDown:Ne,onClick:()=>o.addSelectionToLibrary(),children:(0,q.jsx)(di,{})}),t.some(S=>en(S.type))&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("button",{className:"cd-choice",title:"Bring to front (on top of flat shapes it overlaps)",onMouseDown:Ne,onClick:()=>o.reorder("front"),children:(0,q.jsx)(Vg,{})}),(0,q.jsx)("button",{className:"cd-choice",title:"Send to back (under flat shapes it overlaps)",onMouseDown:Ne,onClick:()=>o.reorder("back"),children:(0,q.jsx)(Hg,{})})]})]})})]})}var Xt=At(Po(),1);function L_({ed:o,host:e}){(0,er.useSyncExternalStore)(o.subscribe,o.getVersion);let t=(0,er.useRef)(null),n=(0,er.useRef)(null),r=(0,er.useRef)(null),[a,i]=(0,er.useState)(!1);(0,er.useEffect)(()=>{let f=t.current,d=new ed(f);o.renderer=d,d.onZoom=h=>{h!==o.state.zoom&&o.setState({zoom:h})};let p=new Zu(o,d,f);return o.ix=p,o.fileKeys=e.kind!=="vscode",o.openImagePicker=()=>n.current?.click(),o.openScenePicker=()=>r.current?.click(),o.saveSceneFile=()=>{o.onUsage?.("save-file");let h=new Blob([JSON.stringify(o.serialize(),null,2)],{type:"application/json"});e.saveFile(e.sceneFileName(),h).then(x=>{x||o.toast("Saving files is not available here")})},i(!0),e.start().then(()=>U1()).then(()=>o.refitText()),()=>{p.dispose(),d.dispose(),o.renderer=null}},[o,e]);let s=o.state,l=o.elements.length===0&&s.tool==="selection"&&!s.dialog&&!o.confirmRequest,c=Object.keys(o.doc.scenes).length===1;return(0,Xt.jsxs)("div",{className:`cd-app ${s.theme} ${s.treeOpen?"tree-open":""}`,children:[(0,Xt.jsx)("div",{className:"cd-canvas",ref:t}),a&&(0,Xt.jsxs)("div",{className:"cd-ui",children:[l&&c&&(0,Xt.jsx)(E_,{}),l&&!c&&(0,Xt.jsx)("div",{className:"cd-welcome cd-welcome-small",children:(0,Xt.jsx)("p",{children:"Nothing in this drawing yet. Pick a tool and start, or go back up with the Up button."})}),(0,Xt.jsx)(__,{ed:o,host:e}),(0,Xt.jsx)(y_,{ed:o}),(0,Xt.jsx)(k_,{ed:o}),(0,Xt.jsx)(A_,{ed:o}),(0,Xt.jsx)(b_,{ed:o}),(0,Xt.jsx)(C_,{ed:o}),(0,Xt.jsx)(T_,{ed:o}),s.toast&&(0,Xt.jsx)("div",{className:"cd-toast",role:"status",children:s.toast}),(0,Xt.jsx)(R_,{ed:o,host:e})]}),(0,Xt.jsx)("input",{ref:n,type:"file",accept:"image/png,image/jpeg,image/gif,image/webp,image/svg+xml",hidden:!0,onChange:f=>{let d=f.target.files?.[0];f.target.value="",d&&o.addImage(d)}}),(0,Xt.jsx)("input",{ref:r,type:"file",accept:".cubidraw,.json,application/json",hidden:!0,onChange:async f=>{let d=f.target.files?.[0];if(f.target.value="",!d)return;let p=ci(await d.text());if(!p){o.toast("That file is not a Cubidraw drawing");return}o.replaceScene(p),p.appState?.camera&&o.renderer?.setCamera(p.appState.camera),o.toast(`Opened ${d.name}`)}})]})}var O_=At(Po(),1),ld=new Wu,N_=t_(ld);q1(N_.kind);ld.onUsage=Y1;window.cubidraw=ld;(0,B_.createRoot)(document.getElementById("root")).render((0,O_.jsx)(L_,{ed:ld,host:N_}));})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

@tabler/icons-react/dist/esm/defaultAttributes.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/createReactComponent.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconAlignCenter.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconAlignLeft.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconAlignRight.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconArrowBackUp.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconArrowForwardUp.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconArrowNarrowRight.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconArrowUp.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconBinaryTree.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconBooks.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconBoxMultiple.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconChevronRight.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconCircle.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconClipboard.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconCode.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconCopy.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconCube.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconCylinder.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconDeviceFloppy.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconDiamond.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconDoorEnter.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconDownload.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconEraser.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconFocusCentered.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconFolderOpen.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconGridDots.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconHandStop.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconHelp.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconHome.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconLayoutAlignCenter.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconLayoutAlignLeft.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconLayoutAlignRight.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconLetterCase.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconLine.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconLockOpen.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconLock.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconMagnet.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconMenu2.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconMinus.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconMoon.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconOctahedron.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconPackage.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconPencil.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconPhotoDown.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconPhoto.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconPlus.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconPointerBolt.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconPointer.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconScissors.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconSearch.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconShare.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconSphere.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconSquare.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconStack2.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconStackBack.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconStackFront.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconStackPop.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconSun.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconTarget.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconTrash.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconTriangleSquareCircle.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconTypography.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconX.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/icons/IconZoomScan.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)

@tabler/icons-react/dist/esm/tabler-icons-react.mjs:
  (**
   * @license @tabler/icons-react v3.62.0 - MIT
   *
   * This source code is licensed under the MIT license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
