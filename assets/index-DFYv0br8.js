var To=Object.defineProperty;var Do=(e,t,s)=>t in e?To(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var I=(e,t,s)=>Do(e,typeof t!="symbol"?t+"":t,s);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function s(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=s(i);fetch(i.href,o)}})();const Wt={GAS_URL:"daxi_grade_sys_gas_url",SESSION:"daxi_grade_sys_session_v4"},Zs=/^https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_-]+\/exec$/,Io=300*1e3,Oo=new Set(["getStudentScores","getTeacherClassData","getAdminClasses","getAdminClassData","getAdminGradeCohortData","getAdminOverview"]),Ro=new Set(["logout","logoutAdmin","changeTeacherPassword","changeStudentPassword","autoResizeColumns","updateHomeroomTeachers","adminImportHistoricalGrades"]),ue=new Map,fe=new Map,Eo="https://script.google.com/macros/s/AKfycby0G1hk9Z3OxFq7uR5leRMZqHhNqYypZRzvByvQlYcV_0AoE-Y9fPnHoTsPcu9IJw_1yQ/exec";function Ri(e){const t=String(e||"").trim();return t?Zs.test(t):!0}function Ce(){ue.clear(),fe.clear()}function ts(){if(typeof window<"u"&&window.location&&window.location.hostname.includes("script.google.com"))return window.location.href.split("?")[0].split("#")[0];const e=localStorage.getItem(Wt.GAS_URL);return e&&Zs.test(e.trim())?e.trim():Eo}function es(e){const t=String(e||"").trim();return t&&!Zs.test(t)?!1:(Ce(),t?localStorage.setItem(Wt.GAS_URL,t):localStorage.removeItem(Wt.GAS_URL),!0)}function Qt(){try{const e=sessionStorage.getItem(Wt.SESSION);return e?JSON.parse(e):null}catch{return null}}function Ds(e){Ce(),sessionStorage.setItem(Wt.SESSION,JSON.stringify(e))}function Js(){Ce(),sessionStorage.removeItem(Wt.SESSION);try{localStorage.removeItem(Wt.SESSION)}catch{}}function No(e){if(!e||typeof e!="object")return JSON.stringify(e);const t=Object.keys(e).filter(n=>n!=="authToken"&&e[n]!==void 0).sort(),s={};return t.forEach(n=>{s[n]=e[n]}),JSON.stringify(s)}function qt(e){if(e===null||typeof e!="object")return e;if(typeof structuredClone=="function")try{return structuredClone(e)}catch{}return JSON.parse(JSON.stringify(e))}async function tt(e,t={},s={}){Ro.has(e)&&Ce();const n=ts(),i={action:e,authToken:Qt()?.authToken,...t},o=Oo.has(e)&&typeof window<"u",a=!!(s&&s.forceRefresh),r=i.authToken||"anon",l=o?`${r}::${e}::${No(t)}`:"";if(o&&!a){const h=ue.get(l);if(h&&Date.now()-h.ts<Io)return qt(h.data);if(fe.has(l)){const f=await fe.get(l);return qt(f)}}else o&&a&&ue.delete(l);const c=(async()=>{if(typeof window<"u"&&window.google?.script?.run)try{const b=await new Promise((p,g)=>{window.google.script.run.withSuccessHandler(p).withFailureHandler(g).requestApiBridge(i)});return o&&b&&b.success&&ue.set(l,{ts:Date.now(),data:qt(b)}),b}catch{return{success:!1,message:"系統服務暫時無法回應，請稍後重試或洽教務處註冊組。"}}const h=typeof AbortController<"u"?new AbortController:null,u=h?setTimeout(()=>h.abort(),e==="getAdminGradeCohortData"?45e3:25e3):null;try{const b=await fetch(n,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(i),signal:h?h.signal:void 0});if(!b.ok)throw new Error(`GAS 伺服器回應錯誤 (狀態碼 ${b.status})`);const p=await b.json();return o&&p&&p.success&&ue.set(l,{ts:Date.now(),data:qt(p)}),p}catch(b){return b&&b.name==="AbortError"?{success:!1,timeout:!0,message:"伺服器回應較慢（連線逾時），請稍後點擊重新整理再試。"}:{success:!1,message:"無法連線至校務服務，請稍後重試；如持續發生，請洽教務處註冊組。"}}finally{u!==null&&clearTimeout(u)}})();if(o&&!a){fe.set(l,c);try{const h=await c;return qt(h)}finally{fe.delete(l)}}const d=await c;return o?qt(d):d}/*!
 * @kurkle/color v0.3.4
 * https://github.com/kurkle/color#readme
 * (c) 2024 Jukka Kurkela
 * Released under the MIT License
 */function Pe(e){return e+.5|0}const At=(e,t,s)=>Math.max(Math.min(e,s),t);function pe(e){return At(Pe(e*2.55),0,255)}function Tt(e){return At(Pe(e*255),0,255)}function kt(e){return At(Pe(e/2.55)/100,0,1)}function mn(e){return At(Pe(e*100),0,100)}const ct={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,A:10,B:11,C:12,D:13,E:14,F:15,a:10,b:11,c:12,d:13,e:14,f:15},Is=[..."0123456789ABCDEF"],Bo=e=>Is[e&15],Fo=e=>Is[(e&240)>>4]+Is[e&15],De=e=>(e&240)>>4===(e&15),jo=e=>De(e.r)&&De(e.g)&&De(e.b)&&De(e.a);function Ho(e){var t=e.length,s;return e[0]==="#"&&(t===4||t===5?s={r:255&ct[e[1]]*17,g:255&ct[e[2]]*17,b:255&ct[e[3]]*17,a:t===5?ct[e[4]]*17:255}:(t===7||t===9)&&(s={r:ct[e[1]]<<4|ct[e[2]],g:ct[e[3]]<<4|ct[e[4]],b:ct[e[5]]<<4|ct[e[6]],a:t===9?ct[e[7]]<<4|ct[e[8]]:255})),s}const zo=(e,t)=>e<255?t(e):"";function Wo(e){var t=jo(e)?Bo:Fo;return e?"#"+t(e.r)+t(e.g)+t(e.b)+zo(e.a,t):void 0}const Vo=/^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/;function Ei(e,t,s){const n=t*Math.min(s,1-s),i=(o,a=(o+e/30)%12)=>s-n*Math.max(Math.min(a-3,9-a,1),-1);return[i(0),i(8),i(4)]}function qo(e,t,s){const n=(i,o=(i+e/60)%6)=>s-s*t*Math.max(Math.min(o,4-o,1),0);return[n(5),n(3),n(1)]}function Go(e,t,s){const n=Ei(e,1,.5);let i;for(t+s>1&&(i=1/(t+s),t*=i,s*=i),i=0;i<3;i++)n[i]*=1-t-s,n[i]+=t;return n}function Uo(e,t,s,n,i){return e===i?(t-s)/n+(t<s?6:0):t===i?(s-e)/n+2:(e-t)/n+4}function Qs(e){const s=e.r/255,n=e.g/255,i=e.b/255,o=Math.max(s,n,i),a=Math.min(s,n,i),r=(o+a)/2;let l,c,d;return o!==a&&(d=o-a,c=r>.5?d/(2-o-a):d/(o+a),l=Uo(s,n,i,d,o),l=l*60+.5),[l|0,c||0,r]}function tn(e,t,s,n){return(Array.isArray(t)?e(t[0],t[1],t[2]):e(t,s,n)).map(Tt)}function en(e,t,s){return tn(Ei,e,t,s)}function Yo(e,t,s){return tn(Go,e,t,s)}function Ko(e,t,s){return tn(qo,e,t,s)}function Ni(e){return(e%360+360)%360}function Xo(e){const t=Vo.exec(e);let s=255,n;if(!t)return;t[5]!==n&&(s=t[6]?pe(+t[5]):Tt(+t[5]));const i=Ni(+t[2]),o=+t[3]/100,a=+t[4]/100;return t[1]==="hwb"?n=Yo(i,o,a):t[1]==="hsv"?n=Ko(i,o,a):n=en(i,o,a),{r:n[0],g:n[1],b:n[2],a:s}}function Zo(e,t){var s=Qs(e);s[0]=Ni(s[0]+t),s=en(s),e.r=s[0],e.g=s[1],e.b=s[2]}function Jo(e){if(!e)return;const t=Qs(e),s=t[0],n=mn(t[1]),i=mn(t[2]);return e.a<255?`hsla(${s}, ${n}%, ${i}%, ${kt(e.a)})`:`hsl(${s}, ${n}%, ${i}%)`}const vn={x:"dark",Z:"light",Y:"re",X:"blu",W:"gr",V:"medium",U:"slate",A:"ee",T:"ol",S:"or",B:"ra",C:"lateg",D:"ights",R:"in",Q:"turquois",E:"hi",P:"ro",O:"al",N:"le",M:"de",L:"yello",F:"en",K:"ch",G:"arks",H:"ea",I:"ightg",J:"wh"},yn={OiceXe:"f0f8ff",antiquewEte:"faebd7",aqua:"ffff",aquamarRe:"7fffd4",azuY:"f0ffff",beige:"f5f5dc",bisque:"ffe4c4",black:"0",blanKedOmond:"ffebcd",Xe:"ff",XeviTet:"8a2be2",bPwn:"a52a2a",burlywood:"deb887",caMtXe:"5f9ea0",KartYuse:"7fff00",KocTate:"d2691e",cSO:"ff7f50",cSnflowerXe:"6495ed",cSnsilk:"fff8dc",crimson:"dc143c",cyan:"ffff",xXe:"8b",xcyan:"8b8b",xgTMnPd:"b8860b",xWay:"a9a9a9",xgYF:"6400",xgYy:"a9a9a9",xkhaki:"bdb76b",xmagFta:"8b008b",xTivegYF:"556b2f",xSange:"ff8c00",xScEd:"9932cc",xYd:"8b0000",xsOmon:"e9967a",xsHgYF:"8fbc8f",xUXe:"483d8b",xUWay:"2f4f4f",xUgYy:"2f4f4f",xQe:"ced1",xviTet:"9400d3",dAppRk:"ff1493",dApskyXe:"bfff",dimWay:"696969",dimgYy:"696969",dodgerXe:"1e90ff",fiYbrick:"b22222",flSOwEte:"fffaf0",foYstWAn:"228b22",fuKsia:"ff00ff",gaRsbSo:"dcdcdc",ghostwEte:"f8f8ff",gTd:"ffd700",gTMnPd:"daa520",Way:"808080",gYF:"8000",gYFLw:"adff2f",gYy:"808080",honeyMw:"f0fff0",hotpRk:"ff69b4",RdianYd:"cd5c5c",Rdigo:"4b0082",ivSy:"fffff0",khaki:"f0e68c",lavFMr:"e6e6fa",lavFMrXsh:"fff0f5",lawngYF:"7cfc00",NmoncEffon:"fffacd",ZXe:"add8e6",ZcSO:"f08080",Zcyan:"e0ffff",ZgTMnPdLw:"fafad2",ZWay:"d3d3d3",ZgYF:"90ee90",ZgYy:"d3d3d3",ZpRk:"ffb6c1",ZsOmon:"ffa07a",ZsHgYF:"20b2aa",ZskyXe:"87cefa",ZUWay:"778899",ZUgYy:"778899",ZstAlXe:"b0c4de",ZLw:"ffffe0",lime:"ff00",limegYF:"32cd32",lRF:"faf0e6",magFta:"ff00ff",maPon:"800000",VaquamarRe:"66cdaa",VXe:"cd",VScEd:"ba55d3",VpurpN:"9370db",VsHgYF:"3cb371",VUXe:"7b68ee",VsprRggYF:"fa9a",VQe:"48d1cc",VviTetYd:"c71585",midnightXe:"191970",mRtcYam:"f5fffa",mistyPse:"ffe4e1",moccasR:"ffe4b5",navajowEte:"ffdead",navy:"80",Tdlace:"fdf5e6",Tive:"808000",TivedBb:"6b8e23",Sange:"ffa500",SangeYd:"ff4500",ScEd:"da70d6",pOegTMnPd:"eee8aa",pOegYF:"98fb98",pOeQe:"afeeee",pOeviTetYd:"db7093",papayawEp:"ffefd5",pHKpuff:"ffdab9",peru:"cd853f",pRk:"ffc0cb",plum:"dda0dd",powMrXe:"b0e0e6",purpN:"800080",YbeccapurpN:"663399",Yd:"ff0000",Psybrown:"bc8f8f",PyOXe:"4169e1",saddNbPwn:"8b4513",sOmon:"fa8072",sandybPwn:"f4a460",sHgYF:"2e8b57",sHshell:"fff5ee",siFna:"a0522d",silver:"c0c0c0",skyXe:"87ceeb",UXe:"6a5acd",UWay:"708090",UgYy:"708090",snow:"fffafa",sprRggYF:"ff7f",stAlXe:"4682b4",tan:"d2b48c",teO:"8080",tEstN:"d8bfd8",tomato:"ff6347",Qe:"40e0d0",viTet:"ee82ee",JHt:"f5deb3",wEte:"ffffff",wEtesmoke:"f5f5f5",Lw:"ffff00",LwgYF:"9acd32"};function Qo(){const e={},t=Object.keys(yn),s=Object.keys(vn);let n,i,o,a,r;for(n=0;n<t.length;n++){for(a=r=t[n],i=0;i<s.length;i++)o=s[i],r=r.replace(o,vn[o]);o=parseInt(yn[a],16),e[r]=[o>>16&255,o>>8&255,o&255]}return e}let Ie;function ta(e){Ie||(Ie=Qo(),Ie.transparent=[0,0,0,0]);const t=Ie[e.toLowerCase()];return t&&{r:t[0],g:t[1],b:t[2],a:t.length===4?t[3]:255}}const ea=/^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/;function sa(e){const t=ea.exec(e);let s=255,n,i,o;if(t){if(t[7]!==n){const a=+t[7];s=t[8]?pe(a):At(a*255,0,255)}return n=+t[1],i=+t[3],o=+t[5],n=255&(t[2]?pe(n):At(n,0,255)),i=255&(t[4]?pe(i):At(i,0,255)),o=255&(t[6]?pe(o):At(o,0,255)),{r:n,g:i,b:o,a:s}}}function na(e){return e&&(e.a<255?`rgba(${e.r}, ${e.g}, ${e.b}, ${kt(e.a)})`:`rgb(${e.r}, ${e.g}, ${e.b})`)}const ys=e=>e<=.0031308?e*12.92:Math.pow(e,1/2.4)*1.055-.055,Gt=e=>e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4);function ia(e,t,s){const n=Gt(kt(e.r)),i=Gt(kt(e.g)),o=Gt(kt(e.b));return{r:Tt(ys(n+s*(Gt(kt(t.r))-n))),g:Tt(ys(i+s*(Gt(kt(t.g))-i))),b:Tt(ys(o+s*(Gt(kt(t.b))-o))),a:e.a+s*(t.a-e.a)}}function Oe(e,t,s){if(e){let n=Qs(e);n[t]=Math.max(0,Math.min(n[t]+n[t]*s,t===0?360:1)),n=en(n),e.r=n[0],e.g=n[1],e.b=n[2]}}function Bi(e,t){return e&&Object.assign(t||{},e)}function wn(e){var t={r:0,g:0,b:0,a:255};return Array.isArray(e)?e.length>=3&&(t={r:e[0],g:e[1],b:e[2],a:255},e.length>3&&(t.a=Tt(e[3]))):(t=Bi(e,{r:0,g:0,b:0,a:1}),t.a=Tt(t.a)),t}function oa(e){return e.charAt(0)==="r"?sa(e):Xo(e)}class ke{constructor(t){if(t instanceof ke)return t;const s=typeof t;let n;s==="object"?n=wn(t):s==="string"&&(n=Ho(t)||ta(t)||oa(t)),this._rgb=n,this._valid=!!n}get valid(){return this._valid}get rgb(){var t=Bi(this._rgb);return t&&(t.a=kt(t.a)),t}set rgb(t){this._rgb=wn(t)}rgbString(){return this._valid?na(this._rgb):void 0}hexString(){return this._valid?Wo(this._rgb):void 0}hslString(){return this._valid?Jo(this._rgb):void 0}mix(t,s){if(t){const n=this.rgb,i=t.rgb;let o;const a=s===o?.5:s,r=2*a-1,l=n.a-i.a,c=((r*l===-1?r:(r+l)/(1+r*l))+1)/2;o=1-c,n.r=255&c*n.r+o*i.r+.5,n.g=255&c*n.g+o*i.g+.5,n.b=255&c*n.b+o*i.b+.5,n.a=a*n.a+(1-a)*i.a,this.rgb=n}return this}interpolate(t,s){return t&&(this._rgb=ia(this._rgb,t._rgb,s)),this}clone(){return new ke(this.rgb)}alpha(t){return this._rgb.a=Tt(t),this}clearer(t){const s=this._rgb;return s.a*=1-t,this}greyscale(){const t=this._rgb,s=Pe(t.r*.3+t.g*.59+t.b*.11);return t.r=t.g=t.b=s,this}opaquer(t){const s=this._rgb;return s.a*=1+t,this}negate(){const t=this._rgb;return t.r=255-t.r,t.g=255-t.g,t.b=255-t.b,this}lighten(t){return Oe(this._rgb,2,t),this}darken(t){return Oe(this._rgb,2,-t),this}saturate(t){return Oe(this._rgb,1,t),this}desaturate(t){return Oe(this._rgb,1,-t),this}rotate(t){return Zo(this._rgb,t),this}}/*!
 * Chart.js v4.5.1
 * https://www.chartjs.org
 * (c) 2025 Chart.js Contributors
 * Released under the MIT License
 */function yt(){}const aa=(()=>{let e=0;return()=>e++})();function z(e){return e==null}function K(e){if(Array.isArray&&Array.isArray(e))return!0;const t=Object.prototype.toString.call(e);return t.slice(0,7)==="[object"&&t.slice(-6)==="Array]"}function B(e){return e!==null&&Object.prototype.toString.call(e)==="[object Object]"}function J(e){return(typeof e=="number"||e instanceof Number)&&isFinite(+e)}function bt(e,t){return J(e)?e:t}function E(e,t){return typeof e>"u"?t:e}const ra=(e,t)=>typeof e=="string"&&e.endsWith("%")?parseFloat(e)/100*t:+e;function q(e,t,s){if(e&&typeof e.call=="function")return e.apply(s,t)}function H(e,t,s,n){let i,o,a;if(K(e))for(o=e.length,i=0;i<o;i++)t.call(s,e[i],i);else if(B(e))for(a=Object.keys(e),o=a.length,i=0;i<o;i++)t.call(s,e[a[i]],a[i])}function ss(e,t){let s,n,i,o;if(!e||!t||e.length!==t.length)return!1;for(s=0,n=e.length;s<n;++s)if(i=e[s],o=t[s],i.datasetIndex!==o.datasetIndex||i.index!==o.index)return!1;return!0}function ns(e){if(K(e))return e.map(ns);if(B(e)){const t=Object.create(null),s=Object.keys(e),n=s.length;let i=0;for(;i<n;++i)t[s[i]]=ns(e[s[i]]);return t}return e}function Fi(e){return["__proto__","prototype","constructor"].indexOf(e)===-1}function la(e,t,s,n){if(!Fi(e))return;const i=t[e],o=s[e];B(i)&&B(o)?Se(i,o,n):t[e]=ns(o)}function Se(e,t,s){const n=K(t)?t:[t],i=n.length;if(!B(e))return e;s=s||{};const o=s.merger||la;let a;for(let r=0;r<i;++r){if(a=n[r],!B(a))continue;const l=Object.keys(a);for(let c=0,d=l.length;c<d;++c)o(l[c],e,a,s)}return e}function ve(e,t){return Se(e,t,{merger:ca})}function ca(e,t,s){if(!Fi(e))return;const n=t[e],i=s[e];B(n)&&B(i)?ve(n,i):Object.prototype.hasOwnProperty.call(t,e)||(t[e]=ns(i))}const _n={"":e=>e,x:e=>e.x,y:e=>e.y};function da(e){const t=e.split("."),s=[];let n="";for(const i of t)n+=i,n.endsWith("\\")?n=n.slice(0,-1)+".":(s.push(n),n="");return s}function ha(e){const t=da(e);return s=>{for(const n of t){if(n==="")break;s=s&&s[n]}return s}}function $e(e,t){return(_n[t]||(_n[t]=ha(t)))(e)}function sn(e){return e.charAt(0).toUpperCase()+e.slice(1)}const is=e=>typeof e<"u",Dt=e=>typeof e=="function",kn=(e,t)=>{if(e.size!==t.size)return!1;for(const s of e)if(!t.has(s))return!1;return!0};function ua(e){return e.type==="mouseup"||e.type==="click"||e.type==="contextmenu"}const Z=Math.PI,lt=2*Z,fa=lt+Z,os=Number.POSITIVE_INFINITY,pa=Z/180,rt=Z/2,Et=Z/4,Sn=Z*2/3,ji=Math.log10,te=Math.sign;function ye(e,t,s){return Math.abs(e-t)<s}function $n(e){const t=Math.round(e);e=ye(e,t,e/1e3)?t:e;const s=Math.pow(10,Math.floor(ji(e))),n=e/s;return(n<=1?1:n<=2?2:n<=5?5:10)*s}function ba(e){const t=[],s=Math.sqrt(e);let n;for(n=1;n<s;n++)e%n===0&&(t.push(n),t.push(e/n));return s===(s|0)&&t.push(s),t.sort((i,o)=>i-o).pop(),t}function ga(e){return typeof e=="symbol"||typeof e=="object"&&e!==null&&!(Symbol.toPrimitive in e||"toString"in e||"valueOf"in e)}function Ae(e){return!ga(e)&&!isNaN(parseFloat(e))&&isFinite(e)}function xa(e,t){const s=Math.round(e);return s-t<=e&&s+t>=e}function ma(e,t,s){let n,i,o;for(n=0,i=e.length;n<i;n++)o=e[n][s],isNaN(o)||(t.min=Math.min(t.min,o),t.max=Math.max(t.max,o))}function Lt(e){return e*(Z/180)}function nn(e){return e*(180/Z)}function An(e){if(!J(e))return;let t=1,s=0;for(;Math.round(e*t)/t!==e;)t*=10,s++;return s}function va(e,t){const s=t.x-e.x,n=t.y-e.y,i=Math.sqrt(s*s+n*n);let o=Math.atan2(n,s);return o<-.5*Z&&(o+=lt),{angle:o,distance:i}}function Os(e,t){return Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2))}function ya(e,t){return(e-t+fa)%lt-Z}function at(e){return(e%lt+lt)%lt}function Hi(e,t,s,n){const i=at(e),o=at(t),a=at(s),r=at(o-i),l=at(a-i),c=at(i-o),d=at(i-a);return i===o||i===a||n&&o===a||r>l&&c<d}function dt(e,t,s){return Math.max(t,Math.min(s,e))}function wa(e){return dt(e,-32768,32767)}function Kt(e,t,s,n=1e-6){return e>=Math.min(t,s)-n&&e<=Math.max(t,s)+n}function on(e,t,s){s=s||(a=>e[a]<t);let n=e.length-1,i=0,o;for(;n-i>1;)o=i+n>>1,s(o)?i=o:n=o;return{lo:i,hi:n}}const Ht=(e,t,s,n)=>on(e,s,n?i=>{const o=e[i][t];return o<s||o===s&&e[i+1][t]===s}:i=>e[i][t]<s),_a=(e,t,s)=>on(e,s,n=>e[n][t]>=s);function ka(e,t,s){let n=0,i=e.length;for(;n<i&&e[n]<t;)n++;for(;i>n&&e[i-1]>s;)i--;return n>0||i<e.length?e.slice(n,i):e}const zi=["push","pop","shift","splice","unshift"];function Sa(e,t){if(e._chartjs){e._chartjs.listeners.push(t);return}Object.defineProperty(e,"_chartjs",{configurable:!0,enumerable:!1,value:{listeners:[t]}}),zi.forEach(s=>{const n="_onData"+sn(s),i=e[s];Object.defineProperty(e,s,{configurable:!0,enumerable:!1,value(...o){const a=i.apply(this,o);return e._chartjs.listeners.forEach(r=>{typeof r[n]=="function"&&r[n](...o)}),a}})})}function Ln(e,t){const s=e._chartjs;if(!s)return;const n=s.listeners,i=n.indexOf(t);i!==-1&&n.splice(i,1),!(n.length>0)&&(zi.forEach(o=>{delete e[o]}),delete e._chartjs)}function $a(e){const t=new Set(e);return t.size===e.length?e:Array.from(t)}const Wi=(function(){return typeof window>"u"?function(e){return e()}:window.requestAnimationFrame})();function Vi(e,t){let s=[],n=!1;return function(...i){s=i,n||(n=!0,Wi.call(window,()=>{n=!1,e.apply(t,s)}))}}function Aa(e,t){let s;return function(...n){return t?(clearTimeout(s),s=setTimeout(e,t,n)):e.apply(this,n),t}}const qi=e=>e==="start"?"left":e==="end"?"right":"center",ot=(e,t,s)=>e==="start"?t:e==="end"?s:(t+s)/2,La=(e,t,s,n)=>e===(n?"left":"right")?s:e==="center"?(t+s)/2:t;function Ma(e,t,s){const n=t.length;let i=0,o=n;if(e._sorted){const{iScale:a,vScale:r,_parsed:l}=e,c=e.dataset&&e.dataset.options?e.dataset.options.spanGaps:null,d=a.axis,{min:h,max:f,minDefined:u,maxDefined:b}=a.getUserBounds();if(u){if(i=Math.min(Ht(l,d,h).lo,s?n:Ht(t,d,a.getPixelForValue(h)).lo),c){const p=l.slice(0,i+1).reverse().findIndex(g=>!z(g[r.axis]));i-=Math.max(0,p)}i=dt(i,0,n-1)}if(b){let p=Math.max(Ht(l,a.axis,f,!0).hi+1,s?0:Ht(t,d,a.getPixelForValue(f),!0).hi+1);if(c){const g=l.slice(p-1).findIndex(x=>!z(x[r.axis]));p+=Math.max(0,g)}o=dt(p,i,n)-i}else o=n-i}return{start:i,count:o}}function Ca(e){const{xScale:t,yScale:s,_scaleRanges:n}=e,i={xmin:t.min,xmax:t.max,ymin:s.min,ymax:s.max};if(!n)return e._scaleRanges=i,!0;const o=n.xmin!==t.min||n.xmax!==t.max||n.ymin!==s.min||n.ymax!==s.max;return Object.assign(n,i),o}const Re=e=>e===0||e===1,Mn=(e,t,s)=>-(Math.pow(2,10*(e-=1))*Math.sin((e-t)*lt/s)),Cn=(e,t,s)=>Math.pow(2,-10*e)*Math.sin((e-t)*lt/s)+1,we={linear:e=>e,easeInQuad:e=>e*e,easeOutQuad:e=>-e*(e-2),easeInOutQuad:e=>(e/=.5)<1?.5*e*e:-.5*(--e*(e-2)-1),easeInCubic:e=>e*e*e,easeOutCubic:e=>(e-=1)*e*e+1,easeInOutCubic:e=>(e/=.5)<1?.5*e*e*e:.5*((e-=2)*e*e+2),easeInQuart:e=>e*e*e*e,easeOutQuart:e=>-((e-=1)*e*e*e-1),easeInOutQuart:e=>(e/=.5)<1?.5*e*e*e*e:-.5*((e-=2)*e*e*e-2),easeInQuint:e=>e*e*e*e*e,easeOutQuint:e=>(e-=1)*e*e*e*e+1,easeInOutQuint:e=>(e/=.5)<1?.5*e*e*e*e*e:.5*((e-=2)*e*e*e*e+2),easeInSine:e=>-Math.cos(e*rt)+1,easeOutSine:e=>Math.sin(e*rt),easeInOutSine:e=>-.5*(Math.cos(Z*e)-1),easeInExpo:e=>e===0?0:Math.pow(2,10*(e-1)),easeOutExpo:e=>e===1?1:-Math.pow(2,-10*e)+1,easeInOutExpo:e=>Re(e)?e:e<.5?.5*Math.pow(2,10*(e*2-1)):.5*(-Math.pow(2,-10*(e*2-1))+2),easeInCirc:e=>e>=1?e:-(Math.sqrt(1-e*e)-1),easeOutCirc:e=>Math.sqrt(1-(e-=1)*e),easeInOutCirc:e=>(e/=.5)<1?-.5*(Math.sqrt(1-e*e)-1):.5*(Math.sqrt(1-(e-=2)*e)+1),easeInElastic:e=>Re(e)?e:Mn(e,.075,.3),easeOutElastic:e=>Re(e)?e:Cn(e,.075,.3),easeInOutElastic(e){return Re(e)?e:e<.5?.5*Mn(e*2,.1125,.45):.5+.5*Cn(e*2-1,.1125,.45)},easeInBack(e){return e*e*((1.70158+1)*e-1.70158)},easeOutBack(e){return(e-=1)*e*((1.70158+1)*e+1.70158)+1},easeInOutBack(e){let t=1.70158;return(e/=.5)<1?.5*(e*e*(((t*=1.525)+1)*e-t)):.5*((e-=2)*e*(((t*=1.525)+1)*e+t)+2)},easeInBounce:e=>1-we.easeOutBounce(1-e),easeOutBounce(e){return e<1/2.75?7.5625*e*e:e<2/2.75?7.5625*(e-=1.5/2.75)*e+.75:e<2.5/2.75?7.5625*(e-=2.25/2.75)*e+.9375:7.5625*(e-=2.625/2.75)*e+.984375},easeInOutBounce:e=>e<.5?we.easeInBounce(e*2)*.5:we.easeOutBounce(e*2-1)*.5+.5};function an(e){if(e&&typeof e=="object"){const t=e.toString();return t==="[object CanvasPattern]"||t==="[object CanvasGradient]"}return!1}function Pn(e){return an(e)?e:new ke(e)}function ws(e){return an(e)?e:new ke(e).saturate(.5).darken(.1).hexString()}const Pa=["x","y","borderWidth","radius","tension"],Ta=["color","borderColor","backgroundColor"];function Da(e){e.set("animation",{delay:void 0,duration:1e3,easing:"easeOutQuart",fn:void 0,from:void 0,loop:void 0,to:void 0,type:void 0}),e.describe("animation",{_fallback:!1,_indexable:!1,_scriptable:t=>t!=="onProgress"&&t!=="onComplete"&&t!=="fn"}),e.set("animations",{colors:{type:"color",properties:Ta},numbers:{type:"number",properties:Pa}}),e.describe("animations",{_fallback:"animation"}),e.set("transitions",{active:{animation:{duration:400}},resize:{animation:{duration:0}},show:{animations:{colors:{from:"transparent"},visible:{type:"boolean",duration:0}}},hide:{animations:{colors:{to:"transparent"},visible:{type:"boolean",easing:"linear",fn:t=>t|0}}}})}function Ia(e){e.set("layout",{autoPadding:!0,padding:{top:0,right:0,bottom:0,left:0}})}const Tn=new Map;function Oa(e,t){t=t||{};const s=e+JSON.stringify(t);let n=Tn.get(s);return n||(n=new Intl.NumberFormat(e,t),Tn.set(s,n)),n}function Gi(e,t,s){return Oa(t,s).format(e)}const Ra={values(e){return K(e)?e:""+e},numeric(e,t,s){if(e===0)return"0";const n=this.chart.options.locale;let i,o=e;if(s.length>1){const c=Math.max(Math.abs(s[0].value),Math.abs(s[s.length-1].value));(c<1e-4||c>1e15)&&(i="scientific"),o=Ea(e,s)}const a=ji(Math.abs(o)),r=isNaN(a)?1:Math.max(Math.min(-1*Math.floor(a),20),0),l={notation:i,minimumFractionDigits:r,maximumFractionDigits:r};return Object.assign(l,this.options.ticks.format),Gi(e,n,l)}};function Ea(e,t){let s=t.length>3?t[2].value-t[1].value:t[1].value-t[0].value;return Math.abs(s)>=1&&e!==Math.floor(e)&&(s=e-Math.floor(e)),s}var rn={formatters:Ra};function Na(e){e.set("scale",{display:!0,offset:!1,reverse:!1,beginAtZero:!1,bounds:"ticks",clip:!0,grace:0,grid:{display:!0,lineWidth:1,drawOnChartArea:!0,drawTicks:!0,tickLength:8,tickWidth:(t,s)=>s.lineWidth,tickColor:(t,s)=>s.color,offset:!1},border:{display:!0,dash:[],dashOffset:0,width:1},title:{display:!1,text:"",padding:{top:4,bottom:4}},ticks:{minRotation:0,maxRotation:50,mirror:!1,textStrokeWidth:0,textStrokeColor:"",padding:3,display:!0,autoSkip:!0,autoSkipPadding:3,labelOffset:0,callback:rn.formatters.values,minor:{},major:{},align:"center",crossAlign:"near",showLabelBackdrop:!1,backdropColor:"rgba(255, 255, 255, 0.75)",backdropPadding:2}}),e.route("scale.ticks","color","","color"),e.route("scale.grid","color","","borderColor"),e.route("scale.border","color","","borderColor"),e.route("scale.title","color","","color"),e.describe("scale",{_fallback:!1,_scriptable:t=>!t.startsWith("before")&&!t.startsWith("after")&&t!=="callback"&&t!=="parser",_indexable:t=>t!=="borderDash"&&t!=="tickBorderDash"&&t!=="dash"}),e.describe("scales",{_fallback:"scale"}),e.describe("scale.ticks",{_scriptable:t=>t!=="backdropPadding"&&t!=="callback",_indexable:t=>t!=="backdropPadding"})}const Vt=Object.create(null),Rs=Object.create(null);function _e(e,t){if(!t)return e;const s=t.split(".");for(let n=0,i=s.length;n<i;++n){const o=s[n];e=e[o]||(e[o]=Object.create(null))}return e}function _s(e,t,s){return typeof t=="string"?Se(_e(e,t),s):Se(_e(e,""),t)}class Ba{constructor(t,s){this.animation=void 0,this.backgroundColor="rgba(0,0,0,0.1)",this.borderColor="rgba(0,0,0,0.1)",this.color="#666",this.datasets={},this.devicePixelRatio=n=>n.chart.platform.getDevicePixelRatio(),this.elements={},this.events=["mousemove","mouseout","click","touchstart","touchmove"],this.font={family:"'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",size:12,style:"normal",lineHeight:1.2,weight:null},this.hover={},this.hoverBackgroundColor=(n,i)=>ws(i.backgroundColor),this.hoverBorderColor=(n,i)=>ws(i.borderColor),this.hoverColor=(n,i)=>ws(i.color),this.indexAxis="x",this.interaction={mode:"nearest",intersect:!0,includeInvisible:!1},this.maintainAspectRatio=!0,this.onHover=null,this.onClick=null,this.parsing=!0,this.plugins={},this.responsive=!0,this.scale=void 0,this.scales={},this.showLine=!0,this.drawActiveElementsOnTop=!0,this.describe(t),this.apply(s)}set(t,s){return _s(this,t,s)}get(t){return _e(this,t)}describe(t,s){return _s(Rs,t,s)}override(t,s){return _s(Vt,t,s)}route(t,s,n,i){const o=_e(this,t),a=_e(this,n),r="_"+s;Object.defineProperties(o,{[r]:{value:o[s],writable:!0},[s]:{enumerable:!0,get(){const l=this[r],c=a[i];return B(l)?Object.assign({},c,l):E(l,c)},set(l){this[r]=l}}})}apply(t){t.forEach(s=>s(this))}}var X=new Ba({_scriptable:e=>!e.startsWith("on"),_indexable:e=>e!=="events",hover:{_fallback:"interaction"},interaction:{_scriptable:!1,_indexable:!1}},[Da,Ia,Na]);function Fa(e){return!e||z(e.size)||z(e.family)?null:(e.style?e.style+" ":"")+(e.weight?e.weight+" ":"")+e.size+"px "+e.family}function as(e,t,s,n,i){let o=t[i];return o||(o=t[i]=e.measureText(i).width,s.push(i)),o>n&&(n=o),n}function ja(e,t,s,n){n=n||{};let i=n.data=n.data||{},o=n.garbageCollect=n.garbageCollect||[];n.font!==t&&(i=n.data={},o=n.garbageCollect=[],n.font=t),e.save(),e.font=t;let a=0;const r=s.length;let l,c,d,h,f;for(l=0;l<r;l++)if(h=s[l],h!=null&&!K(h))a=as(e,i,o,a,h);else if(K(h))for(c=0,d=h.length;c<d;c++)f=h[c],f!=null&&!K(f)&&(a=as(e,i,o,a,f));e.restore();const u=o.length/2;if(u>s.length){for(l=0;l<u;l++)delete i[o[l]];o.splice(0,u)}return a}function Nt(e,t,s){const n=e.currentDevicePixelRatio,i=s!==0?Math.max(s/2,.5):0;return Math.round((t-i)*n)/n+i}function Dn(e,t){!t&&!e||(t=t||e.getContext("2d"),t.save(),t.resetTransform(),t.clearRect(0,0,e.width,e.height),t.restore())}function Es(e,t,s,n){Ui(e,t,s,n,null)}function Ui(e,t,s,n,i){let o,a,r,l,c,d,h,f;const u=t.pointStyle,b=t.rotation,p=t.radius;let g=(b||0)*pa;if(u&&typeof u=="object"&&(o=u.toString(),o==="[object HTMLImageElement]"||o==="[object HTMLCanvasElement]")){e.save(),e.translate(s,n),e.rotate(g),e.drawImage(u,-u.width/2,-u.height/2,u.width,u.height),e.restore();return}if(!(isNaN(p)||p<=0)){switch(e.beginPath(),u){default:i?e.ellipse(s,n,i/2,p,0,0,lt):e.arc(s,n,p,0,lt),e.closePath();break;case"triangle":d=i?i/2:p,e.moveTo(s+Math.sin(g)*d,n-Math.cos(g)*p),g+=Sn,e.lineTo(s+Math.sin(g)*d,n-Math.cos(g)*p),g+=Sn,e.lineTo(s+Math.sin(g)*d,n-Math.cos(g)*p),e.closePath();break;case"rectRounded":c=p*.516,l=p-c,a=Math.cos(g+Et)*l,h=Math.cos(g+Et)*(i?i/2-c:l),r=Math.sin(g+Et)*l,f=Math.sin(g+Et)*(i?i/2-c:l),e.arc(s-h,n-r,c,g-Z,g-rt),e.arc(s+f,n-a,c,g-rt,g),e.arc(s+h,n+r,c,g,g+rt),e.arc(s-f,n+a,c,g+rt,g+Z),e.closePath();break;case"rect":if(!b){l=Math.SQRT1_2*p,d=i?i/2:l,e.rect(s-d,n-l,2*d,2*l);break}g+=Et;case"rectRot":h=Math.cos(g)*(i?i/2:p),a=Math.cos(g)*p,r=Math.sin(g)*p,f=Math.sin(g)*(i?i/2:p),e.moveTo(s-h,n-r),e.lineTo(s+f,n-a),e.lineTo(s+h,n+r),e.lineTo(s-f,n+a),e.closePath();break;case"crossRot":g+=Et;case"cross":h=Math.cos(g)*(i?i/2:p),a=Math.cos(g)*p,r=Math.sin(g)*p,f=Math.sin(g)*(i?i/2:p),e.moveTo(s-h,n-r),e.lineTo(s+h,n+r),e.moveTo(s+f,n-a),e.lineTo(s-f,n+a);break;case"star":h=Math.cos(g)*(i?i/2:p),a=Math.cos(g)*p,r=Math.sin(g)*p,f=Math.sin(g)*(i?i/2:p),e.moveTo(s-h,n-r),e.lineTo(s+h,n+r),e.moveTo(s+f,n-a),e.lineTo(s-f,n+a),g+=Et,h=Math.cos(g)*(i?i/2:p),a=Math.cos(g)*p,r=Math.sin(g)*p,f=Math.sin(g)*(i?i/2:p),e.moveTo(s-h,n-r),e.lineTo(s+h,n+r),e.moveTo(s+f,n-a),e.lineTo(s-f,n+a);break;case"line":a=i?i/2:Math.cos(g)*p,r=Math.sin(g)*p,e.moveTo(s-a,n-r),e.lineTo(s+a,n+r);break;case"dash":e.moveTo(s,n),e.lineTo(s+Math.cos(g)*(i?i/2:p),n+Math.sin(g)*p);break;case!1:e.closePath();break}e.fill(),t.borderWidth>0&&e.stroke()}}function St(e,t,s){return s=s||.5,!t||e&&e.x>t.left-s&&e.x<t.right+s&&e.y>t.top-s&&e.y<t.bottom+s}function hs(e,t){e.save(),e.beginPath(),e.rect(t.left,t.top,t.right-t.left,t.bottom-t.top),e.clip()}function us(e){e.restore()}function Ha(e,t,s,n,i){if(!t)return e.lineTo(s.x,s.y);if(i==="middle"){const o=(t.x+s.x)/2;e.lineTo(o,t.y),e.lineTo(o,s.y)}else i==="after"!=!!n?e.lineTo(t.x,s.y):e.lineTo(s.x,t.y);e.lineTo(s.x,s.y)}function za(e,t,s,n){if(!t)return e.lineTo(s.x,s.y);e.bezierCurveTo(n?t.cp1x:t.cp2x,n?t.cp1y:t.cp2y,n?s.cp2x:s.cp1x,n?s.cp2y:s.cp1y,s.x,s.y)}function Wa(e,t){t.translation&&e.translate(t.translation[0],t.translation[1]),z(t.rotation)||e.rotate(t.rotation),t.color&&(e.fillStyle=t.color),t.textAlign&&(e.textAlign=t.textAlign),t.textBaseline&&(e.textBaseline=t.textBaseline)}function Va(e,t,s,n,i){if(i.strikethrough||i.underline){const o=e.measureText(n),a=t-o.actualBoundingBoxLeft,r=t+o.actualBoundingBoxRight,l=s-o.actualBoundingBoxAscent,c=s+o.actualBoundingBoxDescent,d=i.strikethrough?(l+c)/2:c;e.strokeStyle=e.fillStyle,e.beginPath(),e.lineWidth=i.decorationWidth||2,e.moveTo(a,d),e.lineTo(r,d),e.stroke()}}function qa(e,t){const s=e.fillStyle;e.fillStyle=t.color,e.fillRect(t.left,t.top,t.width,t.height),e.fillStyle=s}function ee(e,t,s,n,i,o={}){const a=K(t)?t:[t],r=o.strokeWidth>0&&o.strokeColor!=="";let l,c;for(e.save(),e.font=i.string,Wa(e,o),l=0;l<a.length;++l)c=a[l],o.backdrop&&qa(e,o.backdrop),r&&(o.strokeColor&&(e.strokeStyle=o.strokeColor),z(o.strokeWidth)||(e.lineWidth=o.strokeWidth),e.strokeText(c,s,n,o.maxWidth)),e.fillText(c,s,n,o.maxWidth),Va(e,s,n,c,o),n+=Number(i.lineHeight);e.restore()}function rs(e,t){const{x:s,y:n,w:i,h:o,radius:a}=t;e.arc(s+a.topLeft,n+a.topLeft,a.topLeft,1.5*Z,Z,!0),e.lineTo(s,n+o-a.bottomLeft),e.arc(s+a.bottomLeft,n+o-a.bottomLeft,a.bottomLeft,Z,rt,!0),e.lineTo(s+i-a.bottomRight,n+o),e.arc(s+i-a.bottomRight,n+o-a.bottomRight,a.bottomRight,rt,0,!0),e.lineTo(s+i,n+a.topRight),e.arc(s+i-a.topRight,n+a.topRight,a.topRight,0,-rt,!0),e.lineTo(s+a.topLeft,n)}const Ga=/^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/,Ua=/^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/;function Ya(e,t){const s=(""+e).match(Ga);if(!s||s[1]==="normal")return t*1.2;switch(e=+s[2],s[3]){case"px":return e;case"%":e/=100;break}return t*e}const Ka=e=>+e||0;function Yi(e,t){const s={},n=B(t),i=n?Object.keys(t):t,o=B(e)?n?a=>E(e[a],e[t[a]]):a=>e[a]:()=>e;for(const a of i)s[a]=Ka(o(a));return s}function Xa(e){return Yi(e,{top:"y",right:"x",bottom:"y",left:"x"})}function Xt(e){return Yi(e,["topLeft","topRight","bottomLeft","bottomRight"])}function et(e){const t=Xa(e);return t.width=t.left+t.right,t.height=t.top+t.bottom,t}function Q(e,t){e=e||{},t=t||X.font;let s=E(e.size,t.size);typeof s=="string"&&(s=parseInt(s,10));let n=E(e.style,t.style);n&&!(""+n).match(Ua)&&(console.warn('Invalid font style specified: "'+n+'"'),n=void 0);const i={family:E(e.family,t.family),lineHeight:Ya(E(e.lineHeight,t.lineHeight),s),size:s,style:n,weight:E(e.weight,t.weight),string:""};return i.string=Fa(i),i}function Ee(e,t,s,n){let i,o,a;for(i=0,o=e.length;i<o;++i)if(a=e[i],a!==void 0&&a!==void 0)return a}function Za(e,t,s){const{min:n,max:i}=e,o=ra(t,(i-n)/2),a=(r,l)=>s&&r===0?0:r+l;return{min:a(n,-Math.abs(o)),max:a(i,o)}}function Ot(e,t){return Object.assign(Object.create(e),t)}function ln(e,t=[""],s,n,i=()=>e[0]){const o=s||e;typeof n>"u"&&(n=Ji("_fallback",e));const a={[Symbol.toStringTag]:"Object",_cacheable:!0,_scopes:e,_rootScopes:o,_fallback:n,_getTarget:i,override:r=>ln([r,...e],t,o,n)};return new Proxy(a,{deleteProperty(r,l){return delete r[l],delete r._keys,delete e[0][l],!0},get(r,l){return Xi(r,l,()=>or(l,t,e,r))},getOwnPropertyDescriptor(r,l){return Reflect.getOwnPropertyDescriptor(r._scopes[0],l)},getPrototypeOf(){return Reflect.getPrototypeOf(e[0])},has(r,l){return On(r).includes(l)},ownKeys(r){return On(r)},set(r,l,c){const d=r._storage||(r._storage=i());return r[l]=d[l]=c,delete r._keys,!0}})}function se(e,t,s,n){const i={_cacheable:!1,_proxy:e,_context:t,_subProxy:s,_stack:new Set,_descriptors:Ki(e,n),setContext:o=>se(e,o,s,n),override:o=>se(e.override(o),t,s,n)};return new Proxy(i,{deleteProperty(o,a){return delete o[a],delete e[a],!0},get(o,a,r){return Xi(o,a,()=>Qa(o,a,r))},getOwnPropertyDescriptor(o,a){return o._descriptors.allKeys?Reflect.has(e,a)?{enumerable:!0,configurable:!0}:void 0:Reflect.getOwnPropertyDescriptor(e,a)},getPrototypeOf(){return Reflect.getPrototypeOf(e)},has(o,a){return Reflect.has(e,a)},ownKeys(){return Reflect.ownKeys(e)},set(o,a,r){return e[a]=r,delete o[a],!0}})}function Ki(e,t={scriptable:!0,indexable:!0}){const{_scriptable:s=t.scriptable,_indexable:n=t.indexable,_allKeys:i=t.allKeys}=e;return{allKeys:i,scriptable:s,indexable:n,isScriptable:Dt(s)?s:()=>s,isIndexable:Dt(n)?n:()=>n}}const Ja=(e,t)=>e?e+sn(t):t,cn=(e,t)=>B(t)&&e!=="adapters"&&(Object.getPrototypeOf(t)===null||t.constructor===Object);function Xi(e,t,s){if(Object.prototype.hasOwnProperty.call(e,t)||t==="constructor")return e[t];const n=s();return e[t]=n,n}function Qa(e,t,s){const{_proxy:n,_context:i,_subProxy:o,_descriptors:a}=e;let r=n[t];return Dt(r)&&a.isScriptable(t)&&(r=tr(t,r,e,s)),K(r)&&r.length&&(r=er(t,r,e,a.isIndexable)),cn(t,r)&&(r=se(r,i,o&&o[t],a)),r}function tr(e,t,s,n){const{_proxy:i,_context:o,_subProxy:a,_stack:r}=s;if(r.has(e))throw new Error("Recursion detected: "+Array.from(r).join("->")+"->"+e);r.add(e);let l=t(o,a||n);return r.delete(e),cn(e,l)&&(l=dn(i._scopes,i,e,l)),l}function er(e,t,s,n){const{_proxy:i,_context:o,_subProxy:a,_descriptors:r}=s;if(typeof o.index<"u"&&n(e))return t[o.index%t.length];if(B(t[0])){const l=t,c=i._scopes.filter(d=>d!==l);t=[];for(const d of l){const h=dn(c,i,e,d);t.push(se(h,o,a&&a[e],r))}}return t}function Zi(e,t,s){return Dt(e)?e(t,s):e}const sr=(e,t)=>e===!0?t:typeof e=="string"?$e(t,e):void 0;function nr(e,t,s,n,i){for(const o of t){const a=sr(s,o);if(a){e.add(a);const r=Zi(a._fallback,s,i);if(typeof r<"u"&&r!==s&&r!==n)return r}else if(a===!1&&typeof n<"u"&&s!==n)return null}return!1}function dn(e,t,s,n){const i=t._rootScopes,o=Zi(t._fallback,s,n),a=[...e,...i],r=new Set;r.add(n);let l=In(r,a,s,o||s,n);return l===null||typeof o<"u"&&o!==s&&(l=In(r,a,o,l,n),l===null)?!1:ln(Array.from(r),[""],i,o,()=>ir(t,s,n))}function In(e,t,s,n,i){for(;s;)s=nr(e,t,s,n,i);return s}function ir(e,t,s){const n=e._getTarget();t in n||(n[t]={});const i=n[t];return K(i)&&B(s)?s:i||{}}function or(e,t,s,n){let i;for(const o of t)if(i=Ji(Ja(o,e),s),typeof i<"u")return cn(e,i)?dn(s,n,e,i):i}function Ji(e,t){for(const s of t){if(!s)continue;const n=s[e];if(typeof n<"u")return n}}function On(e){let t=e._keys;return t||(t=e._keys=ar(e._scopes)),t}function ar(e){const t=new Set;for(const s of e)for(const n of Object.keys(s).filter(i=>!i.startsWith("_")))t.add(n);return Array.from(t)}function rr(e,t,s,n){const{iScale:i}=e,{key:o="r"}=this._parsing,a=new Array(n);let r,l,c,d;for(r=0,l=n;r<l;++r)c=r+s,d=t[c],a[r]={r:i.parse($e(d,o),c)};return a}const lr=Number.EPSILON||1e-14,ne=(e,t)=>t<e.length&&!e[t].skip&&e[t],Qi=e=>e==="x"?"y":"x";function cr(e,t,s,n){const i=e.skip?t:e,o=t,a=s.skip?t:s,r=Os(o,i),l=Os(a,o);let c=r/(r+l),d=l/(r+l);c=isNaN(c)?0:c,d=isNaN(d)?0:d;const h=n*c,f=n*d;return{previous:{x:o.x-h*(a.x-i.x),y:o.y-h*(a.y-i.y)},next:{x:o.x+f*(a.x-i.x),y:o.y+f*(a.y-i.y)}}}function dr(e,t,s){const n=e.length;let i,o,a,r,l,c=ne(e,0);for(let d=0;d<n-1;++d)if(l=c,c=ne(e,d+1),!(!l||!c)){if(ye(t[d],0,lr)){s[d]=s[d+1]=0;continue}i=s[d]/t[d],o=s[d+1]/t[d],r=Math.pow(i,2)+Math.pow(o,2),!(r<=9)&&(a=3/Math.sqrt(r),s[d]=i*a*t[d],s[d+1]=o*a*t[d])}}function hr(e,t,s="x"){const n=Qi(s),i=e.length;let o,a,r,l=ne(e,0);for(let c=0;c<i;++c){if(a=r,r=l,l=ne(e,c+1),!r)continue;const d=r[s],h=r[n];a&&(o=(d-a[s])/3,r[`cp1${s}`]=d-o,r[`cp1${n}`]=h-o*t[c]),l&&(o=(l[s]-d)/3,r[`cp2${s}`]=d+o,r[`cp2${n}`]=h+o*t[c])}}function ur(e,t="x"){const s=Qi(t),n=e.length,i=Array(n).fill(0),o=Array(n);let a,r,l,c=ne(e,0);for(a=0;a<n;++a)if(r=l,l=c,c=ne(e,a+1),!!l){if(c){const d=c[t]-l[t];i[a]=d!==0?(c[s]-l[s])/d:0}o[a]=r?c?te(i[a-1])!==te(i[a])?0:(i[a-1]+i[a])/2:i[a-1]:i[a]}dr(e,i,o),hr(e,o,t)}function Ne(e,t,s){return Math.max(Math.min(e,s),t)}function fr(e,t){let s,n,i,o,a,r=St(e[0],t);for(s=0,n=e.length;s<n;++s)a=o,o=r,r=s<n-1&&St(e[s+1],t),o&&(i=e[s],a&&(i.cp1x=Ne(i.cp1x,t.left,t.right),i.cp1y=Ne(i.cp1y,t.top,t.bottom)),r&&(i.cp2x=Ne(i.cp2x,t.left,t.right),i.cp2y=Ne(i.cp2y,t.top,t.bottom)))}function pr(e,t,s,n,i){let o,a,r,l;if(t.spanGaps&&(e=e.filter(c=>!c.skip)),t.cubicInterpolationMode==="monotone")ur(e,i);else{let c=n?e[e.length-1]:e[0];for(o=0,a=e.length;o<a;++o)r=e[o],l=cr(c,r,e[Math.min(o+1,a-(n?0:1))%a],t.tension),r.cp1x=l.previous.x,r.cp1y=l.previous.y,r.cp2x=l.next.x,r.cp2y=l.next.y,c=r}t.capBezierPoints&&fr(e,s)}function hn(){return typeof window<"u"&&typeof document<"u"}function un(e){let t=e.parentNode;return t&&t.toString()==="[object ShadowRoot]"&&(t=t.host),t}function ls(e,t,s){let n;return typeof e=="string"?(n=parseInt(e,10),e.indexOf("%")!==-1&&(n=n/100*t.parentNode[s])):n=e,n}const fs=e=>e.ownerDocument.defaultView.getComputedStyle(e,null);function br(e,t){return fs(e).getPropertyValue(t)}const gr=["top","right","bottom","left"];function zt(e,t,s){const n={};s=s?"-"+s:"";for(let i=0;i<4;i++){const o=gr[i];n[o]=parseFloat(e[t+"-"+o+s])||0}return n.width=n.left+n.right,n.height=n.top+n.bottom,n}const xr=(e,t,s)=>(e>0||t>0)&&(!s||!s.shadowRoot);function mr(e,t){const s=e.touches,n=s&&s.length?s[0]:e,{offsetX:i,offsetY:o}=n;let a=!1,r,l;if(xr(i,o,e.target))r=i,l=o;else{const c=t.getBoundingClientRect();r=n.clientX-c.left,l=n.clientY-c.top,a=!0}return{x:r,y:l,box:a}}function Ft(e,t){if("native"in e)return e;const{canvas:s,currentDevicePixelRatio:n}=t,i=fs(s),o=i.boxSizing==="border-box",a=zt(i,"padding"),r=zt(i,"border","width"),{x:l,y:c,box:d}=mr(e,s),h=a.left+(d&&r.left),f=a.top+(d&&r.top);let{width:u,height:b}=t;return o&&(u-=a.width+r.width,b-=a.height+r.height),{x:Math.round((l-h)/u*s.width/n),y:Math.round((c-f)/b*s.height/n)}}function vr(e,t,s){let n,i;if(t===void 0||s===void 0){const o=e&&un(e);if(!o)t=e.clientWidth,s=e.clientHeight;else{const a=o.getBoundingClientRect(),r=fs(o),l=zt(r,"border","width"),c=zt(r,"padding");t=a.width-c.width-l.width,s=a.height-c.height-l.height,n=ls(r.maxWidth,o,"clientWidth"),i=ls(r.maxHeight,o,"clientHeight")}}return{width:t,height:s,maxWidth:n||os,maxHeight:i||os}}const Mt=e=>Math.round(e*10)/10;function yr(e,t,s,n){const i=fs(e),o=zt(i,"margin"),a=ls(i.maxWidth,e,"clientWidth")||os,r=ls(i.maxHeight,e,"clientHeight")||os,l=vr(e,t,s);let{width:c,height:d}=l;if(i.boxSizing==="content-box"){const f=zt(i,"border","width"),u=zt(i,"padding");c-=u.width+f.width,d-=u.height+f.height}return c=Math.max(0,c-o.width),d=Math.max(0,n?c/n:d-o.height),c=Mt(Math.min(c,a,l.maxWidth)),d=Mt(Math.min(d,r,l.maxHeight)),c&&!d&&(d=Mt(c/2)),(t!==void 0||s!==void 0)&&n&&l.height&&d>l.height&&(d=l.height,c=Mt(Math.floor(d*n))),{width:c,height:d}}function Rn(e,t,s){const n=t||1,i=Mt(e.height*n),o=Mt(e.width*n);e.height=Mt(e.height),e.width=Mt(e.width);const a=e.canvas;return a.style&&(s||!a.style.height&&!a.style.width)&&(a.style.height=`${e.height}px`,a.style.width=`${e.width}px`),e.currentDevicePixelRatio!==n||a.height!==i||a.width!==o?(e.currentDevicePixelRatio=n,a.height=i,a.width=o,e.ctx.setTransform(n,0,0,n,0,0),!0):!1}const wr=(function(){let e=!1;try{const t={get passive(){return e=!0,!1}};hn()&&(window.addEventListener("test",null,t),window.removeEventListener("test",null,t))}catch{}return e})();function En(e,t){const s=br(e,t),n=s&&s.match(/^(\d+)(\.\d+)?px$/);return n?+n[1]:void 0}function jt(e,t,s,n){return{x:e.x+s*(t.x-e.x),y:e.y+s*(t.y-e.y)}}function _r(e,t,s,n){return{x:e.x+s*(t.x-e.x),y:n==="middle"?s<.5?e.y:t.y:n==="after"?s<1?e.y:t.y:s>0?t.y:e.y}}function kr(e,t,s,n){const i={x:e.cp2x,y:e.cp2y},o={x:t.cp1x,y:t.cp1y},a=jt(e,i,s),r=jt(i,o,s),l=jt(o,t,s),c=jt(a,r,s),d=jt(r,l,s);return jt(c,d,s)}const Sr=function(e,t){return{x(s){return e+e+t-s},setWidth(s){t=s},textAlign(s){return s==="center"?s:s==="right"?"left":"right"},xPlus(s,n){return s-n},leftForLtr(s,n){return s-n}}},$r=function(){return{x(e){return e},setWidth(e){},textAlign(e){return e},xPlus(e,t){return e+t},leftForLtr(e,t){return e}}};function Zt(e,t,s){return e?Sr(t,s):$r()}function to(e,t){let s,n;(t==="ltr"||t==="rtl")&&(s=e.canvas.style,n=[s.getPropertyValue("direction"),s.getPropertyPriority("direction")],s.setProperty("direction",t,"important"),e.prevTextDirection=n)}function eo(e,t){t!==void 0&&(delete e.prevTextDirection,e.canvas.style.setProperty("direction",t[0],t[1]))}function so(e){return e==="angle"?{between:Hi,compare:ya,normalize:at}:{between:Kt,compare:(t,s)=>t-s,normalize:t=>t}}function Nn({start:e,end:t,count:s,loop:n,style:i}){return{start:e%s,end:t%s,loop:n&&(t-e+1)%s===0,style:i}}function Ar(e,t,s){const{property:n,start:i,end:o}=s,{between:a,normalize:r}=so(n),l=t.length;let{start:c,end:d,loop:h}=e,f,u;if(h){for(c+=l,d+=l,f=0,u=l;f<u&&a(r(t[c%l][n]),i,o);++f)c--,d--;c%=l,d%=l}return d<c&&(d+=l),{start:c,end:d,loop:h,style:e.style}}function no(e,t,s){if(!s)return[e];const{property:n,start:i,end:o}=s,a=t.length,{compare:r,between:l,normalize:c}=so(n),{start:d,end:h,loop:f,style:u}=Ar(e,t,s),b=[];let p=!1,g=null,x,m,S;const k=()=>l(i,S,x)&&r(i,S)!==0,w=()=>r(o,x)===0||l(o,S,x),$=()=>p||k(),y=()=>!p||w();for(let v=d,C=d;v<=h;++v)m=t[v%a],!m.skip&&(x=c(m[n]),x!==S&&(p=l(x,i,o),g===null&&$()&&(g=r(x,i)===0?v:C),g!==null&&y()&&(b.push(Nn({start:g,end:v,loop:f,count:a,style:u})),g=null),C=v,S=x));return g!==null&&b.push(Nn({start:g,end:h,loop:f,count:a,style:u})),b}function io(e,t){const s=[],n=e.segments;for(let i=0;i<n.length;i++){const o=no(n[i],e.points,t);o.length&&s.push(...o)}return s}function Lr(e,t,s,n){let i=0,o=t-1;if(s&&!n)for(;i<t&&!e[i].skip;)i++;for(;i<t&&e[i].skip;)i++;for(i%=t,s&&(o+=i);o>i&&e[o%t].skip;)o--;return o%=t,{start:i,end:o}}function Mr(e,t,s,n){const i=e.length,o=[];let a=t,r=e[t],l;for(l=t+1;l<=s;++l){const c=e[l%i];c.skip||c.stop?r.skip||(n=!1,o.push({start:t%i,end:(l-1)%i,loop:n}),t=a=c.stop?l:null):(a=l,r.skip&&(t=l)),r=c}return a!==null&&o.push({start:t%i,end:a%i,loop:n}),o}function Cr(e,t){const s=e.points,n=e.options.spanGaps,i=s.length;if(!i)return[];const o=!!e._loop,{start:a,end:r}=Lr(s,i,o,n);if(n===!0)return Bn(e,[{start:a,end:r,loop:o}],s,t);const l=r<a?r+i:r,c=!!e._fullLoop&&a===0&&r===i-1;return Bn(e,Mr(s,a,l,c),s,t)}function Bn(e,t,s,n){return!n||!n.setContext||!s?t:Pr(e,t,s,n)}function Pr(e,t,s,n){const i=e._chart.getContext(),o=Fn(e.options),{_datasetIndex:a,options:{spanGaps:r}}=e,l=s.length,c=[];let d=o,h=t[0].start,f=h;function u(b,p,g,x){const m=r?-1:1;if(b!==p){for(b+=l;s[b%l].skip;)b-=m;for(;s[p%l].skip;)p+=m;b%l!==p%l&&(c.push({start:b%l,end:p%l,loop:g,style:x}),d=x,h=p%l)}}for(const b of t){h=r?h:b.start;let p=s[h%l],g;for(f=h+1;f<=b.end;f++){const x=s[f%l];g=Fn(n.setContext(Ot(i,{type:"segment",p0:p,p1:x,p0DataIndex:(f-1)%l,p1DataIndex:f%l,datasetIndex:a}))),Tr(g,d)&&u(h,f-1,b.loop,d),p=x,d=g}h<f-1&&u(h,f-1,b.loop,d)}return c}function Fn(e){return{backgroundColor:e.backgroundColor,borderCapStyle:e.borderCapStyle,borderDash:e.borderDash,borderDashOffset:e.borderDashOffset,borderJoinStyle:e.borderJoinStyle,borderWidth:e.borderWidth,borderColor:e.borderColor}}function Tr(e,t){if(!t)return!1;const s=[],n=function(i,o){return an(o)?(s.includes(o)||s.push(o),s.indexOf(o)):o};return JSON.stringify(e,n)!==JSON.stringify(t,n)}function Be(e,t,s){return e.options.clip?e[s]:t[s]}function Dr(e,t){const{xScale:s,yScale:n}=e;return s&&n?{left:Be(s,t,"left"),right:Be(s,t,"right"),top:Be(n,t,"top"),bottom:Be(n,t,"bottom")}:t}function oo(e,t){const s=t._clip;if(s.disabled)return!1;const n=Dr(t,e.chartArea);return{left:s.left===!1?0:n.left-(s.left===!0?0:s.left),right:s.right===!1?e.width:n.right+(s.right===!0?0:s.right),top:s.top===!1?0:n.top-(s.top===!0?0:s.top),bottom:s.bottom===!1?e.height:n.bottom+(s.bottom===!0?0:s.bottom)}}/*!
 * Chart.js v4.5.1
 * https://www.chartjs.org
 * (c) 2025 Chart.js Contributors
 * Released under the MIT License
 */class Ir{constructor(){this._request=null,this._charts=new Map,this._running=!1,this._lastDate=void 0}_notify(t,s,n,i){const o=s.listeners[i],a=s.duration;o.forEach(r=>r({chart:t,initial:s.initial,numSteps:a,currentStep:Math.min(n-s.start,a)}))}_refresh(){this._request||(this._running=!0,this._request=Wi.call(window,()=>{this._update(),this._request=null,this._running&&this._refresh()}))}_update(t=Date.now()){let s=0;this._charts.forEach((n,i)=>{if(!n.running||!n.items.length)return;const o=n.items;let a=o.length-1,r=!1,l;for(;a>=0;--a)l=o[a],l._active?(l._total>n.duration&&(n.duration=l._total),l.tick(t),r=!0):(o[a]=o[o.length-1],o.pop());r&&(i.draw(),this._notify(i,n,t,"progress")),o.length||(n.running=!1,this._notify(i,n,t,"complete"),n.initial=!1),s+=o.length}),this._lastDate=t,s===0&&(this._running=!1)}_getAnims(t){const s=this._charts;let n=s.get(t);return n||(n={running:!1,initial:!0,items:[],listeners:{complete:[],progress:[]}},s.set(t,n)),n}listen(t,s,n){this._getAnims(t).listeners[s].push(n)}add(t,s){!s||!s.length||this._getAnims(t).items.push(...s)}has(t){return this._getAnims(t).items.length>0}start(t){const s=this._charts.get(t);s&&(s.running=!0,s.start=Date.now(),s.duration=s.items.reduce((n,i)=>Math.max(n,i._duration),0),this._refresh())}running(t){if(!this._running)return!1;const s=this._charts.get(t);return!(!s||!s.running||!s.items.length)}stop(t){const s=this._charts.get(t);if(!s||!s.items.length)return;const n=s.items;let i=n.length-1;for(;i>=0;--i)n[i].cancel();s.items=[],this._notify(t,s,Date.now(),"complete")}remove(t){return this._charts.delete(t)}}var wt=new Ir;const jn="transparent",Or={boolean(e,t,s){return s>.5?t:e},color(e,t,s){const n=Pn(e||jn),i=n.valid&&Pn(t||jn);return i&&i.valid?i.mix(n,s).hexString():t},number(e,t,s){return e+(t-e)*s}};class Rr{constructor(t,s,n,i){const o=s[n];i=Ee([t.to,i,o,t.from]);const a=Ee([t.from,o,i]);this._active=!0,this._fn=t.fn||Or[t.type||typeof a],this._easing=we[t.easing]||we.linear,this._start=Math.floor(Date.now()+(t.delay||0)),this._duration=this._total=Math.floor(t.duration),this._loop=!!t.loop,this._target=s,this._prop=n,this._from=a,this._to=i,this._promises=void 0}active(){return this._active}update(t,s,n){if(this._active){this._notify(!1);const i=this._target[this._prop],o=n-this._start,a=this._duration-o;this._start=n,this._duration=Math.floor(Math.max(a,t.duration)),this._total+=o,this._loop=!!t.loop,this._to=Ee([t.to,s,i,t.from]),this._from=Ee([t.from,i,s])}}cancel(){this._active&&(this.tick(Date.now()),this._active=!1,this._notify(!1))}tick(t){const s=t-this._start,n=this._duration,i=this._prop,o=this._from,a=this._loop,r=this._to;let l;if(this._active=o!==r&&(a||s<n),!this._active){this._target[i]=r,this._notify(!0);return}if(s<0){this._target[i]=o;return}l=s/n%2,l=a&&l>1?2-l:l,l=this._easing(Math.min(1,Math.max(0,l))),this._target[i]=this._fn(o,r,l)}wait(){const t=this._promises||(this._promises=[]);return new Promise((s,n)=>{t.push({res:s,rej:n})})}_notify(t){const s=t?"res":"rej",n=this._promises||[];for(let i=0;i<n.length;i++)n[i][s]()}}class ao{constructor(t,s){this._chart=t,this._properties=new Map,this.configure(s)}configure(t){if(!B(t))return;const s=Object.keys(X.animation),n=this._properties;Object.getOwnPropertyNames(t).forEach(i=>{const o=t[i];if(!B(o))return;const a={};for(const r of s)a[r]=o[r];(K(o.properties)&&o.properties||[i]).forEach(r=>{(r===i||!n.has(r))&&n.set(r,a)})})}_animateOptions(t,s){const n=s.options,i=Nr(t,n);if(!i)return[];const o=this._createAnimations(i,n);return n.$shared&&Er(t.options.$animations,n).then(()=>{t.options=n},()=>{}),o}_createAnimations(t,s){const n=this._properties,i=[],o=t.$animations||(t.$animations={}),a=Object.keys(s),r=Date.now();let l;for(l=a.length-1;l>=0;--l){const c=a[l];if(c.charAt(0)==="$")continue;if(c==="options"){i.push(...this._animateOptions(t,s));continue}const d=s[c];let h=o[c];const f=n.get(c);if(h)if(f&&h.active()){h.update(f,d,r);continue}else h.cancel();if(!f||!f.duration){t[c]=d;continue}o[c]=h=new Rr(f,t,c,d),i.push(h)}return i}update(t,s){if(this._properties.size===0){Object.assign(t,s);return}const n=this._createAnimations(t,s);if(n.length)return wt.add(this._chart,n),!0}}function Er(e,t){const s=[],n=Object.keys(t);for(let i=0;i<n.length;i++){const o=e[n[i]];o&&o.active()&&s.push(o.wait())}return Promise.all(s)}function Nr(e,t){if(!t)return;let s=e.options;if(!s){e.options=t;return}return s.$shared&&(e.options=s=Object.assign({},s,{$shared:!1,$animations:{}})),s}function Hn(e,t){const s=e&&e.options||{},n=s.reverse,i=s.min===void 0?t:0,o=s.max===void 0?t:0;return{start:n?o:i,end:n?i:o}}function Br(e,t,s){if(s===!1)return!1;const n=Hn(e,s),i=Hn(t,s);return{top:i.end,right:n.end,bottom:i.start,left:n.start}}function Fr(e){let t,s,n,i;return B(e)?(t=e.top,s=e.right,n=e.bottom,i=e.left):t=s=n=i=e,{top:t,right:s,bottom:n,left:i,disabled:e===!1}}function ro(e,t){const s=[],n=e._getSortedDatasetMetas(t);let i,o;for(i=0,o=n.length;i<o;++i)s.push(n[i].index);return s}function zn(e,t,s,n={}){const i=e.keys,o=n.mode==="single";let a,r,l,c;if(t===null)return;let d=!1;for(a=0,r=i.length;a<r;++a){if(l=+i[a],l===s){if(d=!0,n.all)continue;break}c=e.values[l],J(c)&&(o||t===0||te(t)===te(c))&&(t+=c)}return!d&&!n.all?0:t}function jr(e,t){const{iScale:s,vScale:n}=t,i=s.axis==="x"?"x":"y",o=n.axis==="x"?"x":"y",a=Object.keys(e),r=new Array(a.length);let l,c,d;for(l=0,c=a.length;l<c;++l)d=a[l],r[l]={[i]:d,[o]:e[d]};return r}function ks(e,t){const s=e&&e.options.stacked;return s||s===void 0&&t.stack!==void 0}function Hr(e,t,s){return`${e.id}.${t.id}.${s.stack||s.type}`}function zr(e){const{min:t,max:s,minDefined:n,maxDefined:i}=e.getUserBounds();return{min:n?t:Number.NEGATIVE_INFINITY,max:i?s:Number.POSITIVE_INFINITY}}function Wr(e,t,s){const n=e[t]||(e[t]={});return n[s]||(n[s]={})}function Wn(e,t,s,n){for(const i of t.getMatchingVisibleMetas(n).reverse()){const o=e[i.index];if(s&&o>0||!s&&o<0)return i.index}return null}function Vn(e,t){const{chart:s,_cachedMeta:n}=e,i=s._stacks||(s._stacks={}),{iScale:o,vScale:a,index:r}=n,l=o.axis,c=a.axis,d=Hr(o,a,n),h=t.length;let f;for(let u=0;u<h;++u){const b=t[u],{[l]:p,[c]:g}=b,x=b._stacks||(b._stacks={});f=x[c]=Wr(i,d,p),f[r]=g,f._top=Wn(f,a,!0,n.type),f._bottom=Wn(f,a,!1,n.type);const m=f._visualValues||(f._visualValues={});m[r]=g}}function Ss(e,t){const s=e.scales;return Object.keys(s).filter(n=>s[n].axis===t).shift()}function Vr(e,t){return Ot(e,{active:!1,dataset:void 0,datasetIndex:t,index:t,mode:"default",type:"dataset"})}function qr(e,t,s){return Ot(e,{active:!1,dataIndex:t,parsed:void 0,raw:void 0,element:s,index:t,mode:"default",type:"data"})}function re(e,t){const s=e.controller.index,n=e.vScale&&e.vScale.axis;if(n){t=t||e._parsed;for(const i of t){const o=i._stacks;if(!o||o[n]===void 0||o[n][s]===void 0)return;delete o[n][s],o[n]._visualValues!==void 0&&o[n]._visualValues[s]!==void 0&&delete o[n]._visualValues[s]}}}const $s=e=>e==="reset"||e==="none",qn=(e,t)=>t?e:Object.assign({},e),Gr=(e,t,s)=>e&&!t.hidden&&t._stacked&&{keys:ro(s,!0),values:null};class Jt{constructor(t,s){this.chart=t,this._ctx=t.ctx,this.index=s,this._cachedDataOpts={},this._cachedMeta=this.getMeta(),this._type=this._cachedMeta.type,this.options=void 0,this._parsing=!1,this._data=void 0,this._objectData=void 0,this._sharedOptions=void 0,this._drawStart=void 0,this._drawCount=void 0,this.enableOptionSharing=!1,this.supportsDecimation=!1,this.$context=void 0,this._syncList=[],this.datasetElementType=new.target.datasetElementType,this.dataElementType=new.target.dataElementType,this.initialize()}initialize(){const t=this._cachedMeta;this.configure(),this.linkScales(),t._stacked=ks(t.vScale,t),this.addElements(),this.options.fill&&!this.chart.isPluginEnabled("filler")&&console.warn("Tried to use the 'fill' option without the 'Filler' plugin enabled. Please import and register the 'Filler' plugin and make sure it is not disabled in the options")}updateIndex(t){this.index!==t&&re(this._cachedMeta),this.index=t}linkScales(){const t=this.chart,s=this._cachedMeta,n=this.getDataset(),i=(h,f,u,b)=>h==="x"?f:h==="r"?b:u,o=s.xAxisID=E(n.xAxisID,Ss(t,"x")),a=s.yAxisID=E(n.yAxisID,Ss(t,"y")),r=s.rAxisID=E(n.rAxisID,Ss(t,"r")),l=s.indexAxis,c=s.iAxisID=i(l,o,a,r),d=s.vAxisID=i(l,a,o,r);s.xScale=this.getScaleForId(o),s.yScale=this.getScaleForId(a),s.rScale=this.getScaleForId(r),s.iScale=this.getScaleForId(c),s.vScale=this.getScaleForId(d)}getDataset(){return this.chart.data.datasets[this.index]}getMeta(){return this.chart.getDatasetMeta(this.index)}getScaleForId(t){return this.chart.scales[t]}_getOtherScale(t){const s=this._cachedMeta;return t===s.iScale?s.vScale:s.iScale}reset(){this._update("reset")}_destroy(){const t=this._cachedMeta;this._data&&Ln(this._data,this),t._stacked&&re(t)}_dataCheck(){const t=this.getDataset(),s=t.data||(t.data=[]),n=this._data;if(B(s)){const i=this._cachedMeta;this._data=jr(s,i)}else if(n!==s){if(n){Ln(n,this);const i=this._cachedMeta;re(i),i._parsed=[]}s&&Object.isExtensible(s)&&Sa(s,this),this._syncList=[],this._data=s}}addElements(){const t=this._cachedMeta;this._dataCheck(),this.datasetElementType&&(t.dataset=new this.datasetElementType)}buildOrUpdateElements(t){const s=this._cachedMeta,n=this.getDataset();let i=!1;this._dataCheck();const o=s._stacked;s._stacked=ks(s.vScale,s),s.stack!==n.stack&&(i=!0,re(s),s.stack=n.stack),this._resyncElements(t),(i||o!==s._stacked)&&(Vn(this,s._parsed),s._stacked=ks(s.vScale,s))}configure(){const t=this.chart.config,s=t.datasetScopeKeys(this._type),n=t.getOptionScopes(this.getDataset(),s,!0);this.options=t.createResolver(n,this.getContext()),this._parsing=this.options.parsing,this._cachedDataOpts={}}parse(t,s){const{_cachedMeta:n,_data:i}=this,{iScale:o,_stacked:a}=n,r=o.axis;let l=t===0&&s===i.length?!0:n._sorted,c=t>0&&n._parsed[t-1],d,h,f;if(this._parsing===!1)n._parsed=i,n._sorted=!0,f=i;else{K(i[t])?f=this.parseArrayData(n,i,t,s):B(i[t])?f=this.parseObjectData(n,i,t,s):f=this.parsePrimitiveData(n,i,t,s);const u=()=>h[r]===null||c&&h[r]<c[r];for(d=0;d<s;++d)n._parsed[d+t]=h=f[d],l&&(u()&&(l=!1),c=h);n._sorted=l}a&&Vn(this,f)}parsePrimitiveData(t,s,n,i){const{iScale:o,vScale:a}=t,r=o.axis,l=a.axis,c=o.getLabels(),d=o===a,h=new Array(i);let f,u,b;for(f=0,u=i;f<u;++f)b=f+n,h[f]={[r]:d||o.parse(c[b],b),[l]:a.parse(s[b],b)};return h}parseArrayData(t,s,n,i){const{xScale:o,yScale:a}=t,r=new Array(i);let l,c,d,h;for(l=0,c=i;l<c;++l)d=l+n,h=s[d],r[l]={x:o.parse(h[0],d),y:a.parse(h[1],d)};return r}parseObjectData(t,s,n,i){const{xScale:o,yScale:a}=t,{xAxisKey:r="x",yAxisKey:l="y"}=this._parsing,c=new Array(i);let d,h,f,u;for(d=0,h=i;d<h;++d)f=d+n,u=s[f],c[d]={x:o.parse($e(u,r),f),y:a.parse($e(u,l),f)};return c}getParsed(t){return this._cachedMeta._parsed[t]}getDataElement(t){return this._cachedMeta.data[t]}applyStack(t,s,n){const i=this.chart,o=this._cachedMeta,a=s[t.axis],r={keys:ro(i,!0),values:s._stacks[t.axis]._visualValues};return zn(r,a,o.index,{mode:n})}updateRangeFromParsed(t,s,n,i){const o=n[s.axis];let a=o===null?NaN:o;const r=i&&n._stacks[s.axis];i&&r&&(i.values=r,a=zn(i,o,this._cachedMeta.index)),t.min=Math.min(t.min,a),t.max=Math.max(t.max,a)}getMinMax(t,s){const n=this._cachedMeta,i=n._parsed,o=n._sorted&&t===n.iScale,a=i.length,r=this._getOtherScale(t),l=Gr(s,n,this.chart),c={min:Number.POSITIVE_INFINITY,max:Number.NEGATIVE_INFINITY},{min:d,max:h}=zr(r);let f,u;function b(){u=i[f];const p=u[r.axis];return!J(u[t.axis])||d>p||h<p}for(f=0;f<a&&!(!b()&&(this.updateRangeFromParsed(c,t,u,l),o));++f);if(o){for(f=a-1;f>=0;--f)if(!b()){this.updateRangeFromParsed(c,t,u,l);break}}return c}getAllParsedValues(t){const s=this._cachedMeta._parsed,n=[];let i,o,a;for(i=0,o=s.length;i<o;++i)a=s[i][t.axis],J(a)&&n.push(a);return n}getMaxOverflow(){return!1}getLabelAndValue(t){const s=this._cachedMeta,n=s.iScale,i=s.vScale,o=this.getParsed(t);return{label:n?""+n.getLabelForValue(o[n.axis]):"",value:i?""+i.getLabelForValue(o[i.axis]):""}}_update(t){const s=this._cachedMeta;this.update(t||"default"),s._clip=Fr(E(this.options.clip,Br(s.xScale,s.yScale,this.getMaxOverflow())))}update(t){}draw(){const t=this._ctx,s=this.chart,n=this._cachedMeta,i=n.data||[],o=s.chartArea,a=[],r=this._drawStart||0,l=this._drawCount||i.length-r,c=this.options.drawActiveElementsOnTop;let d;for(n.dataset&&n.dataset.draw(t,o,r,l),d=r;d<r+l;++d){const h=i[d];h.hidden||(h.active&&c?a.push(h):h.draw(t,o))}for(d=0;d<a.length;++d)a[d].draw(t,o)}getStyle(t,s){const n=s?"active":"default";return t===void 0&&this._cachedMeta.dataset?this.resolveDatasetElementOptions(n):this.resolveDataElementOptions(t||0,n)}getContext(t,s,n){const i=this.getDataset();let o;if(t>=0&&t<this._cachedMeta.data.length){const a=this._cachedMeta.data[t];o=a.$context||(a.$context=qr(this.getContext(),t,a)),o.parsed=this.getParsed(t),o.raw=i.data[t],o.index=o.dataIndex=t}else o=this.$context||(this.$context=Vr(this.chart.getContext(),this.index)),o.dataset=i,o.index=o.datasetIndex=this.index;return o.active=!!s,o.mode=n,o}resolveDatasetElementOptions(t){return this._resolveElementOptions(this.datasetElementType.id,t)}resolveDataElementOptions(t,s){return this._resolveElementOptions(this.dataElementType.id,s,t)}_resolveElementOptions(t,s="default",n){const i=s==="active",o=this._cachedDataOpts,a=t+"-"+s,r=o[a],l=this.enableOptionSharing&&is(n);if(r)return qn(r,l);const c=this.chart.config,d=c.datasetElementScopeKeys(this._type,t),h=i?[`${t}Hover`,"hover",t,""]:[t,""],f=c.getOptionScopes(this.getDataset(),d),u=Object.keys(X.elements[t]),b=()=>this.getContext(n,i,s),p=c.resolveNamedOptions(f,u,b,h);return p.$shared&&(p.$shared=l,o[a]=Object.freeze(qn(p,l))),p}_resolveAnimations(t,s,n){const i=this.chart,o=this._cachedDataOpts,a=`animation-${s}`,r=o[a];if(r)return r;let l;if(i.options.animation!==!1){const d=this.chart.config,h=d.datasetAnimationScopeKeys(this._type,s),f=d.getOptionScopes(this.getDataset(),h);l=d.createResolver(f,this.getContext(t,n,s))}const c=new ao(i,l&&l.animations);return l&&l._cacheable&&(o[a]=Object.freeze(c)),c}getSharedOptions(t){if(t.$shared)return this._sharedOptions||(this._sharedOptions=Object.assign({},t))}includeOptions(t,s){return!s||$s(t)||this.chart._animationsDisabled}_getSharedOptions(t,s){const n=this.resolveDataElementOptions(t,s),i=this._sharedOptions,o=this.getSharedOptions(n),a=this.includeOptions(s,o)||o!==i;return this.updateSharedOptions(o,s,n),{sharedOptions:o,includeOptions:a}}updateElement(t,s,n,i){$s(i)?Object.assign(t,n):this._resolveAnimations(s,i).update(t,n)}updateSharedOptions(t,s,n){t&&!$s(s)&&this._resolveAnimations(void 0,s).update(t,n)}_setStyle(t,s,n,i){t.active=i;const o=this.getStyle(s,i);this._resolveAnimations(s,n,i).update(t,{options:!i&&this.getSharedOptions(o)||o})}removeHoverStyle(t,s,n){this._setStyle(t,n,"active",!1)}setHoverStyle(t,s,n){this._setStyle(t,n,"active",!0)}_removeDatasetHoverStyle(){const t=this._cachedMeta.dataset;t&&this._setStyle(t,void 0,"active",!1)}_setDatasetHoverStyle(){const t=this._cachedMeta.dataset;t&&this._setStyle(t,void 0,"active",!0)}_resyncElements(t){const s=this._data,n=this._cachedMeta.data;for(const[r,l,c]of this._syncList)this[r](l,c);this._syncList=[];const i=n.length,o=s.length,a=Math.min(o,i);a&&this.parse(0,a),o>i?this._insertElements(i,o-i,t):o<i&&this._removeElements(o,i-o)}_insertElements(t,s,n=!0){const i=this._cachedMeta,o=i.data,a=t+s;let r;const l=c=>{for(c.length+=s,r=c.length-1;r>=a;r--)c[r]=c[r-s]};for(l(o),r=t;r<a;++r)o[r]=new this.dataElementType;this._parsing&&l(i._parsed),this.parse(t,s),n&&this.updateElements(o,t,s,"reset")}updateElements(t,s,n,i){}_removeElements(t,s){const n=this._cachedMeta;if(this._parsing){const i=n._parsed.splice(t,s);n._stacked&&re(n,i)}n.data.splice(t,s)}_sync(t){if(this._parsing)this._syncList.push(t);else{const[s,n,i]=t;this[s](n,i)}this.chart._dataChanges.push([this.index,...t])}_onDataPush(){const t=arguments.length;this._sync(["_insertElements",this.getDataset().data.length-t,t])}_onDataPop(){this._sync(["_removeElements",this._cachedMeta.data.length-1,1])}_onDataShift(){this._sync(["_removeElements",0,1])}_onDataSplice(t,s){s&&this._sync(["_removeElements",t,s]);const n=arguments.length-2;n&&this._sync(["_insertElements",t,n])}_onDataUnshift(){this._sync(["_insertElements",0,arguments.length])}}I(Jt,"defaults",{}),I(Jt,"datasetElementType",null),I(Jt,"dataElementType",null);class Ke extends Jt{initialize(){this.enableOptionSharing=!0,this.supportsDecimation=!0,super.initialize()}update(t){const s=this._cachedMeta,{dataset:n,data:i=[],_dataset:o}=s,a=this.chart._animationsDisabled;let{start:r,count:l}=Ma(s,i,a);this._drawStart=r,this._drawCount=l,Ca(s)&&(r=0,l=i.length),n._chart=this.chart,n._datasetIndex=this.index,n._decimated=!!o._decimated,n.points=i;const c=this.resolveDatasetElementOptions(t);this.options.showLine||(c.borderWidth=0),c.segment=this.options.segment,this.updateElement(n,void 0,{animated:!a,options:c},t),this.updateElements(i,r,l,t)}updateElements(t,s,n,i){const o=i==="reset",{iScale:a,vScale:r,_stacked:l,_dataset:c}=this._cachedMeta,{sharedOptions:d,includeOptions:h}=this._getSharedOptions(s,i),f=a.axis,u=r.axis,{spanGaps:b,segment:p}=this.options,g=Ae(b)?b:Number.POSITIVE_INFINITY,x=this.chart._animationsDisabled||o||i==="none",m=s+n,S=t.length;let k=s>0&&this.getParsed(s-1);for(let w=0;w<S;++w){const $=t[w],y=x?$:{};if(w<s||w>=m){y.skip=!0;continue}const v=this.getParsed(w),C=z(v[u]),P=y[f]=a.getPixelForValue(v[f],w),T=y[u]=o||C?r.getBasePixel():r.getPixelForValue(l?this.applyStack(r,v,l):v[u],w);y.skip=isNaN(P)||isNaN(T)||C,y.stop=w>0&&Math.abs(v[f]-k[f])>g,p&&(y.parsed=v,y.raw=c.data[w]),h&&(y.options=d||this.resolveDataElementOptions(w,$.active?"active":i)),x||this.updateElement($,w,y,i),k=v}}getMaxOverflow(){const t=this._cachedMeta,s=t.dataset,n=s.options&&s.options.borderWidth||0,i=t.data||[];if(!i.length)return n;const o=i[0].size(this.resolveDataElementOptions(0)),a=i[i.length-1].size(this.resolveDataElementOptions(i.length-1));return Math.max(n,o,a)/2}draw(){const t=this._cachedMeta;t.dataset.updateControlPoints(this.chart.chartArea,t.iScale.axis),super.draw()}}I(Ke,"id","line"),I(Ke,"defaults",{datasetElementType:"line",dataElementType:"point",showLine:!0,spanGaps:!1}),I(Ke,"overrides",{scales:{_index_:{type:"category"},_value_:{type:"linear"}}});class Xe extends Jt{getLabelAndValue(t){const s=this._cachedMeta.vScale,n=this.getParsed(t);return{label:s.getLabels()[t],value:""+s.getLabelForValue(n[s.axis])}}parseObjectData(t,s,n,i){return rr.bind(this)(t,s,n,i)}update(t){const s=this._cachedMeta,n=s.dataset,i=s.data||[],o=s.iScale.getLabels();if(n.points=i,t!=="resize"){const a=this.resolveDatasetElementOptions(t);this.options.showLine||(a.borderWidth=0);const r={_loop:!0,_fullLoop:o.length===i.length,options:a};this.updateElement(n,void 0,r,t)}this.updateElements(i,0,i.length,t)}updateElements(t,s,n,i){const o=this._cachedMeta.rScale,a=i==="reset";for(let r=s;r<s+n;r++){const l=t[r],c=this.resolveDataElementOptions(r,l.active?"active":i),d=o.getPointPositionForValue(r,this.getParsed(r).r),h=a?o.xCenter:d.x,f=a?o.yCenter:d.y,u={x:h,y:f,angle:d.angle,skip:isNaN(h)||isNaN(f),options:c};this.updateElement(l,r,u,i)}}}I(Xe,"id","radar"),I(Xe,"defaults",{datasetElementType:"line",dataElementType:"point",indexAxis:"r",showLine:!0,elements:{line:{fill:"start"}}}),I(Xe,"overrides",{aspectRatio:1,scales:{r:{type:"radialLinear"}}});function Bt(){throw new Error("This method is not implemented: Check that a complete date adapter is provided.")}class fn{constructor(t){I(this,"options");this.options=t||{}}static override(t){Object.assign(fn.prototype,t)}init(){}formats(){return Bt()}parse(){return Bt()}format(){return Bt()}add(){return Bt()}diff(){return Bt()}startOf(){return Bt()}endOf(){return Bt()}}var Ur={_date:fn};function Yr(e,t,s,n){const{controller:i,data:o,_sorted:a}=e,r=i._cachedMeta.iScale,l=e.dataset&&e.dataset.options?e.dataset.options.spanGaps:null;if(r&&t===r.axis&&t!=="r"&&a&&o.length){const c=r._reversePixels?_a:Ht;if(n){if(i._sharedOptions){const d=o[0],h=typeof d.getRange=="function"&&d.getRange(t);if(h){const f=c(o,t,s-h),u=c(o,t,s+h);return{lo:f.lo,hi:u.hi}}}}else{const d=c(o,t,s);if(l){const{vScale:h}=i._cachedMeta,{_parsed:f}=e,u=f.slice(0,d.lo+1).reverse().findIndex(p=>!z(p[h.axis]));d.lo-=Math.max(0,u);const b=f.slice(d.hi).findIndex(p=>!z(p[h.axis]));d.hi+=Math.max(0,b)}return d}}return{lo:0,hi:o.length-1}}function ps(e,t,s,n,i){const o=e.getSortedVisibleDatasetMetas(),a=s[t];for(let r=0,l=o.length;r<l;++r){const{index:c,data:d}=o[r],{lo:h,hi:f}=Yr(o[r],t,a,i);for(let u=h;u<=f;++u){const b=d[u];b.skip||n(b,c,u)}}}function Kr(e){const t=e.indexOf("x")!==-1,s=e.indexOf("y")!==-1;return function(n,i){const o=t?Math.abs(n.x-i.x):0,a=s?Math.abs(n.y-i.y):0;return Math.sqrt(Math.pow(o,2)+Math.pow(a,2))}}function As(e,t,s,n,i){const o=[];return!i&&!e.isPointInArea(t)||ps(e,s,t,function(r,l,c){!i&&!St(r,e.chartArea,0)||r.inRange(t.x,t.y,n)&&o.push({element:r,datasetIndex:l,index:c})},!0),o}function Xr(e,t,s,n){let i=[];function o(a,r,l){const{startAngle:c,endAngle:d}=a.getProps(["startAngle","endAngle"],n),{angle:h}=va(a,{x:t.x,y:t.y});Hi(h,c,d)&&i.push({element:a,datasetIndex:r,index:l})}return ps(e,s,t,o),i}function Zr(e,t,s,n,i,o){let a=[];const r=Kr(s);let l=Number.POSITIVE_INFINITY;function c(d,h,f){const u=d.inRange(t.x,t.y,i);if(n&&!u)return;const b=d.getCenterPoint(i);if(!(!!o||e.isPointInArea(b))&&!u)return;const g=r(t,b);g<l?(a=[{element:d,datasetIndex:h,index:f}],l=g):g===l&&a.push({element:d,datasetIndex:h,index:f})}return ps(e,s,t,c),a}function Ls(e,t,s,n,i,o){return!o&&!e.isPointInArea(t)?[]:s==="r"&&!n?Xr(e,t,s,i):Zr(e,t,s,n,i,o)}function Gn(e,t,s,n,i){const o=[],a=s==="x"?"inXRange":"inYRange";let r=!1;return ps(e,s,t,(l,c,d)=>{l[a]&&l[a](t[s],i)&&(o.push({element:l,datasetIndex:c,index:d}),r=r||l.inRange(t.x,t.y,i))}),n&&!r?[]:o}var Jr={modes:{index(e,t,s,n){const i=Ft(t,e),o=s.axis||"x",a=s.includeInvisible||!1,r=s.intersect?As(e,i,o,n,a):Ls(e,i,o,!1,n,a),l=[];return r.length?(e.getSortedVisibleDatasetMetas().forEach(c=>{const d=r[0].index,h=c.data[d];h&&!h.skip&&l.push({element:h,datasetIndex:c.index,index:d})}),l):[]},dataset(e,t,s,n){const i=Ft(t,e),o=s.axis||"xy",a=s.includeInvisible||!1;let r=s.intersect?As(e,i,o,n,a):Ls(e,i,o,!1,n,a);if(r.length>0){const l=r[0].datasetIndex,c=e.getDatasetMeta(l).data;r=[];for(let d=0;d<c.length;++d)r.push({element:c[d],datasetIndex:l,index:d})}return r},point(e,t,s,n){const i=Ft(t,e),o=s.axis||"xy",a=s.includeInvisible||!1;return As(e,i,o,n,a)},nearest(e,t,s,n){const i=Ft(t,e),o=s.axis||"xy",a=s.includeInvisible||!1;return Ls(e,i,o,s.intersect,n,a)},x(e,t,s,n){const i=Ft(t,e);return Gn(e,i,"x",s.intersect,n)},y(e,t,s,n){const i=Ft(t,e);return Gn(e,i,"y",s.intersect,n)}}};const lo=["left","top","right","bottom"];function le(e,t){return e.filter(s=>s.pos===t)}function Un(e,t){return e.filter(s=>lo.indexOf(s.pos)===-1&&s.box.axis===t)}function ce(e,t){return e.sort((s,n)=>{const i=t?n:s,o=t?s:n;return i.weight===o.weight?i.index-o.index:i.weight-o.weight})}function Qr(e){const t=[];let s,n,i,o,a,r;for(s=0,n=(e||[]).length;s<n;++s)i=e[s],{position:o,options:{stack:a,stackWeight:r=1}}=i,t.push({index:s,box:i,pos:o,horizontal:i.isHorizontal(),weight:i.weight,stack:a&&o+a,stackWeight:r});return t}function tl(e){const t={};for(const s of e){const{stack:n,pos:i,stackWeight:o}=s;if(!n||!lo.includes(i))continue;const a=t[n]||(t[n]={count:0,placed:0,weight:0,size:0});a.count++,a.weight+=o}return t}function el(e,t){const s=tl(e),{vBoxMaxWidth:n,hBoxMaxHeight:i}=t;let o,a,r;for(o=0,a=e.length;o<a;++o){r=e[o];const{fullSize:l}=r.box,c=s[r.stack],d=c&&r.stackWeight/c.weight;r.horizontal?(r.width=d?d*n:l&&t.availableWidth,r.height=i):(r.width=n,r.height=d?d*i:l&&t.availableHeight)}return s}function sl(e){const t=Qr(e),s=ce(t.filter(c=>c.box.fullSize),!0),n=ce(le(t,"left"),!0),i=ce(le(t,"right")),o=ce(le(t,"top"),!0),a=ce(le(t,"bottom")),r=Un(t,"x"),l=Un(t,"y");return{fullSize:s,leftAndTop:n.concat(o),rightAndBottom:i.concat(l).concat(a).concat(r),chartArea:le(t,"chartArea"),vertical:n.concat(i).concat(l),horizontal:o.concat(a).concat(r)}}function Yn(e,t,s,n){return Math.max(e[s],t[s])+Math.max(e[n],t[n])}function co(e,t){e.top=Math.max(e.top,t.top),e.left=Math.max(e.left,t.left),e.bottom=Math.max(e.bottom,t.bottom),e.right=Math.max(e.right,t.right)}function nl(e,t,s,n){const{pos:i,box:o}=s,a=e.maxPadding;if(!B(i)){s.size&&(e[i]-=s.size);const h=n[s.stack]||{size:0,count:1};h.size=Math.max(h.size,s.horizontal?o.height:o.width),s.size=h.size/h.count,e[i]+=s.size}o.getPadding&&co(a,o.getPadding());const r=Math.max(0,t.outerWidth-Yn(a,e,"left","right")),l=Math.max(0,t.outerHeight-Yn(a,e,"top","bottom")),c=r!==e.w,d=l!==e.h;return e.w=r,e.h=l,s.horizontal?{same:c,other:d}:{same:d,other:c}}function il(e){const t=e.maxPadding;function s(n){const i=Math.max(t[n]-e[n],0);return e[n]+=i,i}e.y+=s("top"),e.x+=s("left"),s("right"),s("bottom")}function ol(e,t){const s=t.maxPadding;function n(i){const o={left:0,top:0,right:0,bottom:0};return i.forEach(a=>{o[a]=Math.max(t[a],s[a])}),o}return n(e?["left","right"]:["top","bottom"])}function be(e,t,s,n){const i=[];let o,a,r,l,c,d;for(o=0,a=e.length,c=0;o<a;++o){r=e[o],l=r.box,l.update(r.width||t.w,r.height||t.h,ol(r.horizontal,t));const{same:h,other:f}=nl(t,s,r,n);c|=h&&i.length,d=d||f,l.fullSize||i.push(r)}return c&&be(i,t,s,n)||d}function Fe(e,t,s,n,i){e.top=s,e.left=t,e.right=t+n,e.bottom=s+i,e.width=n,e.height=i}function Kn(e,t,s,n){const i=s.padding;let{x:o,y:a}=t;for(const r of e){const l=r.box,c=n[r.stack]||{placed:0,weight:1},d=r.stackWeight/c.weight||1;if(r.horizontal){const h=t.w*d,f=c.size||l.height;is(c.start)&&(a=c.start),l.fullSize?Fe(l,i.left,a,s.outerWidth-i.right-i.left,f):Fe(l,t.left+c.placed,a,h,f),c.start=a,c.placed+=h,a=l.bottom}else{const h=t.h*d,f=c.size||l.width;is(c.start)&&(o=c.start),l.fullSize?Fe(l,o,i.top,f,s.outerHeight-i.bottom-i.top):Fe(l,o,t.top+c.placed,f,h),c.start=o,c.placed+=h,o=l.right}}t.x=o,t.y=a}var Ct={addBox(e,t){e.boxes||(e.boxes=[]),t.fullSize=t.fullSize||!1,t.position=t.position||"top",t.weight=t.weight||0,t._layers=t._layers||function(){return[{z:0,draw(s){t.draw(s)}}]},e.boxes.push(t)},removeBox(e,t){const s=e.boxes?e.boxes.indexOf(t):-1;s!==-1&&e.boxes.splice(s,1)},configure(e,t,s){t.fullSize=s.fullSize,t.position=s.position,t.weight=s.weight},update(e,t,s,n){if(!e)return;const i=et(e.options.layout.padding),o=Math.max(t-i.width,0),a=Math.max(s-i.height,0),r=sl(e.boxes),l=r.vertical,c=r.horizontal;H(e.boxes,p=>{typeof p.beforeLayout=="function"&&p.beforeLayout()});const d=l.reduce((p,g)=>g.box.options&&g.box.options.display===!1?p:p+1,0)||1,h=Object.freeze({outerWidth:t,outerHeight:s,padding:i,availableWidth:o,availableHeight:a,vBoxMaxWidth:o/2/d,hBoxMaxHeight:a/2}),f=Object.assign({},i);co(f,et(n));const u=Object.assign({maxPadding:f,w:o,h:a,x:i.left,y:i.top},i),b=el(l.concat(c),h);be(r.fullSize,u,h,b),be(l,u,h,b),be(c,u,h,b)&&be(l,u,h,b),il(u),Kn(r.leftAndTop,u,h,b),u.x+=u.w,u.y+=u.h,Kn(r.rightAndBottom,u,h,b),e.chartArea={left:u.left,top:u.top,right:u.left+u.w,bottom:u.top+u.h,height:u.h,width:u.w},H(r.chartArea,p=>{const g=p.box;Object.assign(g,e.chartArea),g.update(u.w,u.h,{left:0,top:0,right:0,bottom:0})})}};class ho{acquireContext(t,s){}releaseContext(t){return!1}addEventListener(t,s,n){}removeEventListener(t,s,n){}getDevicePixelRatio(){return 1}getMaximumSize(t,s,n,i){return s=Math.max(0,s||t.width),n=n||t.height,{width:s,height:Math.max(0,i?Math.floor(s/i):n)}}isAttached(t){return!0}updateConfig(t){}}class al extends ho{acquireContext(t){return t&&t.getContext&&t.getContext("2d")||null}updateConfig(t){t.options.animation=!1}}const Ze="$chartjs",rl={touchstart:"mousedown",touchmove:"mousemove",touchend:"mouseup",pointerenter:"mouseenter",pointerdown:"mousedown",pointermove:"mousemove",pointerup:"mouseup",pointerleave:"mouseout",pointerout:"mouseout"},Xn=e=>e===null||e==="";function ll(e,t){const s=e.style,n=e.getAttribute("height"),i=e.getAttribute("width");if(e[Ze]={initial:{height:n,width:i,style:{display:s.display,height:s.height,width:s.width}}},s.display=s.display||"block",s.boxSizing=s.boxSizing||"border-box",Xn(i)){const o=En(e,"width");o!==void 0&&(e.width=o)}if(Xn(n))if(e.style.height==="")e.height=e.width/(t||2);else{const o=En(e,"height");o!==void 0&&(e.height=o)}return e}const uo=wr?{passive:!0}:!1;function cl(e,t,s){e&&e.addEventListener(t,s,uo)}function dl(e,t,s){e&&e.canvas&&e.canvas.removeEventListener(t,s,uo)}function hl(e,t){const s=rl[e.type]||e.type,{x:n,y:i}=Ft(e,t);return{type:s,chart:t,native:e,x:n!==void 0?n:null,y:i!==void 0?i:null}}function cs(e,t){for(const s of e)if(s===t||s.contains(t))return!0}function ul(e,t,s){const n=e.canvas,i=new MutationObserver(o=>{let a=!1;for(const r of o)a=a||cs(r.addedNodes,n),a=a&&!cs(r.removedNodes,n);a&&s()});return i.observe(document,{childList:!0,subtree:!0}),i}function fl(e,t,s){const n=e.canvas,i=new MutationObserver(o=>{let a=!1;for(const r of o)a=a||cs(r.removedNodes,n),a=a&&!cs(r.addedNodes,n);a&&s()});return i.observe(document,{childList:!0,subtree:!0}),i}const Le=new Map;let Zn=0;function fo(){const e=window.devicePixelRatio;e!==Zn&&(Zn=e,Le.forEach((t,s)=>{s.currentDevicePixelRatio!==e&&t()}))}function pl(e,t){Le.size||window.addEventListener("resize",fo),Le.set(e,t)}function bl(e){Le.delete(e),Le.size||window.removeEventListener("resize",fo)}function gl(e,t,s){const n=e.canvas,i=n&&un(n);if(!i)return;const o=Vi((r,l)=>{const c=i.clientWidth;s(r,l),c<i.clientWidth&&s()},window),a=new ResizeObserver(r=>{const l=r[0],c=l.contentRect.width,d=l.contentRect.height;c===0&&d===0||o(c,d)});return a.observe(i),pl(e,o),a}function Ms(e,t,s){s&&s.disconnect(),t==="resize"&&bl(e)}function xl(e,t,s){const n=e.canvas,i=Vi(o=>{e.ctx!==null&&s(hl(o,e))},e);return cl(n,t,i),i}class ml extends ho{acquireContext(t,s){const n=t&&t.getContext&&t.getContext("2d");return n&&n.canvas===t?(ll(t,s),n):null}releaseContext(t){const s=t.canvas;if(!s[Ze])return!1;const n=s[Ze].initial;["height","width"].forEach(o=>{const a=n[o];z(a)?s.removeAttribute(o):s.setAttribute(o,a)});const i=n.style||{};return Object.keys(i).forEach(o=>{s.style[o]=i[o]}),s.width=s.width,delete s[Ze],!0}addEventListener(t,s,n){this.removeEventListener(t,s);const i=t.$proxies||(t.$proxies={}),a={attach:ul,detach:fl,resize:gl}[s]||xl;i[s]=a(t,s,n)}removeEventListener(t,s){const n=t.$proxies||(t.$proxies={}),i=n[s];if(!i)return;({attach:Ms,detach:Ms,resize:Ms}[s]||dl)(t,s,i),n[s]=void 0}getDevicePixelRatio(){return window.devicePixelRatio}getMaximumSize(t,s,n,i){return yr(t,s,n,i)}isAttached(t){const s=t&&un(t);return!!(s&&s.isConnected)}}function vl(e){return!hn()||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas?al:ml}class It{constructor(){I(this,"x");I(this,"y");I(this,"active",!1);I(this,"options");I(this,"$animations")}tooltipPosition(t){const{x:s,y:n}=this.getProps(["x","y"],t);return{x:s,y:n}}hasValue(){return Ae(this.x)&&Ae(this.y)}getProps(t,s){const n=this.$animations;if(!s||!n)return this;const i={};return t.forEach(o=>{i[o]=n[o]&&n[o].active()?n[o]._to:this[o]}),i}}I(It,"defaults",{}),I(It,"defaultRoutes");function yl(e,t){const s=e.options.ticks,n=wl(e),i=Math.min(s.maxTicksLimit||n,n),o=s.major.enabled?kl(t):[],a=o.length,r=o[0],l=o[a-1],c=[];if(a>i)return Sl(t,c,o,a/i),c;const d=_l(o,t,i);if(a>0){let h,f;const u=a>1?Math.round((l-r)/(a-1)):null;for(je(t,c,d,z(u)?0:r-u,r),h=0,f=a-1;h<f;h++)je(t,c,d,o[h],o[h+1]);return je(t,c,d,l,z(u)?t.length:l+u),c}return je(t,c,d),c}function wl(e){const t=e.options.offset,s=e._tickSize(),n=e._length/s+(t?0:1),i=e._maxLength/s;return Math.floor(Math.min(n,i))}function _l(e,t,s){const n=$l(e),i=t.length/s;if(!n)return Math.max(i,1);const o=ba(n);for(let a=0,r=o.length-1;a<r;a++){const l=o[a];if(l>i)return l}return Math.max(i,1)}function kl(e){const t=[];let s,n;for(s=0,n=e.length;s<n;s++)e[s].major&&t.push(s);return t}function Sl(e,t,s,n){let i=0,o=s[0],a;for(n=Math.ceil(n),a=0;a<e.length;a++)a===o&&(t.push(e[a]),i++,o=s[i*n])}function je(e,t,s,n,i){const o=E(n,0),a=Math.min(E(i,e.length),e.length);let r=0,l,c,d;for(s=Math.ceil(s),i&&(l=i-n,s=l/Math.floor(l/s)),d=o;d<0;)r++,d=Math.round(o+r*s);for(c=Math.max(o,0);c<a;c++)c===d&&(t.push(e[c]),r++,d=Math.round(o+r*s))}function $l(e){const t=e.length;let s,n;if(t<2)return!1;for(n=e[0],s=1;s<t;++s)if(e[s]-e[s-1]!==n)return!1;return n}const Al=e=>e==="left"?"right":e==="right"?"left":e,Jn=(e,t,s)=>t==="top"||t==="left"?e[t]+s:e[t]-s,Qn=(e,t)=>Math.min(t||e,e);function ti(e,t){const s=[],n=e.length/t,i=e.length;let o=0;for(;o<i;o+=n)s.push(e[Math.floor(o)]);return s}function Ll(e,t,s){const n=e.ticks.length,i=Math.min(t,n-1),o=e._startPixel,a=e._endPixel,r=1e-6;let l=e.getPixelForTick(i),c;if(!(s&&(n===1?c=Math.max(l-o,a-l):t===0?c=(e.getPixelForTick(1)-l)/2:c=(l-e.getPixelForTick(i-1))/2,l+=i<t?c:-c,l<o-r||l>a+r)))return l}function Ml(e,t){H(e,s=>{const n=s.gc,i=n.length/2;let o;if(i>t){for(o=0;o<i;++o)delete s.data[n[o]];n.splice(0,i)}})}function de(e){return e.drawTicks?e.tickLength:0}function ei(e,t){if(!e.display)return 0;const s=Q(e.font,t),n=et(e.padding);return(K(e.text)?e.text.length:1)*s.lineHeight+n.height}function Cl(e,t){return Ot(e,{scale:t,type:"scale"})}function Pl(e,t,s){return Ot(e,{tick:s,index:t,type:"tick"})}function Tl(e,t,s){let n=qi(e);return(s&&t!=="right"||!s&&t==="right")&&(n=Al(n)),n}function Dl(e,t,s,n){const{top:i,left:o,bottom:a,right:r,chart:l}=e,{chartArea:c,scales:d}=l;let h=0,f,u,b;const p=a-i,g=r-o;if(e.isHorizontal()){if(u=ot(n,o,r),B(s)){const x=Object.keys(s)[0],m=s[x];b=d[x].getPixelForValue(m)+p-t}else s==="center"?b=(c.bottom+c.top)/2+p-t:b=Jn(e,s,t);f=r-o}else{if(B(s)){const x=Object.keys(s)[0],m=s[x];u=d[x].getPixelForValue(m)-g+t}else s==="center"?u=(c.left+c.right)/2-g+t:u=Jn(e,s,t);b=ot(n,a,i),h=s==="left"?-rt:rt}return{titleX:u,titleY:b,maxWidth:f,rotation:h}}class oe extends It{constructor(t){super(),this.id=t.id,this.type=t.type,this.options=void 0,this.ctx=t.ctx,this.chart=t.chart,this.top=void 0,this.bottom=void 0,this.left=void 0,this.right=void 0,this.width=void 0,this.height=void 0,this._margins={left:0,right:0,top:0,bottom:0},this.maxWidth=void 0,this.maxHeight=void 0,this.paddingTop=void 0,this.paddingBottom=void 0,this.paddingLeft=void 0,this.paddingRight=void 0,this.axis=void 0,this.labelRotation=void 0,this.min=void 0,this.max=void 0,this._range=void 0,this.ticks=[],this._gridLineItems=null,this._labelItems=null,this._labelSizes=null,this._length=0,this._maxLength=0,this._longestTextCache={},this._startPixel=void 0,this._endPixel=void 0,this._reversePixels=!1,this._userMax=void 0,this._userMin=void 0,this._suggestedMax=void 0,this._suggestedMin=void 0,this._ticksLength=0,this._borderValue=0,this._cache={},this._dataLimitsCached=!1,this.$context=void 0}init(t){this.options=t.setContext(this.getContext()),this.axis=t.axis,this._userMin=this.parse(t.min),this._userMax=this.parse(t.max),this._suggestedMin=this.parse(t.suggestedMin),this._suggestedMax=this.parse(t.suggestedMax)}parse(t,s){return t}getUserBounds(){let{_userMin:t,_userMax:s,_suggestedMin:n,_suggestedMax:i}=this;return t=bt(t,Number.POSITIVE_INFINITY),s=bt(s,Number.NEGATIVE_INFINITY),n=bt(n,Number.POSITIVE_INFINITY),i=bt(i,Number.NEGATIVE_INFINITY),{min:bt(t,n),max:bt(s,i),minDefined:J(t),maxDefined:J(s)}}getMinMax(t){let{min:s,max:n,minDefined:i,maxDefined:o}=this.getUserBounds(),a;if(i&&o)return{min:s,max:n};const r=this.getMatchingVisibleMetas();for(let l=0,c=r.length;l<c;++l)a=r[l].controller.getMinMax(this,t),i||(s=Math.min(s,a.min)),o||(n=Math.max(n,a.max));return s=o&&s>n?n:s,n=i&&s>n?s:n,{min:bt(s,bt(n,s)),max:bt(n,bt(s,n))}}getPadding(){return{left:this.paddingLeft||0,top:this.paddingTop||0,right:this.paddingRight||0,bottom:this.paddingBottom||0}}getTicks(){return this.ticks}getLabels(){const t=this.chart.data;return this.options.labels||(this.isHorizontal()?t.xLabels:t.yLabels)||t.labels||[]}getLabelItems(t=this.chart.chartArea){return this._labelItems||(this._labelItems=this._computeLabelItems(t))}beforeLayout(){this._cache={},this._dataLimitsCached=!1}beforeUpdate(){q(this.options.beforeUpdate,[this])}update(t,s,n){const{beginAtZero:i,grace:o,ticks:a}=this.options,r=a.sampleSize;this.beforeUpdate(),this.maxWidth=t,this.maxHeight=s,this._margins=n=Object.assign({left:0,right:0,top:0,bottom:0},n),this.ticks=null,this._labelSizes=null,this._gridLineItems=null,this._labelItems=null,this.beforeSetDimensions(),this.setDimensions(),this.afterSetDimensions(),this._maxLength=this.isHorizontal()?this.width+n.left+n.right:this.height+n.top+n.bottom,this._dataLimitsCached||(this.beforeDataLimits(),this.determineDataLimits(),this.afterDataLimits(),this._range=Za(this,o,i),this._dataLimitsCached=!0),this.beforeBuildTicks(),this.ticks=this.buildTicks()||[],this.afterBuildTicks();const l=r<this.ticks.length;this._convertTicksToLabels(l?ti(this.ticks,r):this.ticks),this.configure(),this.beforeCalculateLabelRotation(),this.calculateLabelRotation(),this.afterCalculateLabelRotation(),a.display&&(a.autoSkip||a.source==="auto")&&(this.ticks=yl(this,this.ticks),this._labelSizes=null,this.afterAutoSkip()),l&&this._convertTicksToLabels(this.ticks),this.beforeFit(),this.fit(),this.afterFit(),this.afterUpdate()}configure(){let t=this.options.reverse,s,n;this.isHorizontal()?(s=this.left,n=this.right):(s=this.top,n=this.bottom,t=!t),this._startPixel=s,this._endPixel=n,this._reversePixels=t,this._length=n-s,this._alignToPixels=this.options.alignToPixels}afterUpdate(){q(this.options.afterUpdate,[this])}beforeSetDimensions(){q(this.options.beforeSetDimensions,[this])}setDimensions(){this.isHorizontal()?(this.width=this.maxWidth,this.left=0,this.right=this.width):(this.height=this.maxHeight,this.top=0,this.bottom=this.height),this.paddingLeft=0,this.paddingTop=0,this.paddingRight=0,this.paddingBottom=0}afterSetDimensions(){q(this.options.afterSetDimensions,[this])}_callHooks(t){this.chart.notifyPlugins(t,this.getContext()),q(this.options[t],[this])}beforeDataLimits(){this._callHooks("beforeDataLimits")}determineDataLimits(){}afterDataLimits(){this._callHooks("afterDataLimits")}beforeBuildTicks(){this._callHooks("beforeBuildTicks")}buildTicks(){return[]}afterBuildTicks(){this._callHooks("afterBuildTicks")}beforeTickToLabelConversion(){q(this.options.beforeTickToLabelConversion,[this])}generateTickLabels(t){const s=this.options.ticks;let n,i,o;for(n=0,i=t.length;n<i;n++)o=t[n],o.label=q(s.callback,[o.value,n,t],this)}afterTickToLabelConversion(){q(this.options.afterTickToLabelConversion,[this])}beforeCalculateLabelRotation(){q(this.options.beforeCalculateLabelRotation,[this])}calculateLabelRotation(){const t=this.options,s=t.ticks,n=Qn(this.ticks.length,t.ticks.maxTicksLimit),i=s.minRotation||0,o=s.maxRotation;let a=i,r,l,c;if(!this._isVisible()||!s.display||i>=o||n<=1||!this.isHorizontal()){this.labelRotation=i;return}const d=this._getLabelSizes(),h=d.widest.width,f=d.highest.height,u=dt(this.chart.width-h,0,this.maxWidth);r=t.offset?this.maxWidth/n:u/(n-1),h+6>r&&(r=u/(n-(t.offset?.5:1)),l=this.maxHeight-de(t.grid)-s.padding-ei(t.title,this.chart.options.font),c=Math.sqrt(h*h+f*f),a=nn(Math.min(Math.asin(dt((d.highest.height+6)/r,-1,1)),Math.asin(dt(l/c,-1,1))-Math.asin(dt(f/c,-1,1)))),a=Math.max(i,Math.min(o,a))),this.labelRotation=a}afterCalculateLabelRotation(){q(this.options.afterCalculateLabelRotation,[this])}afterAutoSkip(){}beforeFit(){q(this.options.beforeFit,[this])}fit(){const t={width:0,height:0},{chart:s,options:{ticks:n,title:i,grid:o}}=this,a=this._isVisible(),r=this.isHorizontal();if(a){const l=ei(i,s.options.font);if(r?(t.width=this.maxWidth,t.height=de(o)+l):(t.height=this.maxHeight,t.width=de(o)+l),n.display&&this.ticks.length){const{first:c,last:d,widest:h,highest:f}=this._getLabelSizes(),u=n.padding*2,b=Lt(this.labelRotation),p=Math.cos(b),g=Math.sin(b);if(r){const x=n.mirror?0:g*h.width+p*f.height;t.height=Math.min(this.maxHeight,t.height+x+u)}else{const x=n.mirror?0:p*h.width+g*f.height;t.width=Math.min(this.maxWidth,t.width+x+u)}this._calculatePadding(c,d,g,p)}}this._handleMargins(),r?(this.width=this._length=s.width-this._margins.left-this._margins.right,this.height=t.height):(this.width=t.width,this.height=this._length=s.height-this._margins.top-this._margins.bottom)}_calculatePadding(t,s,n,i){const{ticks:{align:o,padding:a},position:r}=this.options,l=this.labelRotation!==0,c=r!=="top"&&this.axis==="x";if(this.isHorizontal()){const d=this.getPixelForTick(0)-this.left,h=this.right-this.getPixelForTick(this.ticks.length-1);let f=0,u=0;l?c?(f=i*t.width,u=n*s.height):(f=n*t.height,u=i*s.width):o==="start"?u=s.width:o==="end"?f=t.width:o!=="inner"&&(f=t.width/2,u=s.width/2),this.paddingLeft=Math.max((f-d+a)*this.width/(this.width-d),0),this.paddingRight=Math.max((u-h+a)*this.width/(this.width-h),0)}else{let d=s.height/2,h=t.height/2;o==="start"?(d=0,h=t.height):o==="end"&&(d=s.height,h=0),this.paddingTop=d+a,this.paddingBottom=h+a}}_handleMargins(){this._margins&&(this._margins.left=Math.max(this.paddingLeft,this._margins.left),this._margins.top=Math.max(this.paddingTop,this._margins.top),this._margins.right=Math.max(this.paddingRight,this._margins.right),this._margins.bottom=Math.max(this.paddingBottom,this._margins.bottom))}afterFit(){q(this.options.afterFit,[this])}isHorizontal(){const{axis:t,position:s}=this.options;return s==="top"||s==="bottom"||t==="x"}isFullSize(){return this.options.fullSize}_convertTicksToLabels(t){this.beforeTickToLabelConversion(),this.generateTickLabels(t);let s,n;for(s=0,n=t.length;s<n;s++)z(t[s].label)&&(t.splice(s,1),n--,s--);this.afterTickToLabelConversion()}_getLabelSizes(){let t=this._labelSizes;if(!t){const s=this.options.ticks.sampleSize;let n=this.ticks;s<n.length&&(n=ti(n,s)),this._labelSizes=t=this._computeLabelSizes(n,n.length,this.options.ticks.maxTicksLimit)}return t}_computeLabelSizes(t,s,n){const{ctx:i,_longestTextCache:o}=this,a=[],r=[],l=Math.floor(s/Qn(s,n));let c=0,d=0,h,f,u,b,p,g,x,m,S,k,w;for(h=0;h<s;h+=l){if(b=t[h].label,p=this._resolveTickFontOptions(h),i.font=g=p.string,x=o[g]=o[g]||{data:{},gc:[]},m=p.lineHeight,S=k=0,!z(b)&&!K(b))S=as(i,x.data,x.gc,S,b),k=m;else if(K(b))for(f=0,u=b.length;f<u;++f)w=b[f],!z(w)&&!K(w)&&(S=as(i,x.data,x.gc,S,w),k+=m);a.push(S),r.push(k),c=Math.max(S,c),d=Math.max(k,d)}Ml(o,s);const $=a.indexOf(c),y=r.indexOf(d),v=C=>({width:a[C]||0,height:r[C]||0});return{first:v(0),last:v(s-1),widest:v($),highest:v(y),widths:a,heights:r}}getLabelForValue(t){return t}getPixelForValue(t,s){return NaN}getValueForPixel(t){}getPixelForTick(t){const s=this.ticks;return t<0||t>s.length-1?null:this.getPixelForValue(s[t].value)}getPixelForDecimal(t){this._reversePixels&&(t=1-t);const s=this._startPixel+t*this._length;return wa(this._alignToPixels?Nt(this.chart,s,0):s)}getDecimalForPixel(t){const s=(t-this._startPixel)/this._length;return this._reversePixels?1-s:s}getBasePixel(){return this.getPixelForValue(this.getBaseValue())}getBaseValue(){const{min:t,max:s}=this;return t<0&&s<0?s:t>0&&s>0?t:0}getContext(t){const s=this.ticks||[];if(t>=0&&t<s.length){const n=s[t];return n.$context||(n.$context=Pl(this.getContext(),t,n))}return this.$context||(this.$context=Cl(this.chart.getContext(),this))}_tickSize(){const t=this.options.ticks,s=Lt(this.labelRotation),n=Math.abs(Math.cos(s)),i=Math.abs(Math.sin(s)),o=this._getLabelSizes(),a=t.autoSkipPadding||0,r=o?o.widest.width+a:0,l=o?o.highest.height+a:0;return this.isHorizontal()?l*n>r*i?r/n:l/i:l*i<r*n?l/n:r/i}_isVisible(){const t=this.options.display;return t!=="auto"?!!t:this.getMatchingVisibleMetas().length>0}_computeGridLineItems(t){const s=this.axis,n=this.chart,i=this.options,{grid:o,position:a,border:r}=i,l=o.offset,c=this.isHorizontal(),h=this.ticks.length+(l?1:0),f=de(o),u=[],b=r.setContext(this.getContext()),p=b.display?b.width:0,g=p/2,x=function(U){return Nt(n,U,p)};let m,S,k,w,$,y,v,C,P,T,A,O;if(a==="top")m=x(this.bottom),y=this.bottom-f,C=m-g,T=x(t.top)+g,O=t.bottom;else if(a==="bottom")m=x(this.top),T=t.top,O=x(t.bottom)-g,y=m+g,C=this.top+f;else if(a==="left")m=x(this.right),$=this.right-f,v=m-g,P=x(t.left)+g,A=t.right;else if(a==="right")m=x(this.left),P=t.left,A=x(t.right)-g,$=m+g,v=this.left+f;else if(s==="x"){if(a==="center")m=x((t.top+t.bottom)/2+.5);else if(B(a)){const U=Object.keys(a)[0],G=a[U];m=x(this.chart.scales[U].getPixelForValue(G))}T=t.top,O=t.bottom,y=m+g,C=y+f}else if(s==="y"){if(a==="center")m=x((t.left+t.right)/2);else if(B(a)){const U=Object.keys(a)[0],G=a[U];m=x(this.chart.scales[U].getPixelForValue(G))}$=m-g,v=$-f,P=t.left,A=t.right}const V=E(i.ticks.maxTicksLimit,h),W=Math.max(1,Math.ceil(h/V));for(S=0;S<h;S+=W){const U=this.getContext(S),G=o.setContext(U),M=r.setContext(U),F=G.lineWidth,st=G.color,pt=M.dash||[],Y=M.dashOffset,D=G.tickWidth,L=G.tickColor,R=G.tickBorderDash||[],N=G.tickBorderDashOffset;k=Ll(this,S,l),k!==void 0&&(w=Nt(n,k,F),c?$=v=P=A=w:y=C=T=O=w,u.push({tx1:$,ty1:y,tx2:v,ty2:C,x1:P,y1:T,x2:A,y2:O,width:F,color:st,borderDash:pt,borderDashOffset:Y,tickWidth:D,tickColor:L,tickBorderDash:R,tickBorderDashOffset:N}))}return this._ticksLength=h,this._borderValue=m,u}_computeLabelItems(t){const s=this.axis,n=this.options,{position:i,ticks:o}=n,a=this.isHorizontal(),r=this.ticks,{align:l,crossAlign:c,padding:d,mirror:h}=o,f=de(n.grid),u=f+d,b=h?-d:u,p=-Lt(this.labelRotation),g=[];let x,m,S,k,w,$,y,v,C,P,T,A,O="middle";if(i==="top")$=this.bottom-b,y=this._getXAxisLabelAlignment();else if(i==="bottom")$=this.top+b,y=this._getXAxisLabelAlignment();else if(i==="left"){const W=this._getYAxisLabelAlignment(f);y=W.textAlign,w=W.x}else if(i==="right"){const W=this._getYAxisLabelAlignment(f);y=W.textAlign,w=W.x}else if(s==="x"){if(i==="center")$=(t.top+t.bottom)/2+u;else if(B(i)){const W=Object.keys(i)[0],U=i[W];$=this.chart.scales[W].getPixelForValue(U)+u}y=this._getXAxisLabelAlignment()}else if(s==="y"){if(i==="center")w=(t.left+t.right)/2-u;else if(B(i)){const W=Object.keys(i)[0],U=i[W];w=this.chart.scales[W].getPixelForValue(U)}y=this._getYAxisLabelAlignment(f).textAlign}s==="y"&&(l==="start"?O="top":l==="end"&&(O="bottom"));const V=this._getLabelSizes();for(x=0,m=r.length;x<m;++x){S=r[x],k=S.label;const W=o.setContext(this.getContext(x));v=this.getPixelForTick(x)+o.labelOffset,C=this._resolveTickFontOptions(x),P=C.lineHeight,T=K(k)?k.length:1;const U=T/2,G=W.color,M=W.textStrokeColor,F=W.textStrokeWidth;let st=y;a?(w=v,y==="inner"&&(x===m-1?st=this.options.reverse?"left":"right":x===0?st=this.options.reverse?"right":"left":st="center"),i==="top"?c==="near"||p!==0?A=-T*P+P/2:c==="center"?A=-V.highest.height/2-U*P+P:A=-V.highest.height+P/2:c==="near"||p!==0?A=P/2:c==="center"?A=V.highest.height/2-U*P:A=V.highest.height-T*P,h&&(A*=-1),p!==0&&!W.showLabelBackdrop&&(w+=P/2*Math.sin(p))):($=v,A=(1-T)*P/2);let pt;if(W.showLabelBackdrop){const Y=et(W.backdropPadding),D=V.heights[x],L=V.widths[x];let R=A-Y.top,N=0-Y.left;switch(O){case"middle":R-=D/2;break;case"bottom":R-=D;break}switch(y){case"center":N-=L/2;break;case"right":N-=L;break;case"inner":x===m-1?N-=L:x>0&&(N-=L/2);break}pt={left:N,top:R,width:L+Y.width,height:D+Y.height,color:W.backdropColor}}g.push({label:k,font:C,textOffset:A,options:{rotation:p,color:G,strokeColor:M,strokeWidth:F,textAlign:st,textBaseline:O,translation:[w,$],backdrop:pt}})}return g}_getXAxisLabelAlignment(){const{position:t,ticks:s}=this.options;if(-Lt(this.labelRotation))return t==="top"?"left":"right";let i="center";return s.align==="start"?i="left":s.align==="end"?i="right":s.align==="inner"&&(i="inner"),i}_getYAxisLabelAlignment(t){const{position:s,ticks:{crossAlign:n,mirror:i,padding:o}}=this.options,a=this._getLabelSizes(),r=t+o,l=a.widest.width;let c,d;return s==="left"?i?(d=this.right+o,n==="near"?c="left":n==="center"?(c="center",d+=l/2):(c="right",d+=l)):(d=this.right-r,n==="near"?c="right":n==="center"?(c="center",d-=l/2):(c="left",d=this.left)):s==="right"?i?(d=this.left+o,n==="near"?c="right":n==="center"?(c="center",d-=l/2):(c="left",d-=l)):(d=this.left+r,n==="near"?c="left":n==="center"?(c="center",d+=l/2):(c="right",d=this.right)):c="right",{textAlign:c,x:d}}_computeLabelArea(){if(this.options.ticks.mirror)return;const t=this.chart,s=this.options.position;if(s==="left"||s==="right")return{top:0,left:this.left,bottom:t.height,right:this.right};if(s==="top"||s==="bottom")return{top:this.top,left:0,bottom:this.bottom,right:t.width}}drawBackground(){const{ctx:t,options:{backgroundColor:s},left:n,top:i,width:o,height:a}=this;s&&(t.save(),t.fillStyle=s,t.fillRect(n,i,o,a),t.restore())}getLineWidthForValue(t){const s=this.options.grid;if(!this._isVisible()||!s.display)return 0;const i=this.ticks.findIndex(o=>o.value===t);return i>=0?s.setContext(this.getContext(i)).lineWidth:0}drawGrid(t){const s=this.options.grid,n=this.ctx,i=this._gridLineItems||(this._gridLineItems=this._computeGridLineItems(t));let o,a;const r=(l,c,d)=>{!d.width||!d.color||(n.save(),n.lineWidth=d.width,n.strokeStyle=d.color,n.setLineDash(d.borderDash||[]),n.lineDashOffset=d.borderDashOffset,n.beginPath(),n.moveTo(l.x,l.y),n.lineTo(c.x,c.y),n.stroke(),n.restore())};if(s.display)for(o=0,a=i.length;o<a;++o){const l=i[o];s.drawOnChartArea&&r({x:l.x1,y:l.y1},{x:l.x2,y:l.y2},l),s.drawTicks&&r({x:l.tx1,y:l.ty1},{x:l.tx2,y:l.ty2},{color:l.tickColor,width:l.tickWidth,borderDash:l.tickBorderDash,borderDashOffset:l.tickBorderDashOffset})}}drawBorder(){const{chart:t,ctx:s,options:{border:n,grid:i}}=this,o=n.setContext(this.getContext()),a=n.display?o.width:0;if(!a)return;const r=i.setContext(this.getContext(0)).lineWidth,l=this._borderValue;let c,d,h,f;this.isHorizontal()?(c=Nt(t,this.left,a)-a/2,d=Nt(t,this.right,r)+r/2,h=f=l):(h=Nt(t,this.top,a)-a/2,f=Nt(t,this.bottom,r)+r/2,c=d=l),s.save(),s.lineWidth=o.width,s.strokeStyle=o.color,s.beginPath(),s.moveTo(c,h),s.lineTo(d,f),s.stroke(),s.restore()}drawLabels(t){if(!this.options.ticks.display)return;const n=this.ctx,i=this._computeLabelArea();i&&hs(n,i);const o=this.getLabelItems(t);for(const a of o){const r=a.options,l=a.font,c=a.label,d=a.textOffset;ee(n,c,0,d,l,r)}i&&us(n)}drawTitle(){const{ctx:t,options:{position:s,title:n,reverse:i}}=this;if(!n.display)return;const o=Q(n.font),a=et(n.padding),r=n.align;let l=o.lineHeight/2;s==="bottom"||s==="center"||B(s)?(l+=a.bottom,K(n.text)&&(l+=o.lineHeight*(n.text.length-1))):l+=a.top;const{titleX:c,titleY:d,maxWidth:h,rotation:f}=Dl(this,l,s,r);ee(t,n.text,0,0,o,{color:n.color,maxWidth:h,rotation:f,textAlign:Tl(r,s,i),textBaseline:"middle",translation:[c,d]})}draw(t){this._isVisible()&&(this.drawBackground(),this.drawGrid(t),this.drawBorder(),this.drawTitle(),this.drawLabels(t))}_layers(){const t=this.options,s=t.ticks&&t.ticks.z||0,n=E(t.grid&&t.grid.z,-1),i=E(t.border&&t.border.z,0);return!this._isVisible()||this.draw!==oe.prototype.draw?[{z:s,draw:o=>{this.draw(o)}}]:[{z:n,draw:o=>{this.drawBackground(),this.drawGrid(o),this.drawTitle()}},{z:i,draw:()=>{this.drawBorder()}},{z:s,draw:o=>{this.drawLabels(o)}}]}getMatchingVisibleMetas(t){const s=this.chart.getSortedVisibleDatasetMetas(),n=this.axis+"AxisID",i=[];let o,a;for(o=0,a=s.length;o<a;++o){const r=s[o];r[n]===this.id&&(!t||r.type===t)&&i.push(r)}return i}_resolveTickFontOptions(t){const s=this.options.ticks.setContext(this.getContext(t));return Q(s.font)}_maxDigits(){const t=this._resolveTickFontOptions(0).lineHeight;return(this.isHorizontal()?this.width:this.height)/t}}class He{constructor(t,s,n){this.type=t,this.scope=s,this.override=n,this.items=Object.create(null)}isForType(t){return Object.prototype.isPrototypeOf.call(this.type.prototype,t.prototype)}register(t){const s=Object.getPrototypeOf(t);let n;Rl(s)&&(n=this.register(s));const i=this.items,o=t.id,a=this.scope+"."+o;if(!o)throw new Error("class does not have id: "+t);return o in i||(i[o]=t,Il(t,a,n),this.override&&X.override(t.id,t.overrides)),a}get(t){return this.items[t]}unregister(t){const s=this.items,n=t.id,i=this.scope;n in s&&delete s[n],i&&n in X[i]&&(delete X[i][n],this.override&&delete Vt[n])}}function Il(e,t,s){const n=Se(Object.create(null),[s?X.get(s):{},X.get(t),e.defaults]);X.set(t,n),e.defaultRoutes&&Ol(t,e.defaultRoutes),e.descriptors&&X.describe(t,e.descriptors)}function Ol(e,t){Object.keys(t).forEach(s=>{const n=s.split("."),i=n.pop(),o=[e].concat(n).join("."),a=t[s].split("."),r=a.pop(),l=a.join(".");X.route(o,i,l,r)})}function Rl(e){return"id"in e&&"defaults"in e}class El{constructor(){this.controllers=new He(Jt,"datasets",!0),this.elements=new He(It,"elements"),this.plugins=new He(Object,"plugins"),this.scales=new He(oe,"scales"),this._typedRegistries=[this.controllers,this.scales,this.elements]}add(...t){this._each("register",t)}remove(...t){this._each("unregister",t)}addControllers(...t){this._each("register",t,this.controllers)}addElements(...t){this._each("register",t,this.elements)}addPlugins(...t){this._each("register",t,this.plugins)}addScales(...t){this._each("register",t,this.scales)}getController(t){return this._get(t,this.controllers,"controller")}getElement(t){return this._get(t,this.elements,"element")}getPlugin(t){return this._get(t,this.plugins,"plugin")}getScale(t){return this._get(t,this.scales,"scale")}removeControllers(...t){this._each("unregister",t,this.controllers)}removeElements(...t){this._each("unregister",t,this.elements)}removePlugins(...t){this._each("unregister",t,this.plugins)}removeScales(...t){this._each("unregister",t,this.scales)}_each(t,s,n){[...s].forEach(i=>{const o=n||this._getRegistryForType(i);n||o.isForType(i)||o===this.plugins&&i.id?this._exec(t,o,i):H(i,a=>{const r=n||this._getRegistryForType(a);this._exec(t,r,a)})})}_exec(t,s,n){const i=sn(t);q(n["before"+i],[],n),s[t](n),q(n["after"+i],[],n)}_getRegistryForType(t){for(let s=0;s<this._typedRegistries.length;s++){const n=this._typedRegistries[s];if(n.isForType(t))return n}return this.plugins}_get(t,s,n){const i=s.get(t);if(i===void 0)throw new Error('"'+t+'" is not a registered '+n+".");return i}}var mt=new El;class Nl{constructor(){this._init=void 0}notify(t,s,n,i){if(s==="beforeInit"&&(this._init=this._createDescriptors(t,!0),this._notify(this._init,t,"install")),this._init===void 0)return;const o=i?this._descriptors(t).filter(i):this._descriptors(t),a=this._notify(o,t,s,n);return s==="afterDestroy"&&(this._notify(o,t,"stop"),this._notify(this._init,t,"uninstall"),this._init=void 0),a}_notify(t,s,n,i){i=i||{};for(const o of t){const a=o.plugin,r=a[n],l=[s,i,o.options];if(q(r,l,a)===!1&&i.cancelable)return!1}return!0}invalidate(){z(this._cache)||(this._oldCache=this._cache,this._cache=void 0)}_descriptors(t){if(this._cache)return this._cache;const s=this._cache=this._createDescriptors(t);return this._notifyStateChanges(t),s}_createDescriptors(t,s){const n=t&&t.config,i=E(n.options&&n.options.plugins,{}),o=Bl(n);return i===!1&&!s?[]:jl(t,o,i,s)}_notifyStateChanges(t){const s=this._oldCache||[],n=this._cache,i=(o,a)=>o.filter(r=>!a.some(l=>r.plugin.id===l.plugin.id));this._notify(i(s,n),t,"stop"),this._notify(i(n,s),t,"start")}}function Bl(e){const t={},s=[],n=Object.keys(mt.plugins.items);for(let o=0;o<n.length;o++)s.push(mt.getPlugin(n[o]));const i=e.plugins||[];for(let o=0;o<i.length;o++){const a=i[o];s.indexOf(a)===-1&&(s.push(a),t[a.id]=!0)}return{plugins:s,localIds:t}}function Fl(e,t){return!t&&e===!1?null:e===!0?{}:e}function jl(e,{plugins:t,localIds:s},n,i){const o=[],a=e.getContext();for(const r of t){const l=r.id,c=Fl(n[l],i);c!==null&&o.push({plugin:r,options:Hl(e.config,{plugin:r,local:s[l]},c,a)})}return o}function Hl(e,{plugin:t,local:s},n,i){const o=e.pluginScopeKeys(t),a=e.getOptionScopes(n,o);return s&&t.defaults&&a.push(t.defaults),e.createResolver(a,i,[""],{scriptable:!1,indexable:!1,allKeys:!0})}function Ns(e,t){const s=X.datasets[e]||{};return((t.datasets||{})[e]||{}).indexAxis||t.indexAxis||s.indexAxis||"x"}function zl(e,t){let s=e;return e==="_index_"?s=t:e==="_value_"&&(s=t==="x"?"y":"x"),s}function Wl(e,t){return e===t?"_index_":"_value_"}function si(e){if(e==="x"||e==="y"||e==="r")return e}function Vl(e){if(e==="top"||e==="bottom")return"x";if(e==="left"||e==="right")return"y"}function Bs(e,...t){if(si(e))return e;for(const s of t){const n=s.axis||Vl(s.position)||e.length>1&&si(e[0].toLowerCase());if(n)return n}throw new Error(`Cannot determine type of '${e}' axis. Please provide 'axis' or 'position' option.`)}function ni(e,t,s){if(s[t+"AxisID"]===e)return{axis:t}}function ql(e,t){if(t.data&&t.data.datasets){const s=t.data.datasets.filter(n=>n.xAxisID===e||n.yAxisID===e);if(s.length)return ni(e,"x",s[0])||ni(e,"y",s[0])}return{}}function Gl(e,t){const s=Vt[e.type]||{scales:{}},n=t.scales||{},i=Ns(e.type,t),o=Object.create(null);return Object.keys(n).forEach(a=>{const r=n[a];if(!B(r))return console.error(`Invalid scale configuration for scale: ${a}`);if(r._proxy)return console.warn(`Ignoring resolver passed as options for scale: ${a}`);const l=Bs(a,r,ql(a,e),X.scales[r.type]),c=Wl(l,i),d=s.scales||{};o[a]=ve(Object.create(null),[{axis:l},r,d[l],d[c]])}),e.data.datasets.forEach(a=>{const r=a.type||e.type,l=a.indexAxis||Ns(r,t),d=(Vt[r]||{}).scales||{};Object.keys(d).forEach(h=>{const f=zl(h,l),u=a[f+"AxisID"]||f;o[u]=o[u]||Object.create(null),ve(o[u],[{axis:f},n[u],d[h]])})}),Object.keys(o).forEach(a=>{const r=o[a];ve(r,[X.scales[r.type],X.scale])}),o}function po(e){const t=e.options||(e.options={});t.plugins=E(t.plugins,{}),t.scales=Gl(e,t)}function bo(e){return e=e||{},e.datasets=e.datasets||[],e.labels=e.labels||[],e}function Ul(e){return e=e||{},e.data=bo(e.data),po(e),e}const ii=new Map,go=new Set;function ze(e,t){let s=ii.get(e);return s||(s=t(),ii.set(e,s),go.add(s)),s}const he=(e,t,s)=>{const n=$e(t,s);n!==void 0&&e.add(n)};class Yl{constructor(t){this._config=Ul(t),this._scopeCache=new Map,this._resolverCache=new Map}get platform(){return this._config.platform}get type(){return this._config.type}set type(t){this._config.type=t}get data(){return this._config.data}set data(t){this._config.data=bo(t)}get options(){return this._config.options}set options(t){this._config.options=t}get plugins(){return this._config.plugins}update(){const t=this._config;this.clearCache(),po(t)}clearCache(){this._scopeCache.clear(),this._resolverCache.clear()}datasetScopeKeys(t){return ze(t,()=>[[`datasets.${t}`,""]])}datasetAnimationScopeKeys(t,s){return ze(`${t}.transition.${s}`,()=>[[`datasets.${t}.transitions.${s}`,`transitions.${s}`],[`datasets.${t}`,""]])}datasetElementScopeKeys(t,s){return ze(`${t}-${s}`,()=>[[`datasets.${t}.elements.${s}`,`datasets.${t}`,`elements.${s}`,""]])}pluginScopeKeys(t){const s=t.id,n=this.type;return ze(`${n}-plugin-${s}`,()=>[[`plugins.${s}`,...t.additionalOptionScopes||[]]])}_cachedScopes(t,s){const n=this._scopeCache;let i=n.get(t);return(!i||s)&&(i=new Map,n.set(t,i)),i}getOptionScopes(t,s,n){const{options:i,type:o}=this,a=this._cachedScopes(t,n),r=a.get(s);if(r)return r;const l=new Set;s.forEach(d=>{t&&(l.add(t),d.forEach(h=>he(l,t,h))),d.forEach(h=>he(l,i,h)),d.forEach(h=>he(l,Vt[o]||{},h)),d.forEach(h=>he(l,X,h)),d.forEach(h=>he(l,Rs,h))});const c=Array.from(l);return c.length===0&&c.push(Object.create(null)),go.has(s)&&a.set(s,c),c}chartOptionScopes(){const{options:t,type:s}=this;return[t,Vt[s]||{},X.datasets[s]||{},{type:s},X,Rs]}resolveNamedOptions(t,s,n,i=[""]){const o={$shared:!0},{resolver:a,subPrefixes:r}=oi(this._resolverCache,t,i);let l=a;if(Xl(a,s)){o.$shared=!1,n=Dt(n)?n():n;const c=this.createResolver(t,n,r);l=se(a,n,c)}for(const c of s)o[c]=l[c];return o}createResolver(t,s,n=[""],i){const{resolver:o}=oi(this._resolverCache,t,n);return B(s)?se(o,s,void 0,i):o}}function oi(e,t,s){let n=e.get(t);n||(n=new Map,e.set(t,n));const i=s.join();let o=n.get(i);return o||(o={resolver:ln(t,s),subPrefixes:s.filter(r=>!r.toLowerCase().includes("hover"))},n.set(i,o)),o}const Kl=e=>B(e)&&Object.getOwnPropertyNames(e).some(t=>Dt(e[t]));function Xl(e,t){const{isScriptable:s,isIndexable:n}=Ki(e);for(const i of t){const o=s(i),a=n(i),r=(a||o)&&e[i];if(o&&(Dt(r)||Kl(r))||a&&K(r))return!0}return!1}var Zl="4.5.1";const Jl=["top","bottom","left","right","chartArea"];function ai(e,t){return e==="top"||e==="bottom"||Jl.indexOf(e)===-1&&t==="x"}function ri(e,t){return function(s,n){return s[e]===n[e]?s[t]-n[t]:s[e]-n[e]}}function li(e){const t=e.chart,s=t.options.animation;t.notifyPlugins("afterRender"),q(s&&s.onComplete,[e],t)}function Ql(e){const t=e.chart,s=t.options.animation;q(s&&s.onProgress,[e],t)}function xo(e){return hn()&&typeof e=="string"?e=document.getElementById(e):e&&e.length&&(e=e[0]),e&&e.canvas&&(e=e.canvas),e}const Je={},ci=e=>{const t=xo(e);return Object.values(Je).filter(s=>s.canvas===t).pop()};function tc(e,t,s){const n=Object.keys(e);for(const i of n){const o=+i;if(o>=t){const a=e[i];delete e[i],(s>0||o>t)&&(e[o+s]=a)}}}function ec(e,t,s,n){return!s||e.type==="mouseout"?null:n?t:e}class ft{static register(...t){mt.add(...t),di()}static unregister(...t){mt.remove(...t),di()}constructor(t,s){const n=this.config=new Yl(s),i=xo(t),o=ci(i);if(o)throw new Error("Canvas is already in use. Chart with ID '"+o.id+"' must be destroyed before the canvas with ID '"+o.canvas.id+"' can be reused.");const a=n.createResolver(n.chartOptionScopes(),this.getContext());this.platform=new(n.platform||vl(i)),this.platform.updateConfig(n);const r=this.platform.acquireContext(i,a.aspectRatio),l=r&&r.canvas,c=l&&l.height,d=l&&l.width;if(this.id=aa(),this.ctx=r,this.canvas=l,this.width=d,this.height=c,this._options=a,this._aspectRatio=this.aspectRatio,this._layers=[],this._metasets=[],this._stacks=void 0,this.boxes=[],this.currentDevicePixelRatio=void 0,this.chartArea=void 0,this._active=[],this._lastEvent=void 0,this._listeners={},this._responsiveListeners=void 0,this._sortedMetasets=[],this.scales={},this._plugins=new Nl,this.$proxies={},this._hiddenIndices={},this.attached=!1,this._animationsDisabled=void 0,this.$context=void 0,this._doResize=Aa(h=>this.update(h),a.resizeDelay||0),this._dataChanges=[],Je[this.id]=this,!r||!l){console.error("Failed to create chart: can't acquire context from the given item");return}wt.listen(this,"complete",li),wt.listen(this,"progress",Ql),this._initialize(),this.attached&&this.update()}get aspectRatio(){const{options:{aspectRatio:t,maintainAspectRatio:s},width:n,height:i,_aspectRatio:o}=this;return z(t)?s&&o?o:i?n/i:null:t}get data(){return this.config.data}set data(t){this.config.data=t}get options(){return this._options}set options(t){this.config.options=t}get registry(){return mt}_initialize(){return this.notifyPlugins("beforeInit"),this.options.responsive?this.resize():Rn(this,this.options.devicePixelRatio),this.bindEvents(),this.notifyPlugins("afterInit"),this}clear(){return Dn(this.canvas,this.ctx),this}stop(){return wt.stop(this),this}resize(t,s){wt.running(this)?this._resizeBeforeDraw={width:t,height:s}:this._resize(t,s)}_resize(t,s){const n=this.options,i=this.canvas,o=n.maintainAspectRatio&&this.aspectRatio,a=this.platform.getMaximumSize(i,t,s,o),r=n.devicePixelRatio||this.platform.getDevicePixelRatio(),l=this.width?"resize":"attach";this.width=a.width,this.height=a.height,this._aspectRatio=this.aspectRatio,Rn(this,r,!0)&&(this.notifyPlugins("resize",{size:a}),q(n.onResize,[this,a],this),this.attached&&this._doResize(l)&&this.render())}ensureScalesHaveIDs(){const s=this.options.scales||{};H(s,(n,i)=>{n.id=i})}buildOrUpdateScales(){const t=this.options,s=t.scales,n=this.scales,i=Object.keys(n).reduce((a,r)=>(a[r]=!1,a),{});let o=[];s&&(o=o.concat(Object.keys(s).map(a=>{const r=s[a],l=Bs(a,r),c=l==="r",d=l==="x";return{options:r,dposition:c?"chartArea":d?"bottom":"left",dtype:c?"radialLinear":d?"category":"linear"}}))),H(o,a=>{const r=a.options,l=r.id,c=Bs(l,r),d=E(r.type,a.dtype);(r.position===void 0||ai(r.position,c)!==ai(a.dposition))&&(r.position=a.dposition),i[l]=!0;let h=null;if(l in n&&n[l].type===d)h=n[l];else{const f=mt.getScale(d);h=new f({id:l,type:d,ctx:this.ctx,chart:this}),n[h.id]=h}h.init(r,t)}),H(i,(a,r)=>{a||delete n[r]}),H(n,a=>{Ct.configure(this,a,a.options),Ct.addBox(this,a)})}_updateMetasets(){const t=this._metasets,s=this.data.datasets.length,n=t.length;if(t.sort((i,o)=>i.index-o.index),n>s){for(let i=s;i<n;++i)this._destroyDatasetMeta(i);t.splice(s,n-s)}this._sortedMetasets=t.slice(0).sort(ri("order","index"))}_removeUnreferencedMetasets(){const{_metasets:t,data:{datasets:s}}=this;t.length>s.length&&delete this._stacks,t.forEach((n,i)=>{s.filter(o=>o===n._dataset).length===0&&this._destroyDatasetMeta(i)})}buildOrUpdateControllers(){const t=[],s=this.data.datasets;let n,i;for(this._removeUnreferencedMetasets(),n=0,i=s.length;n<i;n++){const o=s[n];let a=this.getDatasetMeta(n);const r=o.type||this.config.type;if(a.type&&a.type!==r&&(this._destroyDatasetMeta(n),a=this.getDatasetMeta(n)),a.type=r,a.indexAxis=o.indexAxis||Ns(r,this.options),a.order=o.order||0,a.index=n,a.label=""+o.label,a.visible=this.isDatasetVisible(n),a.controller)a.controller.updateIndex(n),a.controller.linkScales();else{const l=mt.getController(r),{datasetElementType:c,dataElementType:d}=X.datasets[r];Object.assign(l,{dataElementType:mt.getElement(d),datasetElementType:c&&mt.getElement(c)}),a.controller=new l(this,n),t.push(a.controller)}}return this._updateMetasets(),t}_resetElements(){H(this.data.datasets,(t,s)=>{this.getDatasetMeta(s).controller.reset()},this)}reset(){this._resetElements(),this.notifyPlugins("reset")}update(t){const s=this.config;s.update();const n=this._options=s.createResolver(s.chartOptionScopes(),this.getContext()),i=this._animationsDisabled=!n.animation;if(this._updateScales(),this._checkEventBindings(),this._updateHiddenIndices(),this._plugins.invalidate(),this.notifyPlugins("beforeUpdate",{mode:t,cancelable:!0})===!1)return;const o=this.buildOrUpdateControllers();this.notifyPlugins("beforeElementsUpdate");let a=0;for(let c=0,d=this.data.datasets.length;c<d;c++){const{controller:h}=this.getDatasetMeta(c),f=!i&&o.indexOf(h)===-1;h.buildOrUpdateElements(f),a=Math.max(+h.getMaxOverflow(),a)}a=this._minPadding=n.layout.autoPadding?a:0,this._updateLayout(a),i||H(o,c=>{c.reset()}),this._updateDatasets(t),this.notifyPlugins("afterUpdate",{mode:t}),this._layers.sort(ri("z","_idx"));const{_active:r,_lastEvent:l}=this;l?this._eventHandler(l,!0):r.length&&this._updateHoverStyles(r,r,!0),this.render()}_updateScales(){H(this.scales,t=>{Ct.removeBox(this,t)}),this.ensureScalesHaveIDs(),this.buildOrUpdateScales()}_checkEventBindings(){const t=this.options,s=new Set(Object.keys(this._listeners)),n=new Set(t.events);(!kn(s,n)||!!this._responsiveListeners!==t.responsive)&&(this.unbindEvents(),this.bindEvents())}_updateHiddenIndices(){const{_hiddenIndices:t}=this,s=this._getUniformDataChanges()||[];for(const{method:n,start:i,count:o}of s){const a=n==="_removeElements"?-o:o;tc(t,i,a)}}_getUniformDataChanges(){const t=this._dataChanges;if(!t||!t.length)return;this._dataChanges=[];const s=this.data.datasets.length,n=o=>new Set(t.filter(a=>a[0]===o).map((a,r)=>r+","+a.splice(1).join(","))),i=n(0);for(let o=1;o<s;o++)if(!kn(i,n(o)))return;return Array.from(i).map(o=>o.split(",")).map(o=>({method:o[1],start:+o[2],count:+o[3]}))}_updateLayout(t){if(this.notifyPlugins("beforeLayout",{cancelable:!0})===!1)return;Ct.update(this,this.width,this.height,t);const s=this.chartArea,n=s.width<=0||s.height<=0;this._layers=[],H(this.boxes,i=>{n&&i.position==="chartArea"||(i.configure&&i.configure(),this._layers.push(...i._layers()))},this),this._layers.forEach((i,o)=>{i._idx=o}),this.notifyPlugins("afterLayout")}_updateDatasets(t){if(this.notifyPlugins("beforeDatasetsUpdate",{mode:t,cancelable:!0})!==!1){for(let s=0,n=this.data.datasets.length;s<n;++s)this.getDatasetMeta(s).controller.configure();for(let s=0,n=this.data.datasets.length;s<n;++s)this._updateDataset(s,Dt(t)?t({datasetIndex:s}):t);this.notifyPlugins("afterDatasetsUpdate",{mode:t})}}_updateDataset(t,s){const n=this.getDatasetMeta(t),i={meta:n,index:t,mode:s,cancelable:!0};this.notifyPlugins("beforeDatasetUpdate",i)!==!1&&(n.controller._update(s),i.cancelable=!1,this.notifyPlugins("afterDatasetUpdate",i))}render(){this.notifyPlugins("beforeRender",{cancelable:!0})!==!1&&(wt.has(this)?this.attached&&!wt.running(this)&&wt.start(this):(this.draw(),li({chart:this})))}draw(){let t;if(this._resizeBeforeDraw){const{width:n,height:i}=this._resizeBeforeDraw;this._resizeBeforeDraw=null,this._resize(n,i)}if(this.clear(),this.width<=0||this.height<=0||this.notifyPlugins("beforeDraw",{cancelable:!0})===!1)return;const s=this._layers;for(t=0;t<s.length&&s[t].z<=0;++t)s[t].draw(this.chartArea);for(this._drawDatasets();t<s.length;++t)s[t].draw(this.chartArea);this.notifyPlugins("afterDraw")}_getSortedDatasetMetas(t){const s=this._sortedMetasets,n=[];let i,o;for(i=0,o=s.length;i<o;++i){const a=s[i];(!t||a.visible)&&n.push(a)}return n}getSortedVisibleDatasetMetas(){return this._getSortedDatasetMetas(!0)}_drawDatasets(){if(this.notifyPlugins("beforeDatasetsDraw",{cancelable:!0})===!1)return;const t=this.getSortedVisibleDatasetMetas();for(let s=t.length-1;s>=0;--s)this._drawDataset(t[s]);this.notifyPlugins("afterDatasetsDraw")}_drawDataset(t){const s=this.ctx,n={meta:t,index:t.index,cancelable:!0},i=oo(this,t);this.notifyPlugins("beforeDatasetDraw",n)!==!1&&(i&&hs(s,i),t.controller.draw(),i&&us(s),n.cancelable=!1,this.notifyPlugins("afterDatasetDraw",n))}isPointInArea(t){return St(t,this.chartArea,this._minPadding)}getElementsAtEventForMode(t,s,n,i){const o=Jr.modes[s];return typeof o=="function"?o(this,t,n,i):[]}getDatasetMeta(t){const s=this.data.datasets[t],n=this._metasets;let i=n.filter(o=>o&&o._dataset===s).pop();return i||(i={type:null,data:[],dataset:null,controller:null,hidden:null,xAxisID:null,yAxisID:null,order:s&&s.order||0,index:t,_dataset:s,_parsed:[],_sorted:!1},n.push(i)),i}getContext(){return this.$context||(this.$context=Ot(null,{chart:this,type:"chart"}))}getVisibleDatasetCount(){return this.getSortedVisibleDatasetMetas().length}isDatasetVisible(t){const s=this.data.datasets[t];if(!s)return!1;const n=this.getDatasetMeta(t);return typeof n.hidden=="boolean"?!n.hidden:!s.hidden}setDatasetVisibility(t,s){const n=this.getDatasetMeta(t);n.hidden=!s}toggleDataVisibility(t){this._hiddenIndices[t]=!this._hiddenIndices[t]}getDataVisibility(t){return!this._hiddenIndices[t]}_updateVisibility(t,s,n){const i=n?"show":"hide",o=this.getDatasetMeta(t),a=o.controller._resolveAnimations(void 0,i);is(s)?(o.data[s].hidden=!n,this.update()):(this.setDatasetVisibility(t,n),a.update(o,{visible:n}),this.update(r=>r.datasetIndex===t?i:void 0))}hide(t,s){this._updateVisibility(t,s,!1)}show(t,s){this._updateVisibility(t,s,!0)}_destroyDatasetMeta(t){const s=this._metasets[t];s&&s.controller&&s.controller._destroy(),delete this._metasets[t]}_stop(){let t,s;for(this.stop(),wt.remove(this),t=0,s=this.data.datasets.length;t<s;++t)this._destroyDatasetMeta(t)}destroy(){this.notifyPlugins("beforeDestroy");const{canvas:t,ctx:s}=this;this._stop(),this.config.clearCache(),t&&(this.unbindEvents(),Dn(t,s),this.platform.releaseContext(s),this.canvas=null,this.ctx=null),delete Je[this.id],this.notifyPlugins("afterDestroy")}toBase64Image(...t){return this.canvas.toDataURL(...t)}bindEvents(){this.bindUserEvents(),this.options.responsive?this.bindResponsiveEvents():this.attached=!0}bindUserEvents(){const t=this._listeners,s=this.platform,n=(o,a)=>{s.addEventListener(this,o,a),t[o]=a},i=(o,a,r)=>{o.offsetX=a,o.offsetY=r,this._eventHandler(o)};H(this.options.events,o=>n(o,i))}bindResponsiveEvents(){this._responsiveListeners||(this._responsiveListeners={});const t=this._responsiveListeners,s=this.platform,n=(l,c)=>{s.addEventListener(this,l,c),t[l]=c},i=(l,c)=>{t[l]&&(s.removeEventListener(this,l,c),delete t[l])},o=(l,c)=>{this.canvas&&this.resize(l,c)};let a;const r=()=>{i("attach",r),this.attached=!0,this.resize(),n("resize",o),n("detach",a)};a=()=>{this.attached=!1,i("resize",o),this._stop(),this._resize(0,0),n("attach",r)},s.isAttached(this.canvas)?r():a()}unbindEvents(){H(this._listeners,(t,s)=>{this.platform.removeEventListener(this,s,t)}),this._listeners={},H(this._responsiveListeners,(t,s)=>{this.platform.removeEventListener(this,s,t)}),this._responsiveListeners=void 0}updateHoverStyle(t,s,n){const i=n?"set":"remove";let o,a,r,l;for(s==="dataset"&&(o=this.getDatasetMeta(t[0].datasetIndex),o.controller["_"+i+"DatasetHoverStyle"]()),r=0,l=t.length;r<l;++r){a=t[r];const c=a&&this.getDatasetMeta(a.datasetIndex).controller;c&&c[i+"HoverStyle"](a.element,a.datasetIndex,a.index)}}getActiveElements(){return this._active||[]}setActiveElements(t){const s=this._active||[],n=t.map(({datasetIndex:o,index:a})=>{const r=this.getDatasetMeta(o);if(!r)throw new Error("No dataset found at index "+o);return{datasetIndex:o,element:r.data[a],index:a}});!ss(n,s)&&(this._active=n,this._lastEvent=null,this._updateHoverStyles(n,s))}notifyPlugins(t,s,n){return this._plugins.notify(this,t,s,n)}isPluginEnabled(t){return this._plugins._cache.filter(s=>s.plugin.id===t).length===1}_updateHoverStyles(t,s,n){const i=this.options.hover,o=(l,c)=>l.filter(d=>!c.some(h=>d.datasetIndex===h.datasetIndex&&d.index===h.index)),a=o(s,t),r=n?t:o(t,s);a.length&&this.updateHoverStyle(a,i.mode,!1),r.length&&i.mode&&this.updateHoverStyle(r,i.mode,!0)}_eventHandler(t,s){const n={event:t,replay:s,cancelable:!0,inChartArea:this.isPointInArea(t)},i=a=>(a.options.events||this.options.events).includes(t.native.type);if(this.notifyPlugins("beforeEvent",n,i)===!1)return;const o=this._handleEvent(t,s,n.inChartArea);return n.cancelable=!1,this.notifyPlugins("afterEvent",n,i),(o||n.changed)&&this.render(),this}_handleEvent(t,s,n){const{_active:i=[],options:o}=this,a=s,r=this._getActiveElements(t,i,n,a),l=ua(t),c=ec(t,this._lastEvent,n,l);n&&(this._lastEvent=null,q(o.onHover,[t,r,this],this),l&&q(o.onClick,[t,r,this],this));const d=!ss(r,i);return(d||s)&&(this._active=r,this._updateHoverStyles(r,i,s)),this._lastEvent=c,d}_getActiveElements(t,s,n,i){if(t.type==="mouseout")return[];if(!n)return s;const o=this.options.hover;return this.getElementsAtEventForMode(t,o.mode,o,i)}}I(ft,"defaults",X),I(ft,"instances",Je),I(ft,"overrides",Vt),I(ft,"registry",mt),I(ft,"version",Zl),I(ft,"getChart",ci);function di(){return H(ft.instances,e=>e._plugins.invalidate())}function mo(e,t,s=t){e.lineCap=E(s.borderCapStyle,t.borderCapStyle),e.setLineDash(E(s.borderDash,t.borderDash)),e.lineDashOffset=E(s.borderDashOffset,t.borderDashOffset),e.lineJoin=E(s.borderJoinStyle,t.borderJoinStyle),e.lineWidth=E(s.borderWidth,t.borderWidth),e.strokeStyle=E(s.borderColor,t.borderColor)}function sc(e,t,s){e.lineTo(s.x,s.y)}function nc(e){return e.stepped?Ha:e.tension||e.cubicInterpolationMode==="monotone"?za:sc}function vo(e,t,s={}){const n=e.length,{start:i=0,end:o=n-1}=s,{start:a,end:r}=t,l=Math.max(i,a),c=Math.min(o,r),d=i<a&&o<a||i>r&&o>r;return{count:n,start:l,loop:t.loop,ilen:c<l&&!d?n+c-l:c-l}}function ic(e,t,s,n){const{points:i,options:o}=t,{count:a,start:r,loop:l,ilen:c}=vo(i,s,n),d=nc(o);let{move:h=!0,reverse:f}=n||{},u,b,p;for(u=0;u<=c;++u)b=i[(r+(f?c-u:u))%a],!b.skip&&(h?(e.moveTo(b.x,b.y),h=!1):d(e,p,b,f,o.stepped),p=b);return l&&(b=i[(r+(f?c:0))%a],d(e,p,b,f,o.stepped)),!!l}function oc(e,t,s,n){const i=t.points,{count:o,start:a,ilen:r}=vo(i,s,n),{move:l=!0,reverse:c}=n||{};let d=0,h=0,f,u,b,p,g,x;const m=k=>(a+(c?r-k:k))%o,S=()=>{p!==g&&(e.lineTo(d,g),e.lineTo(d,p),e.lineTo(d,x))};for(l&&(u=i[m(0)],e.moveTo(u.x,u.y)),f=0;f<=r;++f){if(u=i[m(f)],u.skip)continue;const k=u.x,w=u.y,$=k|0;$===b?(w<p?p=w:w>g&&(g=w),d=(h*d+k)/++h):(S(),e.lineTo(k,w),b=$,h=0,p=g=w),x=w}S()}function Fs(e){const t=e.options,s=t.borderDash&&t.borderDash.length;return!e._decimated&&!e._loop&&!t.tension&&t.cubicInterpolationMode!=="monotone"&&!t.stepped&&!s?oc:ic}function ac(e){return e.stepped?_r:e.tension||e.cubicInterpolationMode==="monotone"?kr:jt}function rc(e,t,s,n){let i=t._path;i||(i=t._path=new Path2D,t.path(i,s,n)&&i.closePath()),mo(e,t.options),e.stroke(i)}function lc(e,t,s,n){const{segments:i,options:o}=t,a=Fs(t);for(const r of i)mo(e,o,r.style),e.beginPath(),a(e,t,r,{start:s,end:s+n-1})&&e.closePath(),e.stroke()}const cc=typeof Path2D=="function";function dc(e,t,s,n){cc&&!t.options.segment?rc(e,t,s,n):lc(e,t,s,n)}class Pt extends It{constructor(t){super(),this.animated=!0,this.options=void 0,this._chart=void 0,this._loop=void 0,this._fullLoop=void 0,this._path=void 0,this._points=void 0,this._segments=void 0,this._decimated=!1,this._pointsUpdated=!1,this._datasetIndex=void 0,t&&Object.assign(this,t)}updateControlPoints(t,s){const n=this.options;if((n.tension||n.cubicInterpolationMode==="monotone")&&!n.stepped&&!this._pointsUpdated){const i=n.spanGaps?this._loop:this._fullLoop;pr(this._points,n,t,i,s),this._pointsUpdated=!0}}set points(t){this._points=t,delete this._segments,delete this._path,this._pointsUpdated=!1}get points(){return this._points}get segments(){return this._segments||(this._segments=Cr(this,this.options.segment))}first(){const t=this.segments,s=this.points;return t.length&&s[t[0].start]}last(){const t=this.segments,s=this.points,n=t.length;return n&&s[t[n-1].end]}interpolate(t,s){const n=this.options,i=t[s],o=this.points,a=io(this,{property:s,start:i,end:i});if(!a.length)return;const r=[],l=ac(n);let c,d;for(c=0,d=a.length;c<d;++c){const{start:h,end:f}=a[c],u=o[h],b=o[f];if(u===b){r.push(u);continue}const p=Math.abs((i-u[s])/(b[s]-u[s])),g=l(u,b,p,n.stepped);g[s]=t[s],r.push(g)}return r.length===1?r[0]:r}pathSegment(t,s,n){return Fs(this)(t,this,s,n)}path(t,s,n){const i=this.segments,o=Fs(this);let a=this._loop;s=s||0,n=n||this.points.length-s;for(const r of i)a&=o(t,this,r,{start:s,end:s+n-1});return!!a}draw(t,s,n,i){const o=this.options||{};(this.points||[]).length&&o.borderWidth&&(t.save(),dc(t,this,n,i),t.restore()),this.animated&&(this._pointsUpdated=!1,this._path=void 0)}}I(Pt,"id","line"),I(Pt,"defaults",{borderCapStyle:"butt",borderDash:[],borderDashOffset:0,borderJoinStyle:"miter",borderWidth:3,capBezierPoints:!0,cubicInterpolationMode:"default",fill:!1,spanGaps:!1,stepped:!1,tension:0}),I(Pt,"defaultRoutes",{backgroundColor:"backgroundColor",borderColor:"borderColor"}),I(Pt,"descriptors",{_scriptable:!0,_indexable:t=>t!=="borderDash"&&t!=="fill"});function hi(e,t,s,n){const i=e.options,{[s]:o}=e.getProps([s],n);return Math.abs(t-o)<i.radius+i.hitRadius}class Qe extends It{constructor(s){super();I(this,"parsed");I(this,"skip");I(this,"stop");this.options=void 0,this.parsed=void 0,this.skip=void 0,this.stop=void 0,s&&Object.assign(this,s)}inRange(s,n,i){const o=this.options,{x:a,y:r}=this.getProps(["x","y"],i);return Math.pow(s-a,2)+Math.pow(n-r,2)<Math.pow(o.hitRadius+o.radius,2)}inXRange(s,n){return hi(this,s,"x",n)}inYRange(s,n){return hi(this,s,"y",n)}getCenterPoint(s){const{x:n,y:i}=this.getProps(["x","y"],s);return{x:n,y:i}}size(s){s=s||this.options||{};let n=s.radius||0;n=Math.max(n,n&&s.hoverRadius||0);const i=n&&s.borderWidth||0;return(n+i)*2}draw(s,n){const i=this.options;this.skip||i.radius<.1||!St(this,n,this.size(i)/2)||(s.strokeStyle=i.borderColor,s.lineWidth=i.borderWidth,s.fillStyle=i.backgroundColor,Es(s,i,this.x,this.y))}getRange(){const s=this.options||{};return s.radius+s.hitRadius}}I(Qe,"id","point"),I(Qe,"defaults",{borderWidth:1,hitRadius:1,hoverBorderWidth:1,hoverRadius:4,pointStyle:"circle",radius:3,rotation:0}),I(Qe,"defaultRoutes",{backgroundColor:"backgroundColor",borderColor:"borderColor"});function hc(e,t,s){const n=e.segments,i=e.points,o=t.points,a=[];for(const r of n){let{start:l,end:c}=r;c=bs(l,c,i);const d=js(s,i[l],i[c],r.loop);if(!t.segments){a.push({source:r,target:d,start:i[l],end:i[c]});continue}const h=io(t,d);for(const f of h){const u=js(s,o[f.start],o[f.end],f.loop),b=no(r,i,u);for(const p of b)a.push({source:p,target:f,start:{[s]:ui(d,u,"start",Math.max)},end:{[s]:ui(d,u,"end",Math.min)}})}}return a}function js(e,t,s,n){if(n)return;let i=t[e],o=s[e];return e==="angle"&&(i=at(i),o=at(o)),{property:e,start:i,end:o}}function uc(e,t){const{x:s=null,y:n=null}=e||{},i=t.points,o=[];return t.segments.forEach(({start:a,end:r})=>{r=bs(a,r,i);const l=i[a],c=i[r];n!==null?(o.push({x:l.x,y:n}),o.push({x:c.x,y:n})):s!==null&&(o.push({x:s,y:l.y}),o.push({x:s,y:c.y}))}),o}function bs(e,t,s){for(;t>e;t--){const n=s[t];if(!isNaN(n.x)&&!isNaN(n.y))break}return t}function ui(e,t,s,n){return e&&t?n(e[s],t[s]):e?e[s]:t?t[s]:0}function yo(e,t){let s=[],n=!1;return K(e)?(n=!0,s=e):s=uc(e,t),s.length?new Pt({points:s,options:{tension:0},_loop:n,_fullLoop:n}):null}function fi(e){return e&&e.fill!==!1}function fc(e,t,s){let i=e[t].fill;const o=[t];let a;if(!s)return i;for(;i!==!1&&o.indexOf(i)===-1;){if(!J(i))return i;if(a=e[i],!a)return!1;if(a.visible)return i;o.push(i),i=a.fill}return!1}function pc(e,t,s){const n=mc(e);if(B(n))return isNaN(n.value)?!1:n;let i=parseFloat(n);return J(i)&&Math.floor(i)===i?bc(n[0],t,i,s):["origin","start","end","stack","shape"].indexOf(n)>=0&&n}function bc(e,t,s,n){return(e==="-"||e==="+")&&(s=t+s),s===t||s<0||s>=n?!1:s}function gc(e,t){let s=null;return e==="start"?s=t.bottom:e==="end"?s=t.top:B(e)?s=t.getPixelForValue(e.value):t.getBasePixel&&(s=t.getBasePixel()),s}function xc(e,t,s){let n;return e==="start"?n=s:e==="end"?n=t.options.reverse?t.min:t.max:B(e)?n=e.value:n=t.getBaseValue(),n}function mc(e){const t=e.options,s=t.fill;let n=E(s&&s.target,s);return n===void 0&&(n=!!t.backgroundColor),n===!1||n===null?!1:n===!0?"origin":n}function vc(e){const{scale:t,index:s,line:n}=e,i=[],o=n.segments,a=n.points,r=yc(t,s);r.push(yo({x:null,y:t.bottom},n));for(let l=0;l<o.length;l++){const c=o[l];for(let d=c.start;d<=c.end;d++)wc(i,a[d],r)}return new Pt({points:i,options:{}})}function yc(e,t){const s=[],n=e.getMatchingVisibleMetas("line");for(let i=0;i<n.length;i++){const o=n[i];if(o.index===t)break;o.hidden||s.unshift(o.dataset)}return s}function wc(e,t,s){const n=[];for(let i=0;i<s.length;i++){const o=s[i],{first:a,last:r,point:l}=_c(o,t,"x");if(!(!l||a&&r)){if(a)n.unshift(l);else if(e.push(l),!r)break}}e.push(...n)}function _c(e,t,s){const n=e.interpolate(t,s);if(!n)return{};const i=n[s],o=e.segments,a=e.points;let r=!1,l=!1;for(let c=0;c<o.length;c++){const d=o[c],h=a[d.start][s],f=a[d.end][s];if(Kt(i,h,f)){r=i===h,l=i===f;break}}return{first:r,last:l,point:n}}class wo{constructor(t){this.x=t.x,this.y=t.y,this.radius=t.radius}pathSegment(t,s,n){const{x:i,y:o,radius:a}=this;return s=s||{start:0,end:lt},t.arc(i,o,a,s.end,s.start,!0),!n.bounds}interpolate(t){const{x:s,y:n,radius:i}=this,o=t.angle;return{x:s+Math.cos(o)*i,y:n+Math.sin(o)*i,angle:o}}}function kc(e){const{chart:t,fill:s,line:n}=e;if(J(s))return Sc(t,s);if(s==="stack")return vc(e);if(s==="shape")return!0;const i=$c(e);return i instanceof wo?i:yo(i,n)}function Sc(e,t){const s=e.getDatasetMeta(t);return s&&e.isDatasetVisible(t)?s.dataset:null}function $c(e){return(e.scale||{}).getPointPositionForValue?Lc(e):Ac(e)}function Ac(e){const{scale:t={},fill:s}=e,n=gc(s,t);if(J(n)){const i=t.isHorizontal();return{x:i?n:null,y:i?null:n}}return null}function Lc(e){const{scale:t,fill:s}=e,n=t.options,i=t.getLabels().length,o=n.reverse?t.max:t.min,a=xc(s,t,o),r=[];if(n.grid.circular){const l=t.getPointPositionForValue(0,o);return new wo({x:l.x,y:l.y,radius:t.getDistanceFromCenterForValue(a)})}for(let l=0;l<i;++l)r.push(t.getPointPositionForValue(l,a));return r}function Cs(e,t,s){const n=kc(t),{chart:i,index:o,line:a,scale:r,axis:l}=t,c=a.options,d=c.fill,h=c.backgroundColor,{above:f=h,below:u=h}=d||{},b=i.getDatasetMeta(o),p=oo(i,b);n&&a.points.length&&(hs(e,s),Mc(e,{line:a,target:n,above:f,below:u,area:s,scale:r,axis:l,clip:p}),us(e))}function Mc(e,t){const{line:s,target:n,above:i,below:o,area:a,scale:r,clip:l}=t,c=s._loop?"angle":t.axis;e.save();let d=o;o!==i&&(c==="x"?(pi(e,n,a.top),Ps(e,{line:s,target:n,color:i,scale:r,property:c,clip:l}),e.restore(),e.save(),pi(e,n,a.bottom)):c==="y"&&(bi(e,n,a.left),Ps(e,{line:s,target:n,color:o,scale:r,property:c,clip:l}),e.restore(),e.save(),bi(e,n,a.right),d=i)),Ps(e,{line:s,target:n,color:d,scale:r,property:c,clip:l}),e.restore()}function pi(e,t,s){const{segments:n,points:i}=t;let o=!0,a=!1;e.beginPath();for(const r of n){const{start:l,end:c}=r,d=i[l],h=i[bs(l,c,i)];o?(e.moveTo(d.x,d.y),o=!1):(e.lineTo(d.x,s),e.lineTo(d.x,d.y)),a=!!t.pathSegment(e,r,{move:a}),a?e.closePath():e.lineTo(h.x,s)}e.lineTo(t.first().x,s),e.closePath(),e.clip()}function bi(e,t,s){const{segments:n,points:i}=t;let o=!0,a=!1;e.beginPath();for(const r of n){const{start:l,end:c}=r,d=i[l],h=i[bs(l,c,i)];o?(e.moveTo(d.x,d.y),o=!1):(e.lineTo(s,d.y),e.lineTo(d.x,d.y)),a=!!t.pathSegment(e,r,{move:a}),a?e.closePath():e.lineTo(s,h.y)}e.lineTo(s,t.first().y),e.closePath(),e.clip()}function Ps(e,t){const{line:s,target:n,property:i,color:o,scale:a,clip:r}=t,l=hc(s,n,i);for(const{source:c,target:d,start:h,end:f}of l){const{style:{backgroundColor:u=o}={}}=c,b=n!==!0;e.save(),e.fillStyle=u,Cc(e,a,r,b&&js(i,h,f)),e.beginPath();const p=!!s.pathSegment(e,c);let g;if(b){p?e.closePath():gi(e,n,f,i);const x=!!n.pathSegment(e,d,{move:p,reverse:!0});g=p&&x,g||gi(e,n,h,i)}e.closePath(),e.fill(g?"evenodd":"nonzero"),e.restore()}}function Cc(e,t,s,n){const i=t.chart.chartArea,{property:o,start:a,end:r}=n||{};if(o==="x"||o==="y"){let l,c,d,h;o==="x"?(l=a,c=i.top,d=r,h=i.bottom):(l=i.left,c=a,d=i.right,h=r),e.beginPath(),s&&(l=Math.max(l,s.left),d=Math.min(d,s.right),c=Math.max(c,s.top),h=Math.min(h,s.bottom)),e.rect(l,c,d-l,h-c),e.clip()}}function gi(e,t,s,n){const i=t.interpolate(s,n);i&&e.lineTo(i.x,i.y)}var Pc={id:"filler",afterDatasetsUpdate(e,t,s){const n=(e.data.datasets||[]).length,i=[];let o,a,r,l;for(a=0;a<n;++a)o=e.getDatasetMeta(a),r=o.dataset,l=null,r&&r.options&&r instanceof Pt&&(l={visible:e.isDatasetVisible(a),index:a,fill:pc(r,a,n),chart:e,axis:o.controller.options.indexAxis,scale:o.vScale,line:r}),o.$filler=l,i.push(l);for(a=0;a<n;++a)l=i[a],!(!l||l.fill===!1)&&(l.fill=fc(i,a,s.propagate))},beforeDraw(e,t,s){const n=s.drawTime==="beforeDraw",i=e.getSortedVisibleDatasetMetas(),o=e.chartArea;for(let a=i.length-1;a>=0;--a){const r=i[a].$filler;r&&(r.line.updateControlPoints(o,r.axis),n&&r.fill&&Cs(e.ctx,r,o))}},beforeDatasetsDraw(e,t,s){if(s.drawTime!=="beforeDatasetsDraw")return;const n=e.getSortedVisibleDatasetMetas();for(let i=n.length-1;i>=0;--i){const o=n[i].$filler;fi(o)&&Cs(e.ctx,o,e.chartArea)}},beforeDatasetDraw(e,t,s){const n=t.meta.$filler;!fi(n)||s.drawTime!=="beforeDatasetDraw"||Cs(e.ctx,n,e.chartArea)},defaults:{propagate:!0,drawTime:"beforeDatasetDraw"}};const xi=(e,t)=>{let{boxHeight:s=t,boxWidth:n=t}=e;return e.usePointStyle&&(s=Math.min(s,t),n=e.pointStyleWidth||Math.min(n,t)),{boxWidth:n,boxHeight:s,itemHeight:Math.max(t,s)}},Tc=(e,t)=>e!==null&&t!==null&&e.datasetIndex===t.datasetIndex&&e.index===t.index;class mi extends It{constructor(t){super(),this._added=!1,this.legendHitBoxes=[],this._hoveredItem=null,this.doughnutMode=!1,this.chart=t.chart,this.options=t.options,this.ctx=t.ctx,this.legendItems=void 0,this.columnSizes=void 0,this.lineWidths=void 0,this.maxHeight=void 0,this.maxWidth=void 0,this.top=void 0,this.bottom=void 0,this.left=void 0,this.right=void 0,this.height=void 0,this.width=void 0,this._margins=void 0,this.position=void 0,this.weight=void 0,this.fullSize=void 0}update(t,s,n){this.maxWidth=t,this.maxHeight=s,this._margins=n,this.setDimensions(),this.buildLabels(),this.fit()}setDimensions(){this.isHorizontal()?(this.width=this.maxWidth,this.left=this._margins.left,this.right=this.width):(this.height=this.maxHeight,this.top=this._margins.top,this.bottom=this.height)}buildLabels(){const t=this.options.labels||{};let s=q(t.generateLabels,[this.chart],this)||[];t.filter&&(s=s.filter(n=>t.filter(n,this.chart.data))),t.sort&&(s=s.sort((n,i)=>t.sort(n,i,this.chart.data))),this.options.reverse&&s.reverse(),this.legendItems=s}fit(){const{options:t,ctx:s}=this;if(!t.display){this.width=this.height=0;return}const n=t.labels,i=Q(n.font),o=i.size,a=this._computeTitleHeight(),{boxWidth:r,itemHeight:l}=xi(n,o);let c,d;s.font=i.string,this.isHorizontal()?(c=this.maxWidth,d=this._fitRows(a,o,r,l)+10):(d=this.maxHeight,c=this._fitCols(a,i,r,l)+10),this.width=Math.min(c,t.maxWidth||this.maxWidth),this.height=Math.min(d,t.maxHeight||this.maxHeight)}_fitRows(t,s,n,i){const{ctx:o,maxWidth:a,options:{labels:{padding:r}}}=this,l=this.legendHitBoxes=[],c=this.lineWidths=[0],d=i+r;let h=t;o.textAlign="left",o.textBaseline="middle";let f=-1,u=-d;return this.legendItems.forEach((b,p)=>{const g=n+s/2+o.measureText(b.text).width;(p===0||c[c.length-1]+g+2*r>a)&&(h+=d,c[c.length-(p>0?0:1)]=0,u+=d,f++),l[p]={left:0,top:u,row:f,width:g,height:i},c[c.length-1]+=g+r}),h}_fitCols(t,s,n,i){const{ctx:o,maxHeight:a,options:{labels:{padding:r}}}=this,l=this.legendHitBoxes=[],c=this.columnSizes=[],d=a-t;let h=r,f=0,u=0,b=0,p=0;return this.legendItems.forEach((g,x)=>{const{itemWidth:m,itemHeight:S}=Dc(n,s,o,g,i);x>0&&u+S+2*r>d&&(h+=f+r,c.push({width:f,height:u}),b+=f+r,p++,f=u=0),l[x]={left:b,top:u,col:p,width:m,height:S},f=Math.max(f,m),u+=S+r}),h+=f,c.push({width:f,height:u}),h}adjustHitBoxes(){if(!this.options.display)return;const t=this._computeTitleHeight(),{legendHitBoxes:s,options:{align:n,labels:{padding:i},rtl:o}}=this,a=Zt(o,this.left,this.width);if(this.isHorizontal()){let r=0,l=ot(n,this.left+i,this.right-this.lineWidths[r]);for(const c of s)r!==c.row&&(r=c.row,l=ot(n,this.left+i,this.right-this.lineWidths[r])),c.top+=this.top+t+i,c.left=a.leftForLtr(a.x(l),c.width),l+=c.width+i}else{let r=0,l=ot(n,this.top+t+i,this.bottom-this.columnSizes[r].height);for(const c of s)c.col!==r&&(r=c.col,l=ot(n,this.top+t+i,this.bottom-this.columnSizes[r].height)),c.top=l,c.left+=this.left+i,c.left=a.leftForLtr(a.x(c.left),c.width),l+=c.height+i}}isHorizontal(){return this.options.position==="top"||this.options.position==="bottom"}draw(){if(this.options.display){const t=this.ctx;hs(t,this),this._draw(),us(t)}}_draw(){const{options:t,columnSizes:s,lineWidths:n,ctx:i}=this,{align:o,labels:a}=t,r=X.color,l=Zt(t.rtl,this.left,this.width),c=Q(a.font),{padding:d}=a,h=c.size,f=h/2;let u;this.drawTitle(),i.textAlign=l.textAlign("left"),i.textBaseline="middle",i.lineWidth=.5,i.font=c.string;const{boxWidth:b,boxHeight:p,itemHeight:g}=xi(a,h),x=function($,y,v){if(isNaN(b)||b<=0||isNaN(p)||p<0)return;i.save();const C=E(v.lineWidth,1);if(i.fillStyle=E(v.fillStyle,r),i.lineCap=E(v.lineCap,"butt"),i.lineDashOffset=E(v.lineDashOffset,0),i.lineJoin=E(v.lineJoin,"miter"),i.lineWidth=C,i.strokeStyle=E(v.strokeStyle,r),i.setLineDash(E(v.lineDash,[])),a.usePointStyle){const P={radius:p*Math.SQRT2/2,pointStyle:v.pointStyle,rotation:v.rotation,borderWidth:C},T=l.xPlus($,b/2),A=y+f;Ui(i,P,T,A,a.pointStyleWidth&&b)}else{const P=y+Math.max((h-p)/2,0),T=l.leftForLtr($,b),A=Xt(v.borderRadius);i.beginPath(),Object.values(A).some(O=>O!==0)?rs(i,{x:T,y:P,w:b,h:p,radius:A}):i.rect(T,P,b,p),i.fill(),C!==0&&i.stroke()}i.restore()},m=function($,y,v){ee(i,v.text,$,y+g/2,c,{strikethrough:v.hidden,textAlign:l.textAlign(v.textAlign)})},S=this.isHorizontal(),k=this._computeTitleHeight();S?u={x:ot(o,this.left+d,this.right-n[0]),y:this.top+d+k,line:0}:u={x:this.left+d,y:ot(o,this.top+k+d,this.bottom-s[0].height),line:0},to(this.ctx,t.textDirection);const w=g+d;this.legendItems.forEach(($,y)=>{i.strokeStyle=$.fontColor,i.fillStyle=$.fontColor;const v=i.measureText($.text).width,C=l.textAlign($.textAlign||($.textAlign=a.textAlign)),P=b+f+v;let T=u.x,A=u.y;l.setWidth(this.width),S?y>0&&T+P+d>this.right&&(A=u.y+=w,u.line++,T=u.x=ot(o,this.left+d,this.right-n[u.line])):y>0&&A+w>this.bottom&&(T=u.x=T+s[u.line].width+d,u.line++,A=u.y=ot(o,this.top+k+d,this.bottom-s[u.line].height));const O=l.x(T);if(x(O,A,$),T=La(C,T+b+f,S?T+P:this.right,t.rtl),m(l.x(T),A,$),S)u.x+=P+d;else if(typeof $.text!="string"){const V=c.lineHeight;u.y+=_o($,V)+d}else u.y+=w}),eo(this.ctx,t.textDirection)}drawTitle(){const t=this.options,s=t.title,n=Q(s.font),i=et(s.padding);if(!s.display)return;const o=Zt(t.rtl,this.left,this.width),a=this.ctx,r=s.position,l=n.size/2,c=i.top+l;let d,h=this.left,f=this.width;if(this.isHorizontal())f=Math.max(...this.lineWidths),d=this.top+c,h=ot(t.align,h,this.right-f);else{const b=this.columnSizes.reduce((p,g)=>Math.max(p,g.height),0);d=c+ot(t.align,this.top,this.bottom-b-t.labels.padding-this._computeTitleHeight())}const u=ot(r,h,h+f);a.textAlign=o.textAlign(qi(r)),a.textBaseline="middle",a.strokeStyle=s.color,a.fillStyle=s.color,a.font=n.string,ee(a,s.text,u,d,n)}_computeTitleHeight(){const t=this.options.title,s=Q(t.font),n=et(t.padding);return t.display?s.lineHeight+n.height:0}_getLegendItemAt(t,s){let n,i,o;if(Kt(t,this.left,this.right)&&Kt(s,this.top,this.bottom)){for(o=this.legendHitBoxes,n=0;n<o.length;++n)if(i=o[n],Kt(t,i.left,i.left+i.width)&&Kt(s,i.top,i.top+i.height))return this.legendItems[n]}return null}handleEvent(t){const s=this.options;if(!Rc(t.type,s))return;const n=this._getLegendItemAt(t.x,t.y);if(t.type==="mousemove"||t.type==="mouseout"){const i=this._hoveredItem,o=Tc(i,n);i&&!o&&q(s.onLeave,[t,i,this],this),this._hoveredItem=n,n&&!o&&q(s.onHover,[t,n,this],this)}else n&&q(s.onClick,[t,n,this],this)}}function Dc(e,t,s,n,i){const o=Ic(n,e,t,s),a=Oc(i,n,t.lineHeight);return{itemWidth:o,itemHeight:a}}function Ic(e,t,s,n){let i=e.text;return i&&typeof i!="string"&&(i=i.reduce((o,a)=>o.length>a.length?o:a)),t+s.size/2+n.measureText(i).width}function Oc(e,t,s){let n=e;return typeof t.text!="string"&&(n=_o(t,s)),n}function _o(e,t){const s=e.text?e.text.length:0;return t*s}function Rc(e,t){return!!((e==="mousemove"||e==="mouseout")&&(t.onHover||t.onLeave)||t.onClick&&(e==="click"||e==="mouseup"))}var Ec={id:"legend",_element:mi,start(e,t,s){const n=e.legend=new mi({ctx:e.ctx,options:s,chart:e});Ct.configure(e,n,s),Ct.addBox(e,n)},stop(e){Ct.removeBox(e,e.legend),delete e.legend},beforeUpdate(e,t,s){const n=e.legend;Ct.configure(e,n,s),n.options=s},afterUpdate(e){const t=e.legend;t.buildLabels(),t.adjustHitBoxes()},afterEvent(e,t){t.replay||e.legend.handleEvent(t.event)},defaults:{display:!0,position:"top",align:"center",fullSize:!0,reverse:!1,weight:1e3,onClick(e,t,s){const n=t.datasetIndex,i=s.chart;i.isDatasetVisible(n)?(i.hide(n),t.hidden=!0):(i.show(n),t.hidden=!1)},onHover:null,onLeave:null,labels:{color:e=>e.chart.options.color,boxWidth:40,padding:10,generateLabels(e){const t=e.data.datasets,{labels:{usePointStyle:s,pointStyle:n,textAlign:i,color:o,useBorderRadius:a,borderRadius:r}}=e.legend.options;return e._getSortedDatasetMetas().map(l=>{const c=l.controller.getStyle(s?0:void 0),d=et(c.borderWidth);return{text:t[l.index].label,fillStyle:c.backgroundColor,fontColor:o,hidden:!l.visible,lineCap:c.borderCapStyle,lineDash:c.borderDash,lineDashOffset:c.borderDashOffset,lineJoin:c.borderJoinStyle,lineWidth:(d.width+d.height)/4,strokeStyle:c.borderColor,pointStyle:n||c.pointStyle,rotation:c.rotation,textAlign:i||c.textAlign,borderRadius:a&&(r||c.borderRadius),datasetIndex:l.index}},this)}},title:{color:e=>e.chart.options.color,display:!1,position:"center",text:""}},descriptors:{_scriptable:e=>!e.startsWith("on"),labels:{_scriptable:e=>!["generateLabels","filter","sort"].includes(e)}}};const ge={average(e){if(!e.length)return!1;let t,s,n=new Set,i=0,o=0;for(t=0,s=e.length;t<s;++t){const r=e[t].element;if(r&&r.hasValue()){const l=r.tooltipPosition();n.add(l.x),i+=l.y,++o}}return o===0||n.size===0?!1:{x:[...n].reduce((r,l)=>r+l)/n.size,y:i/o}},nearest(e,t){if(!e.length)return!1;let s=t.x,n=t.y,i=Number.POSITIVE_INFINITY,o,a,r;for(o=0,a=e.length;o<a;++o){const l=e[o].element;if(l&&l.hasValue()){const c=l.getCenterPoint(),d=Os(t,c);d<i&&(i=d,r=l)}}if(r){const l=r.tooltipPosition();s=l.x,n=l.y}return{x:s,y:n}}};function xt(e,t){return t&&(K(t)?Array.prototype.push.apply(e,t):e.push(t)),e}function _t(e){return(typeof e=="string"||e instanceof String)&&e.indexOf(`
`)>-1?e.split(`
`):e}function Nc(e,t){const{element:s,datasetIndex:n,index:i}=t,o=e.getDatasetMeta(n).controller,{label:a,value:r}=o.getLabelAndValue(i);return{chart:e,label:a,parsed:o.getParsed(i),raw:e.data.datasets[n].data[i],formattedValue:r,dataset:o.getDataset(),dataIndex:i,datasetIndex:n,element:s}}function vi(e,t){const s=e.chart.ctx,{body:n,footer:i,title:o}=e,{boxWidth:a,boxHeight:r}=t,l=Q(t.bodyFont),c=Q(t.titleFont),d=Q(t.footerFont),h=o.length,f=i.length,u=n.length,b=et(t.padding);let p=b.height,g=0,x=n.reduce((k,w)=>k+w.before.length+w.lines.length+w.after.length,0);if(x+=e.beforeBody.length+e.afterBody.length,h&&(p+=h*c.lineHeight+(h-1)*t.titleSpacing+t.titleMarginBottom),x){const k=t.displayColors?Math.max(r,l.lineHeight):l.lineHeight;p+=u*k+(x-u)*l.lineHeight+(x-1)*t.bodySpacing}f&&(p+=t.footerMarginTop+f*d.lineHeight+(f-1)*t.footerSpacing);let m=0;const S=function(k){g=Math.max(g,s.measureText(k).width+m)};return s.save(),s.font=c.string,H(e.title,S),s.font=l.string,H(e.beforeBody.concat(e.afterBody),S),m=t.displayColors?a+2+t.boxPadding:0,H(n,k=>{H(k.before,S),H(k.lines,S),H(k.after,S)}),m=0,s.font=d.string,H(e.footer,S),s.restore(),g+=b.width,{width:g,height:p}}function Bc(e,t){const{y:s,height:n}=t;return s<n/2?"top":s>e.height-n/2?"bottom":"center"}function Fc(e,t,s,n){const{x:i,width:o}=n,a=s.caretSize+s.caretPadding;if(e==="left"&&i+o+a>t.width||e==="right"&&i-o-a<0)return!0}function jc(e,t,s,n){const{x:i,width:o}=s,{width:a,chartArea:{left:r,right:l}}=e;let c="center";return n==="center"?c=i<=(r+l)/2?"left":"right":i<=o/2?c="left":i>=a-o/2&&(c="right"),Fc(c,e,t,s)&&(c="center"),c}function yi(e,t,s){const n=s.yAlign||t.yAlign||Bc(e,s);return{xAlign:s.xAlign||t.xAlign||jc(e,t,s,n),yAlign:n}}function Hc(e,t){let{x:s,width:n}=e;return t==="right"?s-=n:t==="center"&&(s-=n/2),s}function zc(e,t,s){let{y:n,height:i}=e;return t==="top"?n+=s:t==="bottom"?n-=i+s:n-=i/2,n}function wi(e,t,s,n){const{caretSize:i,caretPadding:o,cornerRadius:a}=e,{xAlign:r,yAlign:l}=s,c=i+o,{topLeft:d,topRight:h,bottomLeft:f,bottomRight:u}=Xt(a);let b=Hc(t,r);const p=zc(t,l,c);return l==="center"?r==="left"?b+=c:r==="right"&&(b-=c):r==="left"?b-=Math.max(d,f)+i:r==="right"&&(b+=Math.max(h,u)+i),{x:dt(b,0,n.width-t.width),y:dt(p,0,n.height-t.height)}}function We(e,t,s){const n=et(s.padding);return t==="center"?e.x+e.width/2:t==="right"?e.x+e.width-n.right:e.x+n.left}function _i(e){return xt([],_t(e))}function Wc(e,t,s){return Ot(e,{tooltip:t,tooltipItems:s,type:"tooltip"})}function ki(e,t){const s=t&&t.dataset&&t.dataset.tooltip&&t.dataset.tooltip.callbacks;return s?e.override(s):e}const ko={beforeTitle:yt,title(e){if(e.length>0){const t=e[0],s=t.chart.data.labels,n=s?s.length:0;if(this&&this.options&&this.options.mode==="dataset")return t.dataset.label||"";if(t.label)return t.label;if(n>0&&t.dataIndex<n)return s[t.dataIndex]}return""},afterTitle:yt,beforeBody:yt,beforeLabel:yt,label(e){if(this&&this.options&&this.options.mode==="dataset")return e.label+": "+e.formattedValue||e.formattedValue;let t=e.dataset.label||"";t&&(t+=": ");const s=e.formattedValue;return z(s)||(t+=s),t},labelColor(e){const s=e.chart.getDatasetMeta(e.datasetIndex).controller.getStyle(e.dataIndex);return{borderColor:s.borderColor,backgroundColor:s.backgroundColor,borderWidth:s.borderWidth,borderDash:s.borderDash,borderDashOffset:s.borderDashOffset,borderRadius:0}},labelTextColor(){return this.options.bodyColor},labelPointStyle(e){const s=e.chart.getDatasetMeta(e.datasetIndex).controller.getStyle(e.dataIndex);return{pointStyle:s.pointStyle,rotation:s.rotation}},afterLabel:yt,afterBody:yt,beforeFooter:yt,footer:yt,afterFooter:yt};function nt(e,t,s,n){const i=e[t].call(s,n);return typeof i>"u"?ko[t].call(s,n):i}class Hs extends It{constructor(t){super(),this.opacity=0,this._active=[],this._eventPosition=void 0,this._size=void 0,this._cachedAnimations=void 0,this._tooltipItems=[],this.$animations=void 0,this.$context=void 0,this.chart=t.chart,this.options=t.options,this.dataPoints=void 0,this.title=void 0,this.beforeBody=void 0,this.body=void 0,this.afterBody=void 0,this.footer=void 0,this.xAlign=void 0,this.yAlign=void 0,this.x=void 0,this.y=void 0,this.height=void 0,this.width=void 0,this.caretX=void 0,this.caretY=void 0,this.labelColors=void 0,this.labelPointStyles=void 0,this.labelTextColors=void 0}initialize(t){this.options=t,this._cachedAnimations=void 0,this.$context=void 0}_resolveAnimations(){const t=this._cachedAnimations;if(t)return t;const s=this.chart,n=this.options.setContext(this.getContext()),i=n.enabled&&s.options.animation&&n.animations,o=new ao(this.chart,i);return i._cacheable&&(this._cachedAnimations=Object.freeze(o)),o}getContext(){return this.$context||(this.$context=Wc(this.chart.getContext(),this,this._tooltipItems))}getTitle(t,s){const{callbacks:n}=s,i=nt(n,"beforeTitle",this,t),o=nt(n,"title",this,t),a=nt(n,"afterTitle",this,t);let r=[];return r=xt(r,_t(i)),r=xt(r,_t(o)),r=xt(r,_t(a)),r}getBeforeBody(t,s){return _i(nt(s.callbacks,"beforeBody",this,t))}getBody(t,s){const{callbacks:n}=s,i=[];return H(t,o=>{const a={before:[],lines:[],after:[]},r=ki(n,o);xt(a.before,_t(nt(r,"beforeLabel",this,o))),xt(a.lines,nt(r,"label",this,o)),xt(a.after,_t(nt(r,"afterLabel",this,o))),i.push(a)}),i}getAfterBody(t,s){return _i(nt(s.callbacks,"afterBody",this,t))}getFooter(t,s){const{callbacks:n}=s,i=nt(n,"beforeFooter",this,t),o=nt(n,"footer",this,t),a=nt(n,"afterFooter",this,t);let r=[];return r=xt(r,_t(i)),r=xt(r,_t(o)),r=xt(r,_t(a)),r}_createItems(t){const s=this._active,n=this.chart.data,i=[],o=[],a=[];let r=[],l,c;for(l=0,c=s.length;l<c;++l)r.push(Nc(this.chart,s[l]));return t.filter&&(r=r.filter((d,h,f)=>t.filter(d,h,f,n))),t.itemSort&&(r=r.sort((d,h)=>t.itemSort(d,h,n))),H(r,d=>{const h=ki(t.callbacks,d);i.push(nt(h,"labelColor",this,d)),o.push(nt(h,"labelPointStyle",this,d)),a.push(nt(h,"labelTextColor",this,d))}),this.labelColors=i,this.labelPointStyles=o,this.labelTextColors=a,this.dataPoints=r,r}update(t,s){const n=this.options.setContext(this.getContext()),i=this._active;let o,a=[];if(!i.length)this.opacity!==0&&(o={opacity:0});else{const r=ge[n.position].call(this,i,this._eventPosition);a=this._createItems(n),this.title=this.getTitle(a,n),this.beforeBody=this.getBeforeBody(a,n),this.body=this.getBody(a,n),this.afterBody=this.getAfterBody(a,n),this.footer=this.getFooter(a,n);const l=this._size=vi(this,n),c=Object.assign({},r,l),d=yi(this.chart,n,c),h=wi(n,c,d,this.chart);this.xAlign=d.xAlign,this.yAlign=d.yAlign,o={opacity:1,x:h.x,y:h.y,width:l.width,height:l.height,caretX:r.x,caretY:r.y}}this._tooltipItems=a,this.$context=void 0,o&&this._resolveAnimations().update(this,o),t&&n.external&&n.external.call(this,{chart:this.chart,tooltip:this,replay:s})}drawCaret(t,s,n,i){const o=this.getCaretPosition(t,n,i);s.lineTo(o.x1,o.y1),s.lineTo(o.x2,o.y2),s.lineTo(o.x3,o.y3)}getCaretPosition(t,s,n){const{xAlign:i,yAlign:o}=this,{caretSize:a,cornerRadius:r}=n,{topLeft:l,topRight:c,bottomLeft:d,bottomRight:h}=Xt(r),{x:f,y:u}=t,{width:b,height:p}=s;let g,x,m,S,k,w;return o==="center"?(k=u+p/2,i==="left"?(g=f,x=g-a,S=k+a,w=k-a):(g=f+b,x=g+a,S=k-a,w=k+a),m=g):(i==="left"?x=f+Math.max(l,d)+a:i==="right"?x=f+b-Math.max(c,h)-a:x=this.caretX,o==="top"?(S=u,k=S-a,g=x-a,m=x+a):(S=u+p,k=S+a,g=x+a,m=x-a),w=S),{x1:g,x2:x,x3:m,y1:S,y2:k,y3:w}}drawTitle(t,s,n){const i=this.title,o=i.length;let a,r,l;if(o){const c=Zt(n.rtl,this.x,this.width);for(t.x=We(this,n.titleAlign,n),s.textAlign=c.textAlign(n.titleAlign),s.textBaseline="middle",a=Q(n.titleFont),r=n.titleSpacing,s.fillStyle=n.titleColor,s.font=a.string,l=0;l<o;++l)s.fillText(i[l],c.x(t.x),t.y+a.lineHeight/2),t.y+=a.lineHeight+r,l+1===o&&(t.y+=n.titleMarginBottom-r)}}_drawColorBox(t,s,n,i,o){const a=this.labelColors[n],r=this.labelPointStyles[n],{boxHeight:l,boxWidth:c}=o,d=Q(o.bodyFont),h=We(this,"left",o),f=i.x(h),u=l<d.lineHeight?(d.lineHeight-l)/2:0,b=s.y+u;if(o.usePointStyle){const p={radius:Math.min(c,l)/2,pointStyle:r.pointStyle,rotation:r.rotation,borderWidth:1},g=i.leftForLtr(f,c)+c/2,x=b+l/2;t.strokeStyle=o.multiKeyBackground,t.fillStyle=o.multiKeyBackground,Es(t,p,g,x),t.strokeStyle=a.borderColor,t.fillStyle=a.backgroundColor,Es(t,p,g,x)}else{t.lineWidth=B(a.borderWidth)?Math.max(...Object.values(a.borderWidth)):a.borderWidth||1,t.strokeStyle=a.borderColor,t.setLineDash(a.borderDash||[]),t.lineDashOffset=a.borderDashOffset||0;const p=i.leftForLtr(f,c),g=i.leftForLtr(i.xPlus(f,1),c-2),x=Xt(a.borderRadius);Object.values(x).some(m=>m!==0)?(t.beginPath(),t.fillStyle=o.multiKeyBackground,rs(t,{x:p,y:b,w:c,h:l,radius:x}),t.fill(),t.stroke(),t.fillStyle=a.backgroundColor,t.beginPath(),rs(t,{x:g,y:b+1,w:c-2,h:l-2,radius:x}),t.fill()):(t.fillStyle=o.multiKeyBackground,t.fillRect(p,b,c,l),t.strokeRect(p,b,c,l),t.fillStyle=a.backgroundColor,t.fillRect(g,b+1,c-2,l-2))}t.fillStyle=this.labelTextColors[n]}drawBody(t,s,n){const{body:i}=this,{bodySpacing:o,bodyAlign:a,displayColors:r,boxHeight:l,boxWidth:c,boxPadding:d}=n,h=Q(n.bodyFont);let f=h.lineHeight,u=0;const b=Zt(n.rtl,this.x,this.width),p=function(v){s.fillText(v,b.x(t.x+u),t.y+f/2),t.y+=f+o},g=b.textAlign(a);let x,m,S,k,w,$,y;for(s.textAlign=a,s.textBaseline="middle",s.font=h.string,t.x=We(this,g,n),s.fillStyle=n.bodyColor,H(this.beforeBody,p),u=r&&g!=="right"?a==="center"?c/2+d:c+2+d:0,k=0,$=i.length;k<$;++k){for(x=i[k],m=this.labelTextColors[k],s.fillStyle=m,H(x.before,p),S=x.lines,r&&S.length&&(this._drawColorBox(s,t,k,b,n),f=Math.max(h.lineHeight,l)),w=0,y=S.length;w<y;++w)p(S[w]),f=h.lineHeight;H(x.after,p)}u=0,f=h.lineHeight,H(this.afterBody,p),t.y-=o}drawFooter(t,s,n){const i=this.footer,o=i.length;let a,r;if(o){const l=Zt(n.rtl,this.x,this.width);for(t.x=We(this,n.footerAlign,n),t.y+=n.footerMarginTop,s.textAlign=l.textAlign(n.footerAlign),s.textBaseline="middle",a=Q(n.footerFont),s.fillStyle=n.footerColor,s.font=a.string,r=0;r<o;++r)s.fillText(i[r],l.x(t.x),t.y+a.lineHeight/2),t.y+=a.lineHeight+n.footerSpacing}}drawBackground(t,s,n,i){const{xAlign:o,yAlign:a}=this,{x:r,y:l}=t,{width:c,height:d}=n,{topLeft:h,topRight:f,bottomLeft:u,bottomRight:b}=Xt(i.cornerRadius);s.fillStyle=i.backgroundColor,s.strokeStyle=i.borderColor,s.lineWidth=i.borderWidth,s.beginPath(),s.moveTo(r+h,l),a==="top"&&this.drawCaret(t,s,n,i),s.lineTo(r+c-f,l),s.quadraticCurveTo(r+c,l,r+c,l+f),a==="center"&&o==="right"&&this.drawCaret(t,s,n,i),s.lineTo(r+c,l+d-b),s.quadraticCurveTo(r+c,l+d,r+c-b,l+d),a==="bottom"&&this.drawCaret(t,s,n,i),s.lineTo(r+u,l+d),s.quadraticCurveTo(r,l+d,r,l+d-u),a==="center"&&o==="left"&&this.drawCaret(t,s,n,i),s.lineTo(r,l+h),s.quadraticCurveTo(r,l,r+h,l),s.closePath(),s.fill(),i.borderWidth>0&&s.stroke()}_updateAnimationTarget(t){const s=this.chart,n=this.$animations,i=n&&n.x,o=n&&n.y;if(i||o){const a=ge[t.position].call(this,this._active,this._eventPosition);if(!a)return;const r=this._size=vi(this,t),l=Object.assign({},a,this._size),c=yi(s,t,l),d=wi(t,l,c,s);(i._to!==d.x||o._to!==d.y)&&(this.xAlign=c.xAlign,this.yAlign=c.yAlign,this.width=r.width,this.height=r.height,this.caretX=a.x,this.caretY=a.y,this._resolveAnimations().update(this,d))}}_willRender(){return!!this.opacity}draw(t){const s=this.options.setContext(this.getContext());let n=this.opacity;if(!n)return;this._updateAnimationTarget(s);const i={width:this.width,height:this.height},o={x:this.x,y:this.y};n=Math.abs(n)<.001?0:n;const a=et(s.padding),r=this.title.length||this.beforeBody.length||this.body.length||this.afterBody.length||this.footer.length;s.enabled&&r&&(t.save(),t.globalAlpha=n,this.drawBackground(o,t,i,s),to(t,s.textDirection),o.y+=a.top,this.drawTitle(o,t,s),this.drawBody(o,t,s),this.drawFooter(o,t,s),eo(t,s.textDirection),t.restore())}getActiveElements(){return this._active||[]}setActiveElements(t,s){const n=this._active,i=t.map(({datasetIndex:r,index:l})=>{const c=this.chart.getDatasetMeta(r);if(!c)throw new Error("Cannot find a dataset at index "+r);return{datasetIndex:r,element:c.data[l],index:l}}),o=!ss(n,i),a=this._positionChanged(i,s);(o||a)&&(this._active=i,this._eventPosition=s,this._ignoreReplayEvents=!0,this.update(!0))}handleEvent(t,s,n=!0){if(s&&this._ignoreReplayEvents)return!1;this._ignoreReplayEvents=!1;const i=this.options,o=this._active||[],a=this._getActiveElements(t,o,s,n),r=this._positionChanged(a,t),l=s||!ss(a,o)||r;return l&&(this._active=a,(i.enabled||i.external)&&(this._eventPosition={x:t.x,y:t.y},this.update(!0,s))),l}_getActiveElements(t,s,n,i){const o=this.options;if(t.type==="mouseout")return[];if(!i)return s.filter(r=>this.chart.data.datasets[r.datasetIndex]&&this.chart.getDatasetMeta(r.datasetIndex).controller.getParsed(r.index)!==void 0);const a=this.chart.getElementsAtEventForMode(t,o.mode,o,n);return o.reverse&&a.reverse(),a}_positionChanged(t,s){const{caretX:n,caretY:i,options:o}=this,a=ge[o.position].call(this,t,s);return a!==!1&&(n!==a.x||i!==a.y)}}I(Hs,"positioners",ge);var Vc={id:"tooltip",_element:Hs,positioners:ge,afterInit(e,t,s){s&&(e.tooltip=new Hs({chart:e,options:s}))},beforeUpdate(e,t,s){e.tooltip&&e.tooltip.initialize(s)},reset(e,t,s){e.tooltip&&e.tooltip.initialize(s)},afterDraw(e){const t=e.tooltip;if(t&&t._willRender()){const s={tooltip:t};if(e.notifyPlugins("beforeTooltipDraw",{...s,cancelable:!0})===!1)return;t.draw(e.ctx),e.notifyPlugins("afterTooltipDraw",s)}},afterEvent(e,t){if(e.tooltip){const s=t.replay;e.tooltip.handleEvent(t.event,s,t.inChartArea)&&(t.changed=!0)}},defaults:{enabled:!0,external:null,position:"average",backgroundColor:"rgba(0,0,0,0.8)",titleColor:"#fff",titleFont:{weight:"bold"},titleSpacing:2,titleMarginBottom:6,titleAlign:"left",bodyColor:"#fff",bodySpacing:2,bodyFont:{},bodyAlign:"left",footerColor:"#fff",footerSpacing:2,footerMarginTop:6,footerFont:{weight:"bold"},footerAlign:"left",padding:6,caretPadding:2,caretSize:5,cornerRadius:6,boxHeight:(e,t)=>t.bodyFont.size,boxWidth:(e,t)=>t.bodyFont.size,multiKeyBackground:"#fff",displayColors:!0,boxPadding:0,borderColor:"rgba(0,0,0,0)",borderWidth:0,animation:{duration:400,easing:"easeOutQuart"},animations:{numbers:{type:"number",properties:["x","y","width","height","caretX","caretY"]},opacity:{easing:"linear",duration:200}},callbacks:ko},defaultRoutes:{bodyFont:"font",footerFont:"font",titleFont:"font"},descriptors:{_scriptable:e=>e!=="filter"&&e!=="itemSort"&&e!=="external",_indexable:!1,callbacks:{_scriptable:!1,_indexable:!1},animation:{_fallback:!1},animations:{_fallback:"animation"}},additionalOptionScopes:["interaction"]};const qc=(e,t,s,n)=>(typeof t=="string"?(s=e.push(t)-1,n.unshift({index:s,label:t})):isNaN(t)&&(s=null),s);function Gc(e,t,s,n){const i=e.indexOf(t);if(i===-1)return qc(e,t,s,n);const o=e.lastIndexOf(t);return i!==o?s:i}const Uc=(e,t)=>e===null?null:dt(Math.round(e),0,t);function Si(e){const t=this.getLabels();return e>=0&&e<t.length?t[e]:e}class zs extends oe{constructor(t){super(t),this._startValue=void 0,this._valueRange=0,this._addedLabels=[]}init(t){const s=this._addedLabels;if(s.length){const n=this.getLabels();for(const{index:i,label:o}of s)n[i]===o&&n.splice(i,1);this._addedLabels=[]}super.init(t)}parse(t,s){if(z(t))return null;const n=this.getLabels();return s=isFinite(s)&&n[s]===t?s:Gc(n,t,E(s,t),this._addedLabels),Uc(s,n.length-1)}determineDataLimits(){const{minDefined:t,maxDefined:s}=this.getUserBounds();let{min:n,max:i}=this.getMinMax(!0);this.options.bounds==="ticks"&&(t||(n=0),s||(i=this.getLabels().length-1)),this.min=n,this.max=i}buildTicks(){const t=this.min,s=this.max,n=this.options.offset,i=[];let o=this.getLabels();o=t===0&&s===o.length-1?o:o.slice(t,s+1),this._valueRange=Math.max(o.length-(n?0:1),1),this._startValue=this.min-(n?.5:0);for(let a=t;a<=s;a++)i.push({value:a});return i}getLabelForValue(t){return Si.call(this,t)}configure(){super.configure(),this.isHorizontal()||(this._reversePixels=!this._reversePixels)}getPixelForValue(t){return typeof t!="number"&&(t=this.parse(t)),t===null?NaN:this.getPixelForDecimal((t-this._startValue)/this._valueRange)}getPixelForTick(t){const s=this.ticks;return t<0||t>s.length-1?null:this.getPixelForValue(s[t].value)}getValueForPixel(t){return Math.round(this._startValue+this.getDecimalForPixel(t)*this._valueRange)}getBasePixel(){return this.bottom}}I(zs,"id","category"),I(zs,"defaults",{ticks:{callback:Si}});function Yc(e,t){const s=[],{bounds:i,step:o,min:a,max:r,precision:l,count:c,maxTicks:d,maxDigits:h,includeBounds:f}=e,u=o||1,b=d-1,{min:p,max:g}=t,x=!z(a),m=!z(r),S=!z(c),k=(g-p)/(h+1);let w=$n((g-p)/b/u)*u,$,y,v,C;if(w<1e-14&&!x&&!m)return[{value:p},{value:g}];C=Math.ceil(g/w)-Math.floor(p/w),C>b&&(w=$n(C*w/b/u)*u),z(l)||($=Math.pow(10,l),w=Math.ceil(w*$)/$),i==="ticks"?(y=Math.floor(p/w)*w,v=Math.ceil(g/w)*w):(y=p,v=g),x&&m&&o&&xa((r-a)/o,w/1e3)?(C=Math.round(Math.min((r-a)/w,d)),w=(r-a)/C,y=a,v=r):S?(y=x?a:y,v=m?r:v,C=c-1,w=(v-y)/C):(C=(v-y)/w,ye(C,Math.round(C),w/1e3)?C=Math.round(C):C=Math.ceil(C));const P=Math.max(An(w),An(y));$=Math.pow(10,z(l)?P:l),y=Math.round(y*$)/$,v=Math.round(v*$)/$;let T=0;for(x&&(f&&y!==a?(s.push({value:a}),y<a&&T++,ye(Math.round((y+T*w)*$)/$,a,$i(a,k,e))&&T++):y<a&&T++);T<C;++T){const A=Math.round((y+T*w)*$)/$;if(m&&A>r)break;s.push({value:A})}return m&&f&&v!==r?s.length&&ye(s[s.length-1].value,r,$i(r,k,e))?s[s.length-1].value=r:s.push({value:r}):(!m||v===r)&&s.push({value:v}),s}function $i(e,t,{horizontal:s,minRotation:n}){const i=Lt(n),o=(s?Math.sin(i):Math.cos(i))||.001,a=.75*t*(""+e).length;return Math.min(t/o,a)}class Ws extends oe{constructor(t){super(t),this.start=void 0,this.end=void 0,this._startValue=void 0,this._endValue=void 0,this._valueRange=0}parse(t,s){return z(t)||(typeof t=="number"||t instanceof Number)&&!isFinite(+t)?null:+t}handleTickRangeOptions(){const{beginAtZero:t}=this.options,{minDefined:s,maxDefined:n}=this.getUserBounds();let{min:i,max:o}=this;const a=l=>i=s?i:l,r=l=>o=n?o:l;if(t){const l=te(i),c=te(o);l<0&&c<0?r(0):l>0&&c>0&&a(0)}if(i===o){let l=o===0?1:Math.abs(o*.05);r(o+l),t||a(i-l)}this.min=i,this.max=o}getTickLimit(){const t=this.options.ticks;let{maxTicksLimit:s,stepSize:n}=t,i;return n?(i=Math.ceil(this.max/n)-Math.floor(this.min/n)+1,i>1e3&&(console.warn(`scales.${this.id}.ticks.stepSize: ${n} would result generating up to ${i} ticks. Limiting to 1000.`),i=1e3)):(i=this.computeTickLimit(),s=s||11),s&&(i=Math.min(s,i)),i}computeTickLimit(){return Number.POSITIVE_INFINITY}buildTicks(){const t=this.options,s=t.ticks;let n=this.getTickLimit();n=Math.max(2,n);const i={maxTicks:n,bounds:t.bounds,min:t.min,max:t.max,precision:s.precision,step:s.stepSize,count:s.count,maxDigits:this._maxDigits(),horizontal:this.isHorizontal(),minRotation:s.minRotation||0,includeBounds:s.includeBounds!==!1},o=this._range||this,a=Yc(i,o);return t.bounds==="ticks"&&ma(a,this,"value"),t.reverse?(a.reverse(),this.start=this.max,this.end=this.min):(this.start=this.min,this.end=this.max),a}configure(){const t=this.ticks;let s=this.min,n=this.max;if(super.configure(),this.options.offset&&t.length){const i=(n-s)/Math.max(t.length-1,1)/2;s-=i,n+=i}this._startValue=s,this._endValue=n,this._valueRange=n-s}getLabelForValue(t){return Gi(t,this.chart.options.locale,this.options.ticks.format)}}class Vs extends Ws{determineDataLimits(){const{min:t,max:s}=this.getMinMax(!0);this.min=J(t)?t:0,this.max=J(s)?s:1,this.handleTickRangeOptions()}computeTickLimit(){const t=this.isHorizontal(),s=t?this.width:this.height,n=Lt(this.options.ticks.minRotation),i=(t?Math.sin(n):Math.cos(n))||.001,o=this._resolveTickFontOptions(0);return Math.ceil(s/Math.min(40,o.lineHeight/i))}getPixelForValue(t){return t===null?NaN:this.getPixelForDecimal((t-this._startValue)/this._valueRange)}getValueForPixel(t){return this._startValue+this.getDecimalForPixel(t)*this._valueRange}}I(Vs,"id","linear"),I(Vs,"defaults",{ticks:{callback:rn.formatters.numeric}});function qs(e){const t=e.ticks;if(t.display&&e.display){const s=et(t.backdropPadding);return E(t.font&&t.font.size,X.font.size)+s.height}return 0}function Kc(e,t,s){return s=K(s)?s:[s],{w:ja(e,t.string,s),h:s.length*t.lineHeight}}function Ai(e,t,s,n,i){return e===n||e===i?{start:t-s/2,end:t+s/2}:e<n||e>i?{start:t-s,end:t}:{start:t,end:t+s}}function Xc(e){const t={l:e.left+e._padding.left,r:e.right-e._padding.right,t:e.top+e._padding.top,b:e.bottom-e._padding.bottom},s=Object.assign({},t),n=[],i=[],o=e._pointLabels.length,a=e.options.pointLabels,r=a.centerPointLabels?Z/o:0;for(let l=0;l<o;l++){const c=a.setContext(e.getPointLabelContext(l));i[l]=c.padding;const d=e.getPointPosition(l,e.drawingArea+i[l],r),h=Q(c.font),f=Kc(e.ctx,h,e._pointLabels[l]);n[l]=f;const u=at(e.getIndexAngle(l)+r),b=Math.round(nn(u)),p=Ai(b,d.x,f.w,0,180),g=Ai(b,d.y,f.h,90,270);Zc(s,t,u,p,g)}e.setCenterPoint(t.l-s.l,s.r-t.r,t.t-s.t,s.b-t.b),e._pointLabelItems=td(e,n,i)}function Zc(e,t,s,n,i){const o=Math.abs(Math.sin(s)),a=Math.abs(Math.cos(s));let r=0,l=0;n.start<t.l?(r=(t.l-n.start)/o,e.l=Math.min(e.l,t.l-r)):n.end>t.r&&(r=(n.end-t.r)/o,e.r=Math.max(e.r,t.r+r)),i.start<t.t?(l=(t.t-i.start)/a,e.t=Math.min(e.t,t.t-l)):i.end>t.b&&(l=(i.end-t.b)/a,e.b=Math.max(e.b,t.b+l))}function Jc(e,t,s){const n=e.drawingArea,{extra:i,additionalAngle:o,padding:a,size:r}=s,l=e.getPointPosition(t,n+i+a,o),c=Math.round(nn(at(l.angle+rt))),d=nd(l.y,r.h,c),h=ed(c),f=sd(l.x,r.w,h);return{visible:!0,x:l.x,y:d,textAlign:h,left:f,top:d,right:f+r.w,bottom:d+r.h}}function Qc(e,t){if(!t)return!0;const{left:s,top:n,right:i,bottom:o}=e;return!(St({x:s,y:n},t)||St({x:s,y:o},t)||St({x:i,y:n},t)||St({x:i,y:o},t))}function td(e,t,s){const n=[],i=e._pointLabels.length,o=e.options,{centerPointLabels:a,display:r}=o.pointLabels,l={extra:qs(o)/2,additionalAngle:a?Z/i:0};let c;for(let d=0;d<i;d++){l.padding=s[d],l.size=t[d];const h=Jc(e,d,l);n.push(h),r==="auto"&&(h.visible=Qc(h,c),h.visible&&(c=h))}return n}function ed(e){return e===0||e===180?"center":e<180?"left":"right"}function sd(e,t,s){return s==="right"?e-=t:s==="center"&&(e-=t/2),e}function nd(e,t,s){return s===90||s===270?e-=t/2:(s>270||s<90)&&(e-=t),e}function id(e,t,s){const{left:n,top:i,right:o,bottom:a}=s,{backdropColor:r}=t;if(!z(r)){const l=Xt(t.borderRadius),c=et(t.backdropPadding);e.fillStyle=r;const d=n-c.left,h=i-c.top,f=o-n+c.width,u=a-i+c.height;Object.values(l).some(b=>b!==0)?(e.beginPath(),rs(e,{x:d,y:h,w:f,h:u,radius:l}),e.fill()):e.fillRect(d,h,f,u)}}function od(e,t){const{ctx:s,options:{pointLabels:n}}=e;for(let i=t-1;i>=0;i--){const o=e._pointLabelItems[i];if(!o.visible)continue;const a=n.setContext(e.getPointLabelContext(i));id(s,a,o);const r=Q(a.font),{x:l,y:c,textAlign:d}=o;ee(s,e._pointLabels[i],l,c+r.lineHeight/2,r,{color:a.color,textAlign:d,textBaseline:"middle"})}}function So(e,t,s,n){const{ctx:i}=e;if(s)i.arc(e.xCenter,e.yCenter,t,0,lt);else{let o=e.getPointPosition(0,t);i.moveTo(o.x,o.y);for(let a=1;a<n;a++)o=e.getPointPosition(a,t),i.lineTo(o.x,o.y)}}function ad(e,t,s,n,i){const o=e.ctx,a=t.circular,{color:r,lineWidth:l}=t;!a&&!n||!r||!l||s<0||(o.save(),o.strokeStyle=r,o.lineWidth=l,o.setLineDash(i.dash||[]),o.lineDashOffset=i.dashOffset,o.beginPath(),So(e,s,a,n),o.closePath(),o.stroke(),o.restore())}function rd(e,t,s){return Ot(e,{label:s,index:t,type:"pointLabel"})}class xe extends Ws{constructor(t){super(t),this.xCenter=void 0,this.yCenter=void 0,this.drawingArea=void 0,this._pointLabels=[],this._pointLabelItems=[]}setDimensions(){const t=this._padding=et(qs(this.options)/2),s=this.width=this.maxWidth-t.width,n=this.height=this.maxHeight-t.height;this.xCenter=Math.floor(this.left+s/2+t.left),this.yCenter=Math.floor(this.top+n/2+t.top),this.drawingArea=Math.floor(Math.min(s,n)/2)}determineDataLimits(){const{min:t,max:s}=this.getMinMax(!1);this.min=J(t)&&!isNaN(t)?t:0,this.max=J(s)&&!isNaN(s)?s:0,this.handleTickRangeOptions()}computeTickLimit(){return Math.ceil(this.drawingArea/qs(this.options))}generateTickLabels(t){Ws.prototype.generateTickLabels.call(this,t),this._pointLabels=this.getLabels().map((s,n)=>{const i=q(this.options.pointLabels.callback,[s,n],this);return i||i===0?i:""}).filter((s,n)=>this.chart.getDataVisibility(n))}fit(){const t=this.options;t.display&&t.pointLabels.display?Xc(this):this.setCenterPoint(0,0,0,0)}setCenterPoint(t,s,n,i){this.xCenter+=Math.floor((t-s)/2),this.yCenter+=Math.floor((n-i)/2),this.drawingArea-=Math.min(this.drawingArea/2,Math.max(t,s,n,i))}getIndexAngle(t){const s=lt/(this._pointLabels.length||1),n=this.options.startAngle||0;return at(t*s+Lt(n))}getDistanceFromCenterForValue(t){if(z(t))return NaN;const s=this.drawingArea/(this.max-this.min);return this.options.reverse?(this.max-t)*s:(t-this.min)*s}getValueForDistanceFromCenter(t){if(z(t))return NaN;const s=t/(this.drawingArea/(this.max-this.min));return this.options.reverse?this.max-s:this.min+s}getPointLabelContext(t){const s=this._pointLabels||[];if(t>=0&&t<s.length){const n=s[t];return rd(this.getContext(),t,n)}}getPointPosition(t,s,n=0){const i=this.getIndexAngle(t)-rt+n;return{x:Math.cos(i)*s+this.xCenter,y:Math.sin(i)*s+this.yCenter,angle:i}}getPointPositionForValue(t,s){return this.getPointPosition(t,this.getDistanceFromCenterForValue(s))}getBasePosition(t){return this.getPointPositionForValue(t||0,this.getBaseValue())}getPointLabelPosition(t){const{left:s,top:n,right:i,bottom:o}=this._pointLabelItems[t];return{left:s,top:n,right:i,bottom:o}}drawBackground(){const{backgroundColor:t,grid:{circular:s}}=this.options;if(t){const n=this.ctx;n.save(),n.beginPath(),So(this,this.getDistanceFromCenterForValue(this._endValue),s,this._pointLabels.length),n.closePath(),n.fillStyle=t,n.fill(),n.restore()}}drawGrid(){const t=this.ctx,s=this.options,{angleLines:n,grid:i,border:o}=s,a=this._pointLabels.length;let r,l,c;if(s.pointLabels.display&&od(this,a),i.display&&this.ticks.forEach((d,h)=>{if(h!==0||h===0&&this.min<0){l=this.getDistanceFromCenterForValue(d.value);const f=this.getContext(h),u=i.setContext(f),b=o.setContext(f);ad(this,u,l,a,b)}}),n.display){for(t.save(),r=a-1;r>=0;r--){const d=n.setContext(this.getPointLabelContext(r)),{color:h,lineWidth:f}=d;!f||!h||(t.lineWidth=f,t.strokeStyle=h,t.setLineDash(d.borderDash),t.lineDashOffset=d.borderDashOffset,l=this.getDistanceFromCenterForValue(s.reverse?this.min:this.max),c=this.getPointPosition(r,l),t.beginPath(),t.moveTo(this.xCenter,this.yCenter),t.lineTo(c.x,c.y),t.stroke())}t.restore()}}drawBorder(){}drawLabels(){const t=this.ctx,s=this.options,n=s.ticks;if(!n.display)return;const i=this.getIndexAngle(0);let o,a;t.save(),t.translate(this.xCenter,this.yCenter),t.rotate(i),t.textAlign="center",t.textBaseline="middle",this.ticks.forEach((r,l)=>{if(l===0&&this.min>=0&&!s.reverse)return;const c=n.setContext(this.getContext(l)),d=Q(c.font);if(o=this.getDistanceFromCenterForValue(this.ticks[l].value),c.showLabelBackdrop){t.font=d.string,a=t.measureText(r.label).width,t.fillStyle=c.backdropColor;const h=et(c.backdropPadding);t.fillRect(-a/2-h.left,-o-d.size/2-h.top,a+h.width,d.size+h.height)}ee(t,r.label,0,-o,d,{color:c.color,strokeColor:c.textStrokeColor,strokeWidth:c.textStrokeWidth})}),t.restore()}drawTitle(){}}I(xe,"id","radialLinear"),I(xe,"defaults",{display:!0,animate:!0,position:"chartArea",angleLines:{display:!0,lineWidth:1,borderDash:[],borderDashOffset:0},grid:{circular:!1},startAngle:0,ticks:{showLabelBackdrop:!0,callback:rn.formatters.numeric},pointLabels:{backdropColor:void 0,backdropPadding:2,display:!0,font:{size:10},callback(t){return t},padding:5,centerPointLabels:!1}}),I(xe,"defaultRoutes",{"angleLines.color":"borderColor","pointLabels.color":"color","ticks.color":"color"}),I(xe,"descriptors",{angleLines:{_fallback:"grid"}});const gs={millisecond:{common:!0,size:1,steps:1e3},second:{common:!0,size:1e3,steps:60},minute:{common:!0,size:6e4,steps:60},hour:{common:!0,size:36e5,steps:24},day:{common:!0,size:864e5,steps:30},week:{common:!1,size:6048e5,steps:4},month:{common:!0,size:2628e6,steps:12},quarter:{common:!1,size:7884e6,steps:4},year:{common:!0,size:3154e7}},it=Object.keys(gs);function Li(e,t){return e-t}function Mi(e,t){if(z(t))return null;const s=e._adapter,{parser:n,round:i,isoWeekday:o}=e._parseOpts;let a=t;return typeof n=="function"&&(a=n(a)),J(a)||(a=typeof n=="string"?s.parse(a,n):s.parse(a)),a===null?null:(i&&(a=i==="week"&&(Ae(o)||o===!0)?s.startOf(a,"isoWeek",o):s.startOf(a,i)),+a)}function Ci(e,t,s,n){const i=it.length;for(let o=it.indexOf(e);o<i-1;++o){const a=gs[it[o]],r=a.steps?a.steps:Number.MAX_SAFE_INTEGER;if(a.common&&Math.ceil((s-t)/(r*a.size))<=n)return it[o]}return it[i-1]}function ld(e,t,s,n,i){for(let o=it.length-1;o>=it.indexOf(s);o--){const a=it[o];if(gs[a].common&&e._adapter.diff(i,n,a)>=t-1)return a}return it[s?it.indexOf(s):0]}function cd(e){for(let t=it.indexOf(e)+1,s=it.length;t<s;++t)if(gs[it[t]].common)return it[t]}function Pi(e,t,s){if(!s)e[t]=!0;else if(s.length){const{lo:n,hi:i}=on(s,t),o=s[n]>=t?s[n]:s[i];e[o]=!0}}function dd(e,t,s,n){const i=e._adapter,o=+i.startOf(t[0].value,n),a=t[t.length-1].value;let r,l;for(r=o;r<=a;r=+i.add(r,1,n))l=s[r],l>=0&&(t[l].major=!0);return t}function Ti(e,t,s){const n=[],i={},o=t.length;let a,r;for(a=0;a<o;++a)r=t[a],i[r]=a,n.push({value:r,major:!1});return o===0||!s?n:dd(e,n,i,s)}class ds extends oe{constructor(t){super(t),this._cache={data:[],labels:[],all:[]},this._unit="day",this._majorUnit=void 0,this._offsets={},this._normalized=!1,this._parseOpts=void 0}init(t,s={}){const n=t.time||(t.time={}),i=this._adapter=new Ur._date(t.adapters.date);i.init(s),ve(n.displayFormats,i.formats()),this._parseOpts={parser:n.parser,round:n.round,isoWeekday:n.isoWeekday},super.init(t),this._normalized=s.normalized}parse(t,s){return t===void 0?null:Mi(this,t)}beforeLayout(){super.beforeLayout(),this._cache={data:[],labels:[],all:[]}}determineDataLimits(){const t=this.options,s=this._adapter,n=t.time.unit||"day";let{min:i,max:o,minDefined:a,maxDefined:r}=this.getUserBounds();function l(c){!a&&!isNaN(c.min)&&(i=Math.min(i,c.min)),!r&&!isNaN(c.max)&&(o=Math.max(o,c.max))}(!a||!r)&&(l(this._getLabelBounds()),(t.bounds!=="ticks"||t.ticks.source!=="labels")&&l(this.getMinMax(!1))),i=J(i)&&!isNaN(i)?i:+s.startOf(Date.now(),n),o=J(o)&&!isNaN(o)?o:+s.endOf(Date.now(),n)+1,this.min=Math.min(i,o-1),this.max=Math.max(i+1,o)}_getLabelBounds(){const t=this.getLabelTimestamps();let s=Number.POSITIVE_INFINITY,n=Number.NEGATIVE_INFINITY;return t.length&&(s=t[0],n=t[t.length-1]),{min:s,max:n}}buildTicks(){const t=this.options,s=t.time,n=t.ticks,i=n.source==="labels"?this.getLabelTimestamps():this._generate();t.bounds==="ticks"&&i.length&&(this.min=this._userMin||i[0],this.max=this._userMax||i[i.length-1]);const o=this.min,a=this.max,r=ka(i,o,a);return this._unit=s.unit||(n.autoSkip?Ci(s.minUnit,this.min,this.max,this._getLabelCapacity(o)):ld(this,r.length,s.minUnit,this.min,this.max)),this._majorUnit=!n.major.enabled||this._unit==="year"?void 0:cd(this._unit),this.initOffsets(i),t.reverse&&r.reverse(),Ti(this,r,this._majorUnit)}afterAutoSkip(){this.options.offsetAfterAutoskip&&this.initOffsets(this.ticks.map(t=>+t.value))}initOffsets(t=[]){let s=0,n=0,i,o;this.options.offset&&t.length&&(i=this.getDecimalForValue(t[0]),t.length===1?s=1-i:s=(this.getDecimalForValue(t[1])-i)/2,o=this.getDecimalForValue(t[t.length-1]),t.length===1?n=o:n=(o-this.getDecimalForValue(t[t.length-2]))/2);const a=t.length<3?.5:.25;s=dt(s,0,a),n=dt(n,0,a),this._offsets={start:s,end:n,factor:1/(s+1+n)}}_generate(){const t=this._adapter,s=this.min,n=this.max,i=this.options,o=i.time,a=o.unit||Ci(o.minUnit,s,n,this._getLabelCapacity(s)),r=E(i.ticks.stepSize,1),l=a==="week"?o.isoWeekday:!1,c=Ae(l)||l===!0,d={};let h=s,f,u;if(c&&(h=+t.startOf(h,"isoWeek",l)),h=+t.startOf(h,c?"day":a),t.diff(n,s,a)>1e5*r)throw new Error(s+" and "+n+" are too far apart with stepSize of "+r+" "+a);const b=i.ticks.source==="data"&&this.getDataTimestamps();for(f=h,u=0;f<n;f=+t.add(f,r,a),u++)Pi(d,f,b);return(f===n||i.bounds==="ticks"||u===1)&&Pi(d,f,b),Object.keys(d).sort(Li).map(p=>+p)}getLabelForValue(t){const s=this._adapter,n=this.options.time;return n.tooltipFormat?s.format(t,n.tooltipFormat):s.format(t,n.displayFormats.datetime)}format(t,s){const i=this.options.time.displayFormats,o=this._unit,a=s||i[o];return this._adapter.format(t,a)}_tickFormatFunction(t,s,n,i){const o=this.options,a=o.ticks.callback;if(a)return q(a,[t,s,n],this);const r=o.time.displayFormats,l=this._unit,c=this._majorUnit,d=l&&r[l],h=c&&r[c],f=n[s],u=c&&h&&f&&f.major;return this._adapter.format(t,i||(u?h:d))}generateTickLabels(t){let s,n,i;for(s=0,n=t.length;s<n;++s)i=t[s],i.label=this._tickFormatFunction(i.value,s,t)}getDecimalForValue(t){return t===null?NaN:(t-this.min)/(this.max-this.min)}getPixelForValue(t){const s=this._offsets,n=this.getDecimalForValue(t);return this.getPixelForDecimal((s.start+n)*s.factor)}getValueForPixel(t){const s=this._offsets,n=this.getDecimalForPixel(t)/s.factor-s.end;return this.min+n*(this.max-this.min)}_getLabelSize(t){const s=this.options.ticks,n=this.ctx.measureText(t).width,i=Lt(this.isHorizontal()?s.maxRotation:s.minRotation),o=Math.cos(i),a=Math.sin(i),r=this._resolveTickFontOptions(0).size;return{w:n*o+r*a,h:n*a+r*o}}_getLabelCapacity(t){const s=this.options.time,n=s.displayFormats,i=n[s.unit]||n.millisecond,o=this._tickFormatFunction(t,0,Ti(this,[t],this._majorUnit),i),a=this._getLabelSize(o),r=Math.floor(this.isHorizontal()?this.width/a.w:this.height/a.h)-1;return r>0?r:1}getDataTimestamps(){let t=this._cache.data||[],s,n;if(t.length)return t;const i=this.getMatchingVisibleMetas();if(this._normalized&&i.length)return this._cache.data=i[0].controller.getAllParsedValues(this);for(s=0,n=i.length;s<n;++s)t=t.concat(i[s].controller.getAllParsedValues(this));return this._cache.data=this.normalize(t)}getLabelTimestamps(){const t=this._cache.labels||[];let s,n;if(t.length)return t;const i=this.getLabels();for(s=0,n=i.length;s<n;++s)t.push(Mi(this,i[s]));return this._cache.labels=this._normalized?t:this.normalize(t)}normalize(t){return $a(t.sort(Li))}}I(ds,"id","time"),I(ds,"defaults",{bounds:"data",adapters:{},time:{parser:!1,unit:!1,round:!1,isoWeekday:!1,minUnit:"millisecond",displayFormats:{}},ticks:{source:"auto",callback:!1,major:{enabled:!1}}});function Ve(e,t,s){let n=0,i=e.length-1,o,a,r,l;s?(t>=e[n].pos&&t<=e[i].pos&&({lo:n,hi:i}=Ht(e,"pos",t)),{pos:o,time:r}=e[n],{pos:a,time:l}=e[i]):(t>=e[n].time&&t<=e[i].time&&({lo:n,hi:i}=Ht(e,"time",t)),{time:o,pos:r}=e[n],{time:a,pos:l}=e[i]);const c=a-o;return c?r+(l-r)*(t-o)/c:r}class Di extends ds{constructor(t){super(t),this._table=[],this._minPos=void 0,this._tableRange=void 0}initOffsets(){const t=this._getTimestampsForTable(),s=this._table=this.buildLookupTable(t);this._minPos=Ve(s,this.min),this._tableRange=Ve(s,this.max)-this._minPos,super.initOffsets(t)}buildLookupTable(t){const{min:s,max:n}=this,i=[],o=[];let a,r,l,c,d;for(a=0,r=t.length;a<r;++a)c=t[a],c>=s&&c<=n&&i.push(c);if(i.length<2)return[{time:s,pos:0},{time:n,pos:1}];for(a=0,r=i.length;a<r;++a)d=i[a+1],l=i[a-1],c=i[a],Math.round((d+l)/2)!==c&&o.push({time:c,pos:a/(r-1)});return o}_generate(){const t=this.min,s=this.max;let n=super.getDataTimestamps();return(!n.includes(t)||!n.length)&&n.splice(0,0,t),(!n.includes(s)||n.length===1)&&n.push(s),n.sort((i,o)=>i-o)}_getTimestampsForTable(){let t=this._cache.all||[];if(t.length)return t;const s=this.getDataTimestamps(),n=this.getLabelTimestamps();return s.length&&n.length?t=this.normalize(s.concat(n)):t=s.length?s:n,t=this._cache.all=t,t}getDecimalForValue(t){return(Ve(this._table,t)-this._minPos)/this._tableRange}getValueForPixel(t){const s=this._offsets,n=this.getDecimalForPixel(t)/s.factor-s.end;return Ve(this._table,n*this._tableRange+this._minPos,!0)}}I(Di,"id","timeseries"),I(Di,"defaults",ds.defaults);function _(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const hd={7:"七",8:"八",9:"九"};function Gs(e){const t=Number(e);return`${hd[t]||e}年級`}function Us(e,t){const s=`${e?.gradeLevelLabel||""} ${e?.gradeSheet||""}`;if(/[七7]/.test(s))return 7;if(/[八8]/.test(s))return 8;if(/[九9]/.test(s))return 9;const i=String(e?.className||t||"").trim().match(/^([789])/);return i?Number(i[1]):null}function j(e,t="success"){const s=document.getElementById("toast-root");if(!s)return;const n=document.createElement("div"),i=t==="error";n.className=`pointer-events-auto flex items-center gap-2 px-4 py-3 rounded-lg shadow-xl text-sm font-medium transition-all duration-300 transform translate-y-2 opacity-0 ${i?"bg-rose-600 text-white":"bg-slate-900 text-white border-l-4 border-emerald-500"}`,n.innerHTML=`
    <span>${i?"⚠️":"✓"}</span>
    <span>${_(e)}</span>
  `,s.appendChild(n),requestAnimationFrame(()=>{n.classList.remove("translate-y-2","opacity-0")}),setTimeout(()=>{n.classList.add("opacity-0","translate-y-2"),setTimeout(()=>n.remove(),300)},3600)}function Me(e,t){const s=document.getElementById("modal-root");if(!s)return;s.innerHTML=`
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity" id="active-modal-backdrop">
      <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-200" role="dialog" aria-modal="true">
        ${e}
      </div>
    </div>
  `;const n=document.getElementById("active-modal-backdrop");n?.addEventListener("click",i=>{i.target===n&&ht()}),typeof t=="function"&&t(s)}function ht(){const e=document.getElementById("modal-root");e&&(e.innerHTML="")}function me(e){const t=String(e||"丁").trim(),s={優:"bg-emerald-50 text-emerald-700 border-emerald-300",甲:"bg-blue-50 text-blue-700 border-blue-300",乙:"bg-sky-50 text-sky-700 border-sky-300",丙:"bg-amber-50 text-amber-700 border-amber-300",丁:"bg-rose-50 text-rose-700 border-rose-300 font-bold"},n={優:"優等 (90分以上)",甲:"甲等 (80-89分)",乙:"乙等 (70-79分)",丙:"丙等 (60-69分，及格基準)",丁:"丁等 (未滿60分，待加強扶助)"};return`<span class="inline-flex items-center justify-center px-2.5 py-1 rounded-md text-xs font-semibold border ${s[t]||s.丁}" title="${n[t]||""}">${_(t)}等</span>`}function ud(e,t){if(!t)return'<span class="text-xs text-slate-400">-</span>';const{ding:s=0,qian:n=0,jun:i=0,hou:o=0,di:a=0}=t,r=Number(e)||0;let l="未達底標",c="bg-rose-100 text-rose-800";return r>=s?(l="🌟 超越頂標",c="bg-emerald-100 text-emerald-800 font-bold"):r>=n?(l="✨ 頂標 ~ 前標之間",c="bg-blue-100 text-blue-800 font-bold"):r>=i?(l="👍 前標 ~ 均標之間",c="bg-sky-100 text-sky-800"):r>=o?(l="均標 ~ 後標之間",c="bg-amber-100 text-amber-800"):r>=a&&(l="後標 ~ 底標之間",c="bg-orange-100 text-orange-800"),`
    <div class="flex flex-col gap-1 w-full max-w-xs">
      <div class="flex items-center justify-between text-[11px] text-slate-500 font-mono">
        <span>底: ${a}</span>
        <span>均: ${i}</span>
        <span>頂: ${s}</span>
      </div>
      <div class="h-2 w-full bg-slate-200 rounded-full overflow-hidden flex">
        <div class="h-full bg-rose-400" style="width: 20%;" title="底標: ${a}"></div>
        <div class="h-full bg-amber-400" style="width: 25%;" title="後標: ${o}"></div>
        <div class="h-full bg-sky-400" style="width: 25%;" title="均標: ${i}"></div>
        <div class="h-full bg-blue-400" style="width: 18%;" title="前標: ${n}"></div>
        <div class="h-full bg-emerald-500" style="width: 12%;" title="頂標: ${s}"></div>
      </div>
      <div class="mt-0.5">
        <span class="inline-block text-[11px] px-2 py-0.5 rounded ${c}">${l}</span>
      </div>
    </div>
  `}ft.register(Xe,Ke,xe,zs,Vs,Qe,Pt,Pc,Vc,Ec);let qe=null,Ge=null;async function fd(e,t){e.innerHTML=`
    <div class="flex items-center justify-center py-20 text-slate-500">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mr-3"></div>
      <span>正在從雲端試算表載入成績紀錄...</span>
    </div>
  `;const s=await tt("getStudentScores",{studentId:t.studentId});if(!s.success){e.innerHTML=`
      <div class="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 text-center max-w-lg mx-auto mt-12">
        <div class="w-16 h-16 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto text-2xl mb-4">⚠️</div>
        <h3 class="text-xl font-bold text-slate-800 mb-2">無法載入成績資料</h3>
        <p class="text-slate-600 mb-6 text-sm">${_(s.message||"查無此學號之學籍或成績紀錄")}</p>
        <button id="btn-portal-back" class="px-5 py-2.5 bg-slate-800 text-white rounded-xl text-sm font-medium hover:bg-slate-700">返回登入頁</button>
      </div>
    `,document.getElementById("btn-portal-back")?.addEventListener("click",()=>{window.location.reload()});return}const{student:n,exams:i}=s;if(!i||i.length===0){e.innerHTML=`
      <div class="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 text-center max-w-lg mx-auto mt-12">
        <div class="w-16 h-16 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto text-2xl mb-4">📋</div>
        <h3 class="text-xl font-bold text-slate-800 mb-2">尚未發布定期評量成績</h3>
        <p class="text-slate-600 text-sm">【${_(n.className)}】目前試算表尚無開放查詢之成績，請靜候學校教務處公告。</p>
      </div>
    `;return}let o=i.length-1;function a(){const l=i[o],c=Object.keys(l.subjects||{}),d=l.classStats||{},h=d.fiveBenchmarks||{},f=d.subjectBenchmarks||{},u=l.benchmarks||{},b=u.cohortLabel||l.schoolCohortLabel||(/(?:^|[^\d])9班|(?:\d09)$/.test(n.className)?"含體育班":"不含體育班"),p=m=>m==null||isNaN(m)?"-":Number(m).toFixed(2),g=/[九9]/.test(l.gradeSheet||"")||/^([九9])\s*年|^9\d{2}$/.test(String(l.className||"").trim())||c.includes("地科"),x=["學中","特教","特教班","秀才"].includes(l.identity||n.identity);e.innerHTML=`
      <div class="student-print-sheet">
      <!-- A4 列印頁首 (列印時才顯現) -->
      <div class="student-print-header hidden print:block mb-6 border-b-2 border-slate-800 pb-4">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-2xl font-serif font-bold text-slate-900">市立大溪國民中學 學生定期學習評量成績通知單</h1>
            <p class="text-sm text-slate-600 mt-1">
              評量次別：${_(l.academicYear)} ${_(l.semester)} ${_(l.examName)} ｜ 
              班級：${_(l.className||n.className)} ｜ 座號：${_(n.seatNo)} 號 ｜ 姓名：${_(n.name)}（學號：${_(n.studentId)}）
            </p>
          </div>
          <div class="border-2 border-emerald-800 px-3 py-1 rounded text-emerald-800 font-bold text-sm">
            定期評量紀錄
          </div>
        </div>
      </div>

      <!-- 畫面控制列 (列印時自動隱藏) -->
      <div class="portal-toolbar print:hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <div class="flex items-center gap-2">
            <h2 class="text-2xl font-bold text-slate-900">${_(n.name)} 同學</h2>
            <span class="bg-emerald-100 text-emerald-800 text-xs px-2.5 py-1 rounded-full font-semibold">${_(n.className)} ${_(n.seatNo)}號</span>
          </div>
          <p class="text-slate-500 text-xs mt-1 font-mono">學號：${_(n.studentId)} ｜ 個人評量紀錄</p>
        </div>

        <div class="flex items-center gap-3 w-full sm:w-auto">
          <!-- 考試切換下拉選單 -->
          <div class="flex-1 sm:flex-none">
            <select id="exam-selector" class="w-full sm:w-auto px-4 py-2 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-700 shadow-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none">
              ${i.map((m,S)=>{const k=Us(m,n.className),w=k?Gs(k):"";return`
                <option value="${S}" ${S===o?"selected":""}>
                  ${_(m.academicYear)} ${_(m.semester)} ${_(m.examName)}${w?` (${w})`:""}
                </option>
              `}).join("")}
            </select>
          </div>

          <button id="btn-print-report" class="flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-xl text-sm font-medium shadow-sm transition">
            <span>🖨️</span>
            <span>列印成績單</span>
          </button>
        </div>
      </div>

      <p class="calculation-note print:hidden">${_(l.calculationNote||"社會採地理、歷史、公民平均；各科折算依本次評量規則計算。")}</p>
      <!-- 核心成績指標概覽 (Cards) -->
      <div class="student-print-cards grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <!-- 總分與平均 -->
        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div class="flex justify-between items-start">
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">評量總成績</span>
            <div class="flex items-center gap-1.5">
              ${l.identity&&l.identity!=="*"?`<span class="text-xs px-2 py-0.5 rounded font-bold ${l.identity==="體育班"?"bg-blue-100 text-blue-800 border border-blue-200":"bg-amber-100 text-amber-800 border border-amber-200"}">${_(l.identity)}</span>`:""}
              <span class="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-mono">五科總分 ${l.totalScore}</span>
            </div>
          </div>
          <div class="my-3">
            <div class="flex items-baseline gap-2">
              <span class="text-3xl font-black font-mono text-slate-900">${l.averageScore}</span>
              <span class="text-sm font-medium text-slate-500">五科平均</span>
            </div>
            <div class="flex items-center gap-2 mt-2 text-xs text-slate-600 font-mono">
              ${l.socialAverage!==null&&l.socialAverage!==void 0?`<span class="bg-amber-50 text-amber-800 border border-amber-200 px-1.5 py-0.5 rounded font-medium">社平: <b>${Number(l.socialAverage).toFixed(1)}</b></span>`:""}
              ${g&&l.scienceAverage!==null&&l.scienceAverage!==void 0?`<span class="bg-cyan-50 text-cyan-800 border border-cyan-200 px-1.5 py-0.5 rounded font-medium">自平: <b>${Number(l.scienceAverage).toFixed(1)}</b></span>`:""}
            </div>
          </div>
          <div class="text-xs text-slate-500 flex items-center justify-between border-t border-slate-100 pt-2.5">
            <span>及格基準：60 分</span>
            <span class="${l.averageScore>=60?"text-emerald-600 font-bold":"text-rose-600 font-bold"}">
              ${l.averageScore>=60?"達到及格標準":"建議加強練習"}
            </span>
          </div>
        </div>

        <!-- 教育部法定五等第 -->
        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div class="flex justify-between items-start">
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">本次評量參考等第</span>
            <span class="text-[11px] text-slate-400">教育部常模</span>
          </div>
          <div class="my-3 flex items-center gap-3">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold font-serif ${l.hasScore===!1?"bg-slate-100 text-slate-500 border-2 border-slate-300":l.gradeLevel==="優"?"bg-emerald-100 text-emerald-800 border-2 border-emerald-400":l.gradeLevel==="甲"?"bg-blue-100 text-blue-800 border-2 border-blue-400":l.gradeLevel==="乙"?"bg-sky-100 text-sky-800 border-2 border-sky-400":l.gradeLevel==="丙"?"bg-amber-100 text-amber-800 border-2 border-amber-400":"bg-rose-100 text-rose-800 border-2 border-rose-400"}">
              ${l.hasScore===!1?x?"免":"缺":_(l.gradeLevel||"-")}
            </div>
            <div>
              <div class="font-bold text-slate-900">${l.hasScore===!1?x?"適性免測":"全科缺考":`${_(l.gradeLevel)}等`}</div>
              <div class="text-xs text-slate-500 mt-0.5">
                ${l.hasScore===!1?x?"學習中心個別化評量":"未有本次評量成績":l.gradeLevel==="優"?"表現優異 (90分以上)":l.gradeLevel==="甲"?"表現良好 (80-89分)":l.gradeLevel==="乙"?"表現尚可 (70-79分)":l.gradeLevel==="丙"?"法定及格基準 (60-69分)":"需補救扶助 (未滿60分)"}
              </div>
            </div>
          </div>
          <div class="text-[11px] text-slate-400 border-t border-slate-100 pt-2.5">
            依教育部學習評量辦法規範呈現
          </div>
        </div>

        <!-- 序位區間落點 (5人班級序位 & 10人年級序位) -->
        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div class="flex justify-between items-start">
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">序位區間落點</span>
            <span class="text-[11px] text-slate-400">常模級距</span>
          </div>
          <div class="my-2 space-y-1.5">
            <div class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-emerald-50/70 border border-emerald-200">
              <span class="text-xs text-emerald-900 font-medium">班級序位 (5人)</span>
              <span class="text-xs font-bold font-mono text-emerald-800">${_(l.classRankInterval||(l.classRank?l.classRank+"名":"-"))}</span>
            </div>
            <div class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-blue-50/70 border border-blue-200">
              <span class="text-xs text-blue-900 font-medium">年級序位 (10人)</span>
              <span class="text-xs font-bold font-mono text-blue-800">${_(l.schoolRankInterval||(l.schoolRank?l.schoolRank+"名":"-"))}</span>
            </div>
          </div>
          <div class="text-[11px] text-slate-500 border-t border-slate-100 pt-2.5 flex justify-between">
            <span>班級：${d.studentCount||l.classSize||"-"} 人</span>
            <span class="font-mono text-slate-400">${l.schoolCohortLabel?`${l.schoolCohortLabel}評定`:"全校評定"}</span>
          </div>
        </div>

        <!-- 班級五標落點定位條 -->
        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div class="flex justify-between items-start">
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">班級五標落點分佈</span>
            <span class="text-[11px] text-slate-400">${d.studentCount||0} 人統計</span>
          </div>
          <div class="my-2">
            ${ud(l.averageScore,h)}
          </div>
          <div class="text-[11px] text-slate-500 border-t border-slate-100 pt-2 font-mono flex justify-between">
            <span>頂標: ${h.ding||0}</span>
            <span>均標: ${h.jun||0}</span>
            <span>底標: ${h.di||0}</span>
          </div>
        </div>
      </div>

      <!-- 各領域詳細成績表 -->
      <div class="student-print-table-card bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
        <div class="student-print-table-header px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap justify-between items-center gap-2">
          <div class="flex items-center gap-2">
            <h3 class="font-bold text-slate-800 text-sm">各領域學科學習評量成績表</h3>
            <span class="text-[11px] bg-slate-200/80 text-slate-700 px-2 py-0.5 rounded font-medium">年標參照：${_(b)}</span>
          </div>
          <span class="text-xs text-slate-500">丙等 (60分) 以上為及格基準</span>
        </div>
        <p class="table-scroll-hint print:hidden">表格可左右滑動，查看完整科目與六大指標（班/年 平均、高標、低標）。</p>
        <div class="overflow-x-auto" tabindex="0" role="region" aria-label="各科成績表，可左右捲動">
          <table class="student-print-table w-full text-left text-sm text-slate-700">
            <thead class="bg-slate-100/70 text-slate-600 text-xs font-semibold uppercase">
              <tr>
                <th class="px-4 py-3.5">領域學科</th>
                <th class="px-3 py-3.5 text-center">實得分數</th>
                <th class="px-3 py-3.5 text-center">參考等第</th>
                <th class="px-3 py-3.5 text-center font-mono">班平均</th>
                <th class="px-3 py-3.5 text-center font-mono">年平均</th>
                <th class="px-3 py-3.5 text-center font-mono">班高標</th>
                <th class="px-3 py-3.5 text-center font-mono">年高標</th>
                <th class="px-3 py-3.5 text-center font-mono">班低標</th>
                <th class="px-3 py-3.5 text-center font-mono">年低標</th>
                <th class="px-3 py-3.5 text-center">學習指標及格</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${(()=>{let m=!1;const S=()=>{if(l.socialAverage===null||l.socialAverage===void 0)return"";m=!0;const $=Number(Number(l.socialAverage).toFixed(1));let y="丁";$>=90?y="優":$>=80?y="甲":$>=70?y="乙":$>=60&&(y="丙");const v=p(u.classAverage?.社平??u.classAverage?.社會),C=p(u.schoolAverage?.社平??u.schoolAverage?.社會),P=p(u.classHigh?.社平??u.classHigh?.社會),T=p(u.schoolHigh?.社平??u.schoolHigh?.社會),A=p(u.classLow?.社平??u.classLow?.社會),O=p(u.schoolLow?.社平??u.schoolLow?.社會);return`
                    <tr class="bg-amber-50/50 font-medium">
                      <td class="px-4 py-3.5 font-bold text-amber-900 flex items-center gap-1.5">
                        <span class="w-2 h-2 rounded-full bg-amber-500"></span>
                        <span>社會領域平均 (地理/歷史/公民)</span>
                      </td>
                      <td class="px-3 py-3.5 text-center font-mono font-black text-base ${$>=60?"text-amber-900":"text-rose-600"}">${$}</td>
                      <td class="px-3 py-3.5 text-center">${me(y)}</td>
                      <td class="px-3 py-3.5 text-center font-mono text-slate-600">${v}</td>
                      <td class="px-3 py-3.5 text-center font-mono text-slate-600">${C}</td>
                      <td class="px-3 py-3.5 text-center font-mono text-blue-700">${P}</td>
                      <td class="px-3 py-3.5 text-center font-mono text-blue-700">${T}</td>
                      <td class="px-3 py-3.5 text-center font-mono text-rose-700">${A}</td>
                      <td class="px-3 py-3.5 text-center font-mono text-rose-700">${O}</td>
                      <td class="px-3 py-3.5 text-center">
                        ${$>=60?'<span class="text-xs px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-medium">✓ 及格</span>':'<span class="text-xs px-2 py-0.5 rounded bg-rose-50 text-rose-700 font-bold">⚠️ 需扶助</span>'}
                      </td>
                    </tr>
                  `},k=c.map($=>{const y=l.subjects[$],v=y!=null,C=v?y:null;let P="丁";v&&(C>=90?P="優":C>=80?P="甲":C>=70?P="乙":C>=60&&(P="丙"));const T=f[$]||{},A=u.classAverage?p(u.classAverage[$]):T.average?p(T.average):"-",O=u.schoolAverage?p(u.schoolAverage[$]):"-",V=u.classHigh?p(u.classHigh[$]):T.qian?p(T.qian):"-",W=u.schoolHigh?p(u.schoolHigh[$]):"-",U=u.classLow?p(u.classLow[$]):T.hou?p(T.hou):"-",G=u.schoolLow?p(u.schoolLow[$]):"-",M=`
                    <tr class="hover:bg-slate-50/60 transition">
                      <td class="px-4 py-3.5 font-medium text-slate-900">${_($)}</td>
                      <td class="px-3 py-3.5 text-center font-mono font-bold text-base ${v?C>=60?"text-slate-900":"text-rose-600":x?"text-slate-400":"text-amber-700"}">
                        ${v?C:x?'<span class="text-xs font-sans text-slate-400 font-normal">免測/個別評量</span>':'<span class="text-xs font-sans text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 font-bold">缺考</span>'}
                      </td>
                      <td class="px-3 py-3.5 text-center">
                        ${v?me(P):x?'<span class="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-500 font-medium">特教適性</span>':'<span class="text-xs text-slate-400 font-normal">-</span>'}
                      </td>
                      <td class="px-3 py-3.5 text-center font-mono text-slate-600">${A}</td>
                      <td class="px-3 py-3.5 text-center font-mono text-slate-600">${O}</td>
                      <td class="px-3 py-3.5 text-center font-mono text-blue-700">${V}</td>
                      <td class="px-3 py-3.5 text-center font-mono text-blue-700">${W}</td>
                      <td class="px-3 py-3.5 text-center font-mono text-rose-700">${U}</td>
                      <td class="px-3 py-3.5 text-center font-mono text-rose-700">${G}</td>
                      <td class="px-3 py-3.5 text-center">
                        ${v?C>=60?'<span class="text-xs px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-medium">✓ 及格</span>':'<span class="text-xs px-2 py-0.5 rounded bg-rose-50 text-rose-700 font-bold">⚠️ 需扶助</span>':x?'<span class="text-xs text-slate-400">個別化評定</span>':'<span class="text-xs font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">缺考未計</span>'}
                      </td>
                    </tr>
                  `;return $==="公民"?M+S():M}).join(""),w=!m&&l.socialAverage!==null&&l.socialAverage!==void 0?S():"";return k+w})()}
              ${g&&l.scienceAverage!==null&&l.scienceAverage!==void 0?(()=>{const m=Number(Number(l.scienceAverage).toFixed(1));let S="丁";m>=90?S="優":m>=80?S="甲":m>=70?S="乙":m>=60&&(S="丙");const k=p(u.classAverage?.自平??u.classAverage?.自然),w=p(u.schoolAverage?.自平??u.schoolAverage?.自然),$=p(u.classHigh?.自平??u.classHigh?.自然),y=p(u.schoolHigh?.自平??u.schoolHigh?.自然),v=p(u.classLow?.自平??u.classLow?.自然),C=p(u.schoolLow?.自平??u.schoolLow?.自然);return`
                  <tr class="bg-cyan-50/50 font-medium">
                    <td class="px-4 py-3.5 font-bold text-cyan-900 flex items-center gap-1.5">
                      <span class="w-2 h-2 rounded-full bg-cyan-500"></span>
                      <span>自然科學領域平均 (理化3/地科2/生物1)</span>
                    </td>
                    <td class="px-3 py-3.5 text-center font-mono font-black text-base ${m>=60?"text-cyan-900":"text-rose-600"}">${m}</td>
                    <td class="px-3 py-3.5 text-center">${me(S)}</td>
                    <td class="px-3 py-3.5 text-center font-mono text-slate-600">${k}</td>
                    <td class="px-3 py-3.5 text-center font-mono text-slate-600">${w}</td>
                    <td class="px-3 py-3.5 text-center font-mono text-blue-700">${$}</td>
                    <td class="px-3 py-3.5 text-center font-mono text-blue-700">${y}</td>
                    <td class="px-3 py-3.5 text-center font-mono text-rose-700">${v}</td>
                    <td class="px-3 py-3.5 text-center font-mono text-rose-700">${C}</td>
                    <td class="px-3 py-3.5 text-center">
                      ${m>=60?'<span class="text-xs px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-medium">✓ 及格</span>':'<span class="text-xs px-2 py-0.5 rounded bg-rose-50 text-rose-700 font-bold">⚠️ 需扶助</span>'}
                    </td>
                  </tr>
                `})():""}
              <!-- 領域總分與總平均匯總行 -->
              ${u.classAverage?.總分!==void 0?`
                <tr class="bg-slate-100/70 font-semibold border-t-2 border-slate-300">
                  <td class="px-4 py-3 font-bold text-slate-800">領域總分</td>
                  <td class="px-3 py-3 text-center font-mono font-bold text-slate-900">${l.totalScore!==null&&l.totalScore!==void 0?l.totalScore:"-"}</td>
                  <td class="px-3 py-3 text-center font-mono text-slate-400">-</td>
                  <td class="px-3 py-3 text-center font-mono text-slate-700">${p(u.classAverage?.總分)}</td>
                  <td class="px-3 py-3 text-center font-mono text-slate-700">${p(u.schoolAverage?.總分)}</td>
                  <td class="px-3 py-3 text-center font-mono text-blue-800">${p(u.classHigh?.總分)}</td>
                  <td class="px-3 py-3 text-center font-mono text-blue-800">${p(u.schoolHigh?.總分)}</td>
                  <td class="px-3 py-3 text-center font-mono text-rose-800">${p(u.classLow?.總分)}</td>
                  <td class="px-3 py-3 text-center font-mono text-rose-800">${p(u.schoolLow?.總分)}</td>
                  <td class="px-3 py-3 text-center text-xs text-slate-400 font-normal">五領域加總</td>
                </tr>
                <tr class="bg-slate-100/70 font-semibold">
                  <td class="px-4 py-3 font-bold text-slate-800">評量平均</td>
                  <td class="px-3 py-3 text-center font-mono font-bold text-slate-900">${l.averageScore!==null&&l.averageScore!==void 0?l.averageScore:"-"}</td>
                  <td class="px-3 py-3 text-center">${l.hasScore!==!1&&l.gradeLevel?me(l.gradeLevel):x?'<span class="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-400">免測</span>':'<span class="text-xs px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-bold border border-amber-200">缺考</span>'}</td>
                  <td class="px-3 py-3 text-center font-mono text-slate-700">${p(u.classAverage?.平均)}</td>
                  <td class="px-3 py-3 text-center font-mono text-slate-700">${p(u.schoolAverage?.平均)}</td>
                  <td class="px-3 py-3 text-center font-mono text-blue-800">${p(u.classHigh?.平均)}</td>
                  <td class="px-3 py-3 text-center font-mono text-blue-800">${p(u.schoolHigh?.平均)}</td>
                  <td class="px-3 py-3 text-center font-mono text-rose-800">${p(u.classLow?.平均)}</td>
                  <td class="px-3 py-3 text-center font-mono text-rose-800">${p(u.schoolLow?.平均)}</td>
                  <td class="px-3 py-3 text-center">
                    ${l.averageScore!==null&&l.averageScore!==void 0?l.averageScore>=60?'<span class="text-xs px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-medium">✓ 及格</span>':'<span class="text-xs px-2 py-0.5 rounded bg-rose-50 text-rose-700 font-bold">⚠️ 需扶助</span>':"-"}
                  </td>
                </tr>
              `:""}
            </tbody>
          </table>
        </div>
        <div class="px-6 py-2.5 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex flex-wrap justify-between items-center gap-2">
          <span>📌 指標說明：年標採學校總表規範（普通班以普通班為母體，體育班以全體學生為母體）。</span>
          <span class="font-mono text-slate-400">高標 / 低標：Q2 中位數前後 50% 學生之平均值</span>
        </div>
      </div>

      <!-- 領域雷達圖與趨勢圖 (Chart.js) -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6 print:hidden">
        <!-- 領域五角雷達圖 -->
        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <h3 class="font-bold text-slate-800 text-sm mb-4 flex items-center justify-between">
            <span>🎯 各領域學習向度能力雷達圖</span>
            <span class="text-xs font-normal text-slate-400">個人得分 vs 班級平均</span>
          </h3>
          <div class="h-64 relative flex items-center justify-center">
            <canvas id="chart-radar"></canvas>
          </div>
        </div>

        <!-- 歷次定期評量進步趨勢折線圖 -->
        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <h3 class="font-bold text-slate-800 text-sm mb-4 flex items-center justify-between">
            <span>📈 歷次段考總平均進步追蹤</span>
            <span class="text-xs font-normal text-slate-400">學期學習成長曲線</span>
          </h3>
          <div class="h-64 relative flex items-center justify-center">
            <canvas id="chart-trend"></canvas>
          </div>
        </div>
      </div>
      </div>
    `,document.getElementById("exam-selector")?.addEventListener("change",m=>{o=Number(m.target.value)||0,a()}),document.getElementById("btn-print-report")?.addEventListener("click",()=>{window.print()}),r(l,i,c,f)}function r(l,c,d,h){if(!ft)return;qe&&(qe.destroy(),qe=null),Ge&&(Ge.destroy(),Ge=null);const f=document.getElementById("chart-radar");if(f){const b=d.map(g=>l.subjects[g]||0),p=d.map(g=>h[g]&&h[g].average||70);qe=new ft(f,{type:"radar",data:{labels:d,datasets:[{label:"個人得分",data:b,fill:!0,backgroundColor:"rgba(13, 122, 95, 0.2)",borderColor:"#0D7A5F",pointBackgroundColor:"#0D7A5F",pointBorderColor:"#fff",pointHoverBackgroundColor:"#fff",pointHoverBorderColor:"#0D7A5F"},{label:"班級平均",data:p,fill:!0,backgroundColor:"rgba(71, 85, 105, 0.1)",borderColor:"#64748B",borderDash:[4,4],pointBackgroundColor:"#64748B"}]},options:{responsive:!0,maintainAspectRatio:!1,scales:{r:{suggestedMin:30,suggestedMax:100,ticks:{stepSize:20}}},plugins:{legend:{position:"bottom",labels:{boxWidth:12}}}}})}const u=document.getElementById("chart-trend");if(u){const b=c.map(x=>{const m=Us(x,n.className),S=String(x.semester||"").includes("1")?"上":"下",k=String(x.examName||"").match(/\d+/);return m&&k?`${m}${S}-${k[0]}`:x.examName}),p=c.map(x=>x.averageScore),g=c.map(x=>{const m=x.classStats||{};return m.fiveBenchmarks&&m.fiveBenchmarks.jun||70});Ge=new ft(u,{type:"line",data:{labels:b,datasets:[{label:"個人平均分",data:p,borderColor:"#1D4ED8",backgroundColor:"#1D4ED8",tension:.3,borderWidth:3,pointRadius:5},{label:"班級均標 (P50)",data:g,borderColor:"#94A3B8",backgroundColor:"#94A3B8",borderDash:[5,5],tension:.2,pointRadius:3}]},options:{responsive:!0,maintainAspectRatio:!1,scales:{y:{suggestedMin:40,suggestedMax:100,ticks:{stepSize:10}}},plugins:{legend:{position:"bottom",labels:{boxWidth:12}}}}})}}a()}function Ys(){const e=new Date,t=e.getFullYear(),s=String(e.getMonth()+1).padStart(2,"0"),n=String(e.getDate()).padStart(2,"0");return`${t}年${s}月${n}日`}function pd(e){if(e.identity==="學中")return"該生平時上課積極配合特教資源班適性課程，學習態度認真努力，各領域評量皆展現正向學習動機，期勉維持良好學習步調，持續突破自我！";if(e.identity==="體育班")return"該生兼顧體育專項訓練與學業課程，展現堅毅抗壓之運動員精神，學習態度專注踏實，期勉在競賽與課業雙軌上精益求精、為校爭光！";const t=e.averageScore||0;return t>=90?"該生本階段學習態度主動嚴謹，各領域核心素養精熟扎實，邏輯思維與學科探究能力俱佳，表現卓越非凡，值得高度嘉許！期勉持之以恆、勇於探索新知！":t>=80?"該生在校品學兼優、學習態度專注穩定，已確實掌握各領域核心概念，表現十分良好！若能在弱項科目更深入鑽研錯題盲點，必定能再攀高峰！":t>=70?"該生具備良好之學科基礎能力，上課規矩良好、能按時完成作業。建議課後多花時間統整觀念脈絡，主動向師長請教，學習成效必能大幅躍進！":t>=60?"該生各領域皆已達到法定及格基準，學習態度和善。建議妥善規劃每日課後複習時間，建立規律筆記習慣，循序漸進加強熟練度，期待更優異的表現！":"該生部分學科概念尚待強化，請家長毋須過度焦慮，建議與導師共同配合，落實課後錯題訂正並善用校內學習扶助輔導資源，攜手協助孩子重拾信心與成就感！"}function bd(e,t){const s=t.ding||90,n=t.qian||80,i=t.jun||70,o=t.hou||60,a=t.di||50,r=Math.max(0,Math.min(100,e||0)),l=r;let c="均標附近";return r>=s?c="【頂標以上 (前12%)】表現精熟卓越":r>=n?c="【前標與頂標之間】表現良好":r>=i?c="【均標與前標之間】表現尚可":r>=o?c="【後標與均標之間】建議加強複習":r>=a?c="【底標與後標之間】需重點關懷":c="【底標以下】需積極參與補強扶助",`
    <div class="my-1.5 px-1">
      <div class="relative w-full h-5 bg-slate-100 rounded border border-slate-300 flex overflow-hidden">
        <!-- 5個區間 -->
        <div class="h-full bg-rose-50 border-r border-rose-200 flex items-center justify-center text-[9px] text-rose-700 font-mono" style="width: ${Math.max(10,a)}%;">底標 ${a}</div>
        <div class="h-full bg-amber-50 border-r border-amber-200 flex items-center justify-center text-[9px] text-amber-700 font-mono" style="width: ${Math.max(10,o-a)}%;">後標 ${o}</div>
        <div class="h-full bg-slate-50 border-r border-slate-300 flex items-center justify-center text-[9px] text-slate-700 font-mono" style="width: ${Math.max(10,i-o)}%;">均標 ${i}</div>
        <div class="h-full bg-blue-50 border-r border-blue-200 flex items-center justify-center text-[9px] text-blue-700 font-mono" style="width: ${Math.max(10,n-i)}%;">前標 ${n}</div>
        <div class="h-full bg-emerald-50 flex items-center justify-center text-[9px] text-emerald-800 font-mono flex-1">頂標 ${s}</div>
        
        <!-- 個人分數定位針 -->
        <div class="absolute top-0 bottom-0 w-1 bg-red-600 shadow-sm z-10" style="left: ${l}%;"></div>
      </div>
      <div class="flex justify-between items-center text-[10px] text-slate-600 mt-1">
        <span>個人落點診斷：<b class="text-slate-900">${c}</b></span>
        <span class="font-mono text-red-600 font-bold">▲ 學生五科平均: ${e} 分</span>
      </div>
    </div>
  `}function gd(e){return["國文","英文","英語"].includes(e)?"語文領域":["數學"].includes(e)?"數學領域":["地理","歷史","公民"].includes(e)?"社會領域":["生物","理化","地科"].includes(e)?"自然科學領域":"專業學科"}function $o(e,t,s,n,i={}){const{includeRank:o=!0,includeTeacherNote:a=!0,printDate:r=Ys(),customNote:l=""}=i,c=Array.isArray(t.subjects)?t.subjects:t.subjects?Object.keys(t.subjects):Object.keys(e.scores||{}),d=t.fiveBenchmarks||{},h=t.totalStudents||(t.students?t.students.length:0),f=l||pd(e),u=t.className||s||"",b=/[九9]/.test(t.gradeSheet||"")||/[九9]/.test(t.gradeLevelLabel||"")||!t.gradeSheet&&/^([九9])\s*年|^9\d{2}$/.test(String(u).trim())||c.includes("地科"),p=["學中","特教","特教班","秀才"].includes(e.identity||t.identity);let g="一般生";return e.identity==="體育班"?g="體育班專項生":e.identity==="學中"?g="學習中心適性生":["特教","特教班","秀才"].includes(e.identity)?g="特教適性生":e.identity&&e.identity!=="*"&&(g=e.identity),`
    <div class="a4-report-card-page font-sans text-slate-900 bg-white flex flex-col justify-between" style="width: 100%; box-sizing: border-box;">
      
      <div>
        <!-- 1. 學校標頭與基本資料 -->
        <div class="text-center pb-1.5 border-b-2 border-slate-900 mb-1.5">
          <div class="flex items-center justify-center gap-2">
            <span class="text-xl font-black tracking-wider text-slate-900">桃園市立大溪國民中學</span>
          </div>
          <div class="text-sm font-bold tracking-wide text-slate-800 mt-0.5">
            ${_(t.academicYear||"114學年度")}${_(t.semester||"第1學期")} ${_(t.examName||"定期評量")} 個人成績通知單
          </div>
          
          <!-- 學生資訊條 -->
          <div class="mt-1.5 pt-1 border-t border-slate-300 grid grid-cols-6 gap-1 text-[11px] text-slate-700 text-left bg-slate-50/80 p-1.5 rounded border">
            <div>班級：<b class="text-slate-900">${_(s)}</b></div>
            <div>座號：<b class="text-slate-900 font-mono text-xs">${e.seatNo} 號</b></div>
            <div>姓名：<b class="text-slate-900 text-xs">${_(e.name)}</b></div>
            <div>學號：<span class="font-mono">${_(e.studentId||"-")}</span></div>
            <div>身分：<span class="${e.identity==="體育班"?"text-blue-700 font-bold":e.identity==="學中"?"text-amber-700 font-bold":"text-slate-700"}">${g}</span></div>
            <div class="text-right">導師：<span>${_(n)}</span></div>
          </div>
        </div>

        <!-- 2. 評量總成績綜合評定 (四大綜合指標卡) -->
        <div class="border border-slate-300 rounded-lg p-1.5 mb-1.5 bg-slate-50/50">
          <div class="grid grid-cols-4 gap-2 text-center">
            <div class="border-r border-slate-300 pr-1">
              <div class="text-[10px] text-slate-500 font-medium">五大領域總分</div>
              <div class="text-lg font-black font-mono text-slate-900 mt-0.5">${e.totalScore}</div>
              <div class="text-[9px] text-slate-400">標準領域總計</div>
            </div>
            <div class="border-r border-slate-300 pr-1">
              <div class="text-[10px] text-slate-500 font-medium">五大領域平均</div>
              <div class="text-lg font-black font-mono text-slate-900 mt-0.5">${e.averageScore}</div>
              <div class="text-[9px] text-slate-400">及格基準 60.0 分</div>
            </div>
            <div class="border-r border-slate-300 pr-1">
              <div class="text-[10px] text-slate-500 font-medium">評量法定等第</div>
              <div class="text-lg font-black mt-0.5 ${e.hasScore===!1?"text-slate-500":e.gradeLevel==="優"?"text-emerald-700":e.gradeLevel==="甲"?"text-blue-700":e.gradeLevel==="乙"?"text-sky-700":e.gradeLevel==="丙"?"text-amber-700":"text-rose-700"}">
                ${e.hasScore!==!1&&e.gradeLevel?`${_(e.gradeLevel)} 等`:p?"免測":"缺考"}
              </div>
              <div class="text-[9px] text-slate-400">教育部第10條第3項</div>
            </div>
            <div>
              <div class="text-[10px] text-slate-500 font-medium">序位區間 / 常模落點</div>
              <div class="text-xs font-bold font-mono text-slate-800 mt-0.5">
                ${o?`<div>班：<span class="text-slate-900 font-bold">${e.classRankInterval||(e.classRank?`第${e.classRank}名`:"-")}</span></div><div class="text-[10.5px] font-normal text-slate-600">校：${e.schoolRankInterval||(e.schoolRank?`第${e.schoolRank}名`:"-")}</div>`:'<span class="text-[11px] text-slate-500 font-normal">參見五標常模落點條</span>'}
              </div>
              <div class="text-[9px] text-slate-400">全班共 ${h} 人</div>
            </div>
          </div>
        </div>

        <!-- 3. 各領域學科評量成績清冊 -->
        <div class="mb-1.5">
          <div class="text-[11px] font-bold text-slate-800 mb-0.5 flex justify-between items-center">
            <span>📋 各領域學科評量成績清冊</span>
            <span class="text-[9px] text-slate-500">※ 丙等 (60分) 以上為法定及格基準</span>
          </div>
          <table class="w-full text-xs text-left border-collapse border border-slate-300">
            <thead>
              <tr class="bg-slate-200/90 text-slate-800 font-semibold border-b border-slate-300">
                <th class="py-0.5 px-1 border border-slate-300 text-center w-20">領域名稱</th>
                <th class="py-0.5 px-1 border border-slate-300 text-center w-16">評量科目</th>
                <th class="py-0.5 px-1 border border-slate-300 text-center w-16">實得分數</th>
                <th class="py-0.5 px-1 border border-slate-300 text-center w-16">法定等第</th>
                <th class="py-0.5 px-1 border border-slate-300 text-center w-16">及格判定</th>
                <th class="py-0.5 px-1 border border-slate-300 text-center w-16">班級平均</th>
                <th class="py-0.5 px-1 border border-slate-300 text-center">學科個別學習表現診斷與備註</th>
              </tr>
            </thead>
            <tbody class="divide-y border-slate-300">
              ${(()=>{let x=!1;const m=()=>{if(e.socialAverage===null||e.socialAverage===void 0)return"";x=!0;const w=Number(Number(e.socialAverage).toFixed(1));let $="丁";w>=90?$="優":w>=80?$="甲":w>=70?$="乙":w>=60&&($="丙");let y="-";return t.benchmarks?.classAverage?.社會!==void 0?y=Number(t.benchmarks.classAverage.社會).toFixed(1):t.subjectAverages&&t.subjectAverages.地理!==void 0&&t.subjectAverages.歷史!==void 0&&t.subjectAverages.公民!==void 0&&(y=(((Number(t.subjectAverages.地理)||0)+(Number(t.subjectAverages.歷史)||0)+(Number(t.subjectAverages.公民)||0))/3).toFixed(1)),`
                    <tr class="bg-amber-50/40 font-medium">
                      <td class="py-0.5 px-1 border border-slate-300 text-center text-[11px] font-bold text-amber-900">社會領域</td>
                      <td class="py-0.5 px-1 border border-slate-300 text-center font-bold text-amber-900">社會科平均</td>
                      <td class="py-0.5 px-1 border border-slate-300 text-center font-mono font-black ${w<60?"text-rose-600":"text-slate-900"}">${w}</td>
                      <td class="py-0.5 px-1 border border-slate-300 text-center">
                        <span class="px-1.5 py-0.2 rounded font-bold text-[10px] ${$==="優"?"bg-emerald-100 text-emerald-800":$==="甲"?"bg-blue-100 text-blue-800":$==="乙"?"bg-sky-100 text-sky-800":$==="丙"?"bg-amber-100 text-amber-800":"bg-rose-100 text-rose-800"}">${$}等</span>
                      </td>
                      <td class="py-0.5 px-1 border border-slate-300 text-center">
                        ${w>=60?'<span class="text-[10px] text-emerald-700 font-bold">✓ 及格</span>':'<span class="text-[10px] text-rose-600 font-bold">⚠️ 待扶助</span>'}
                      </td>
                      <td class="py-0.5 px-1 border border-slate-300 text-center font-mono text-[11px] text-slate-500">${y}</td>
                      <td class="py-0.5 px-1 border border-slate-300 text-left text-[11px] text-slate-600 pl-2">採地理、歷史、公民三科平均計算</td>
                    </tr>
                  `},S=c.map(w=>{const $=e.scores[w],y=$!=null,v=y?Number($):null;let C="丁";y&&(v>=90?C="優":v>=80?C="甲":v>=70?C="乙":v>=60&&(C="丙"));const P=t.benchmarks?.classAverage,T=P&&P[w]!==void 0?Number(P[w]).toFixed(1):t.subjectAverages&&t.subjectAverages[w]!==void 0?t.subjectAverages[w]:"-";let A="";y?v>=90?A="核心素養精熟，表現優異卓越":v>=80?A="學科概念清晰，表現穩定良好":v>=70?A="具備基礎知能，建議加強深究":v>=60?A="達法定及格標準，宜針對錯題複習":A="未達及格基準，建議落實課後學習扶助":A=p?"學習中心個別化適性評量（段考免測）":"該科缺考未受試（未計入該科成績）";const O=`
                    <tr class="hover:bg-slate-50 ${y&&v<60?"bg-rose-50/20":""}">
                      <td class="py-0.5 px-1 border border-slate-300 text-center text-[11px] text-slate-600">${gd(w)}</td>
                      <td class="py-0.5 px-1 border border-slate-300 text-center font-bold text-slate-800">${_(w)}</td>
                      <td class="py-0.5 px-1 border border-slate-300 text-center font-mono font-bold ${y?v<60?"text-rose-600":"text-slate-900":p?"text-slate-400":"text-amber-700"}">
                        ${y?v:p?"-":'<span class="text-[10px] font-bold text-amber-700">缺考</span>'}
                      </td>
                      <td class="py-0.5 px-1 border border-slate-300 text-center">
                        ${y?`<span class="px-1.5 py-0.2 rounded font-bold text-[10px] ${C==="優"?"bg-emerald-100 text-emerald-800":C==="甲"?"bg-blue-100 text-blue-800":C==="乙"?"bg-sky-100 text-sky-800":C==="丙"?"bg-amber-100 text-amber-800":"bg-rose-100 text-rose-800"}">${C}等</span>`:p?'<span class="text-[10px] text-slate-400">適性</span>':'<span class="text-[10px] text-slate-400">-</span>'}
                      </td>
                      <td class="py-0.5 px-1 border border-slate-300 text-center">
                        ${y?v>=60?'<span class="text-[10px] text-emerald-700 font-bold">✓ 及格</span>':'<span class="text-[10px] text-rose-600 font-bold">⚠️ 待扶助</span>':p?'<span class="text-[10px] text-slate-400">個別評量</span>':'<span class="text-[10px] font-bold text-amber-700">缺考</span>'}
                      </td>
                      <td class="py-0.5 px-1 border border-slate-300 text-center font-mono text-[11px] text-slate-500">${T}</td>
                      <td class="py-0.5 px-1 border border-slate-300 text-left text-[11px] text-slate-600 pl-2">${A}</td>
                    </tr>
                  `;return w==="公民"?O+m():O}).join(""),k=!x&&e.socialAverage!==null&&e.socialAverage!==void 0?m():"";return S+k})()}
              ${b&&e.scienceAverage!==null&&e.scienceAverage!==void 0?(()=>{const x=Number(Number(e.scienceAverage).toFixed(1));let m="丁";x>=90?m="優":x>=80?m="甲":x>=70?m="乙":x>=60&&(m="丙");let S="-";return t.benchmarks?.classAverage?.自然!==void 0?S=Number(t.benchmarks.classAverage.自然).toFixed(1):t.subjectAverages&&t.subjectAverages.理化!==void 0&&t.subjectAverages.地科!==void 0&&t.subjectAverages.生物!==void 0&&(S=(((Number(t.subjectAverages.理化)||0)*3+(Number(t.subjectAverages.地科)||0)*2+(Number(t.subjectAverages.生物)||0)*1)/6).toFixed(1)),`
                  <tr class="bg-cyan-50/40 font-medium">
                    <td class="py-0.5 px-1 border border-slate-300 text-center text-[11px] font-bold text-cyan-900">自然科學領域</td>
                    <td class="py-0.5 px-1 border border-slate-300 text-center font-bold text-cyan-900">自然科平均</td>
                    <td class="py-0.5 px-1 border border-slate-300 text-center font-mono font-black ${x<60?"text-rose-600":"text-slate-900"}">${x}</td>
                    <td class="py-0.5 px-1 border border-slate-300 text-center">
                      <span class="px-1.5 py-0.2 rounded font-bold text-[10px] ${m==="優"?"bg-emerald-100 text-emerald-800":m==="甲"?"bg-blue-100 text-blue-800":m==="乙"?"bg-sky-100 text-sky-800":m==="丙"?"bg-amber-100 text-amber-800":"bg-rose-100 text-rose-800"}">${m}等</span>
                    </td>
                    <td class="py-0.5 px-1 border border-slate-300 text-center">
                      ${x>=60?'<span class="text-[10px] text-emerald-700 font-bold">✓ 及格</span>':'<span class="text-[10px] text-rose-600 font-bold">⚠️ 待扶助</span>'}
                    </td>
                    <td class="py-0.5 px-1 border border-slate-300 text-center font-mono text-[11px] text-slate-500">${S}</td>
                    <td class="py-0.5 px-1 border border-slate-300 text-left text-[11px] text-slate-600 pl-2">九年級採（理化×3＋地科×2＋生物×1）÷6 計算</td>
                  </tr>
                `})():""}
            </tbody>
          </table>
        </div>

        <!-- 4. 班級常模五標分佈與個人落點定位條 -->
        <div class="border border-slate-300 rounded-lg p-1.5 mb-1.5 bg-white">
          <div class="flex justify-between items-center text-[10px] font-bold text-slate-800 mb-0.5">
            <span>📊 班級常模五標分佈定位條（教育部公告常模）</span>
            <span class="text-[9px] text-slate-500 font-normal">全班 ${h} 人統計基準</span>
          </div>
          ${bd(e.averageScore,d)}
        </div>

        <!-- 5. 評量等第說明法規參照 (小字版) -->
        <div class="text-[9.5px] text-slate-600 bg-slate-50 border border-slate-300 rounded p-1 mb-1.5 leading-snug">
          <span class="font-bold text-slate-800">【教育部國民小學及國民中學學生學習評量辦法規範】</span>
          <b>優等</b> (90分以上)：表現優異 ｜ <b>甲等</b> (80~89分)：表現良好 ｜ <b>乙等</b> (70~79分)：表現尚可 ｜ <b>丙等</b> (60~69分)：<b>法定及格基準</b> ｜ <b>丁等</b> (未滿60分)：未達法定及格基準
        </div>

        <!-- 6. 導師個別評語與學習勉勵 -->
        ${a?`
          <div class="border border-slate-300 rounded-lg p-1.5 mb-1.5 bg-white">
            <div class="text-[10px] font-bold text-slate-800 mb-0.5 flex justify-between items-center">
              <span>📝 導師個別學習回饋與勉勵：</span>
              <span class="text-[9px] text-slate-500 font-normal">導師簽名/蓋章：<span class="border-b border-slate-600 inline-block w-24"></span></span>
            </div>
            <div class="text-[11px] text-slate-700 min-h-[26px] leading-relaxed italic px-1">
              ${_(f)}
            </div>
          </div>
        `:""}
      </div>

      <!-- 7. 家長簽章與意見回條 (撕角線，固定於A4頁底) -->
      <div class="border-t-2 border-dashed border-slate-400 pt-1.5 mt-auto">
        <div class="flex justify-between items-center text-[9px] font-bold text-slate-500 mb-0.5">
          <span>✂️ 請家長詳閱後沿虛線剪下，於三日內交回班級導師 ✂️</span>
          <span>大溪國中 定期評量家長簽章回條</span>
        </div>
        <div class="border border-slate-400 rounded-md p-1.5 bg-slate-50/60 text-xs">
          <div class="flex justify-between items-center mb-1 pb-0.5 border-b border-slate-200 text-[11px]">
            <div>班級：<b class="text-slate-900">${_(s)}</b></div>
            <div>座號：<b class="text-slate-900 font-mono">${e.seatNo} 號</b></div>
            <div>姓名：<b class="text-slate-900">${_(e.name)}</b></div>
            <div>總平均：<b class="font-mono text-slate-900">${e.hasScore!==!1&&e.averageScore!==null&&e.averageScore!==void 0?`${e.averageScore} 分 (${e.gradeLevel}等)`:p?"適性免測":"全科缺考"}</b></div>
            <div>印表日期：<span class="font-mono text-[10px] text-slate-500">${r}</span></div>
          </div>
          <div class="grid grid-cols-2 gap-4 my-1 text-[11px]">
            <div class="flex items-center gap-2">
              <span class="font-medium whitespace-nowrap">家長簽章：</span>
              <div class="border-b border-slate-800 flex-1 h-5"></div>
            </div>
            <div class="flex items-center gap-2">
              <span class="font-medium whitespace-nowrap">簽章日期：</span>
              <div class="border-b border-slate-800 flex-1 h-5 text-center text-slate-400 font-mono text-[10px]">______年____月____日</div>
            </div>
          </div>
          <div class="flex items-center gap-2 mt-0.5 text-[11px]">
            <span class="whitespace-nowrap font-medium">家長回饋：</span>
            <div class="border-b border-slate-300 flex-1 h-5 text-[10px] text-slate-400">（如對貴子弟之學習有任何想法或回饋，歡迎簡要填寫於此）</div>
          </div>
        </div>
      </div>

    </div>
  `}function Ii(e,t,s,n,i=null){let o=!0,a=!0,r=i!==null?n.findIndex(h=>h.seatNo===i):0;r<0&&(r=0);let l=i===null;const c=document.createElement("div");c.id="report-card-modal-wrapper",c.className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-2 sm:p-4 backdrop-blur-sm print:hidden";function d(){const h=n.length,f=n[r]||n[0],u=$o(f,e,t,s,{includeRank:o,includeTeacherNote:a,printDate:Ys()});c.innerHTML=`
      <div class="bg-white w-full max-w-5xl max-h-[96vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200">
        <!-- 頂部控制列 -->
        <div class="px-6 py-3.5 bg-slate-900 text-white flex flex-wrap justify-between items-center gap-3">
          <div class="flex items-center gap-2">
            <span class="text-xl">📄</span>
            <div>
              <h3 class="font-bold text-sm sm:text-base leading-tight">個人成績通知單（A4 批量/個別列印）</h3>
              <p class="text-slate-400 text-xs mt-0.5">【${_(t)}】${_(e.examName||"定期評量")} ｜ 一人一張 A4 格式</p>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <button id="btn-do-print" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs sm:text-sm font-bold shadow flex items-center gap-1.5 transition">
              <span>🖨️</span>
              <span>${l?`立即列印全班 (${h} 人 / ${h} 頁 A4)`:`列印當前學生 (${f.seatNo}號 ${f.name})`}</span>
            </button>
            <button id="btn-close-modal" class="p-2 text-slate-400 hover:text-white rounded-lg transition text-lg leading-none">✕</button>
          </div>
        </div>

        <!-- 輔助設定與切換列 -->
        <div class="px-6 py-2.5 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-700">
          <!-- 選項開關 -->
          <div class="flex items-center gap-4">
            <label class="flex items-center gap-1.5 cursor-pointer font-medium hover:text-slate-900">
              <input type="checkbox" id="chk-include-rank" ${o?"checked":""} class="rounded text-emerald-600 focus:ring-emerald-500">
              <span>包含班排與校排 PR 值</span>
            </label>
            <label class="flex items-center gap-1.5 cursor-pointer font-medium hover:text-slate-900">
              <input type="checkbox" id="chk-include-note" ${a?"checked":""} class="rounded text-emerald-600 focus:ring-emerald-500">
              <span>包含導師個別勉勵評語</span>
            </label>
          </div>

          <!-- 列印模式與學生切換 -->
          <div class="flex items-center gap-2">
            <div class="flex items-center bg-white border border-slate-300 rounded-lg p-0.5 shadow-sm">
              <button id="btn-mode-all" class="px-2.5 py-1 rounded text-xs font-semibold ${l?"bg-emerald-700 text-white":"text-slate-600 hover:bg-slate-50"}">
                全班列印 (${h}人)
              </button>
              <button id="btn-mode-single" class="px-2.5 py-1 rounded text-xs font-semibold ${l?"text-slate-600 hover:bg-slate-50":"bg-emerald-700 text-white"}">
                單生列印
              </button>
            </div>

            <!-- 單生切換下拉與按鈕 -->
            <div class="flex items-center gap-1 ml-2">
              <button id="btn-prev-stu" class="px-2 py-1 bg-white border border-slate-300 rounded hover:bg-slate-50 font-bold" title="上一位">◀</button>
              <select id="select-preview-student" class="px-2 py-1 bg-white border border-slate-300 rounded text-xs font-medium">
                ${n.map((b,p)=>`
                  <option value="${p}" ${p===r?"selected":""}>
                    ${b.seatNo}號 ${_(b.name)}
                  </option>
                `).join("")}
              </select>
              <button id="btn-next-stu" class="px-2 py-1 bg-white border border-slate-300 rounded hover:bg-slate-50 font-bold" title="下一位">▶</button>
              <span class="text-slate-400 text-[11px] ml-1 font-mono">${r+1}/${h}</span>
            </div>
          </div>
        </div>

        <!-- 預覽容器 (模擬真實 A4 紙張白底陰影) -->
        <div class="flex-1 overflow-y-auto p-3 sm:p-5 bg-slate-200/80 flex justify-center">
          <div class="bg-white shadow-xl rounded-md border border-slate-300 w-full max-w-[210mm] p-4 sm:p-5 text-slate-900">
            ${u}
          </div>
        </div>

        <!-- 底部提示列 -->
        <div class="px-6 py-2 bg-slate-50 border-t border-slate-200 text-slate-500 text-[11px] flex justify-between items-center">
          <span>💡 提示：點選「立即列印」後，瀏覽器列印設定請確認選擇<b>「A4」尺寸</b>與<b>「預設邊界」</b>，系統已設定標準分頁，全班將精確印出 ${l?h:1} 張 A4。</span>
          <span class="font-mono text-slate-400">大溪國中成績查詢系統・合規列印模組</span>
        </div>
      </div>
    `,document.getElementById("btn-close-modal")?.addEventListener("click",()=>{c.remove()}),document.getElementById("chk-include-rank")?.addEventListener("change",b=>{o=b.target.checked,d()}),document.getElementById("chk-include-note")?.addEventListener("change",b=>{a=b.target.checked,d()}),document.getElementById("btn-mode-all")?.addEventListener("click",()=>{l=!0,d()}),document.getElementById("btn-mode-single")?.addEventListener("click",()=>{l=!1,d()}),document.getElementById("select-preview-student")?.addEventListener("change",b=>{r=Number(b.target.value)||0,d()}),document.getElementById("btn-prev-stu")?.addEventListener("click",()=>{r>0&&(r--,d())}),document.getElementById("btn-next-stu")?.addEventListener("click",()=>{r<h-1&&(r++,d())}),document.getElementById("btn-do-print")?.addEventListener("click",()=>{xd(l?n:[f],e,t,s,{includeRank:o,includeTeacherNote:a,printDate:Ys()})})}document.body.appendChild(c),d()}function xd(e,t,s,n,i){let o=document.getElementById("print-report-cards-container");o||(o=document.createElement("div"),o.id="print-report-cards-container",document.body.appendChild(o)),o.innerHTML=e.map(a=>$o(a,t,s,n,i)).join(""),document.body.classList.add("printing-report-cards"),setTimeout(()=>{window.print(),setTimeout(()=>{document.body.classList.remove("printing-report-cards"),o&&(o.innerHTML="")},1e3)},250)}function Ao(){const e=new Date,t=e.getFullYear(),s=String(e.getMonth()+1).padStart(2,"0"),n=String(e.getDate()).padStart(2,"0");return`${t}年${s}月${n}日`}function Ut(e){return e==null||isNaN(e)?"-":Number(e).toFixed(2)}function md(e,t,s,n,i={}){const{orientation:o="landscape",sortBy:a="seatNo",includeRank:r=!0,includeBenchmarks:l=!0,includeFooterNote:c=!0,printDate:d=Ao()}=i,h=Array.isArray(e?.subjects)?e.subjects:[],u=(/[九9]/.test(e?.gradeSheet||"")||/[九9]/.test(e?.gradeLevelLabel||"")||h.includes("地科"))&&n.some(M=>M.scienceAverage!==null&&M.scienceAverage!==void 0),b=h.indexOf("公民"),p=b!==-1?h.slice(0,b+1):h,g=b!==-1?h.slice(b+1):[],x=n.slice().sort((M,F)=>{if(a==="rank"){const st=M.hasScore!==!1&&(M.rawAverageScore!==null&&M.rawAverageScore!==void 0||M.averageScore!==null&&M.averageScore!==void 0),pt=F.hasScore!==!1&&(F.rawAverageScore!==null&&F.rawAverageScore!==void 0||F.averageScore!==null&&F.averageScore!==void 0);if(st!==pt)return st?-1:1;const Y=M.rawAverageScore??M.averageScore??-1,D=F.rawAverageScore??F.averageScore??-1;if(D!==Y)return D-Y}return(Number(M.seatNo)||0)-(Number(F.seatNo)||0)}),m=n.filter(M=>M.hasScore!==!1),S=m.length?(m.reduce((M,F)=>M+(F.rawAverageScore??F.averageScore??0),0)/m.length).toFixed(2):"-",k=e?.passCount??m.filter(M=>!M.isFailing&&(M.averageScore??0)>=60).length,w=e?.passRate??(m.length?Math.round(k/m.length*100):0),$=e?.fiveBenchmarks||{},y=e?.gradeDistribution||{},v=e?.benchmarks||{},C=v.cohortLabel||(/(?:^|[^\d])9班|(?:\d09)$/.test(t)?"含體育班":"不含體育班"),P=x.length>30,T=o==="portrait",A=P?"py-[2px] px-[3px]":T?"py-[3px] px-[2.5px]":"py-[3px] px-[4px]",O=P||T?"text-[9.5px]":"text-[10.5px]",V=x.map((M,F)=>{const st=vt=>{const ut=M.scores?.[vt],Rt=["英文","英語","數學"].includes(vt),ae=["地理","歷史","公民"].includes(vt)?"bg-amber-50/30":["理化","地科","生物"].includes(vt)?"bg-cyan-50/30":"";if(ut==null){const xn=["學中","特教","特教班","秀才","非學","中輟"].includes(M.identity);return`<td class="${A} text-center font-mono border-b border-r ${Rt?"border-r-slate-400":"border-slate-200"} ${ae} ${xn?"text-slate-400":"text-amber-700 font-bold"}">${xn?"-":"缺"}</td>`}const Te=Number(ut)<60?"text-rose-700 font-bold bg-rose-50/40":"text-slate-800";return`<td class="${A} text-center font-mono border-b border-r ${Rt?"border-r-slate-400":"border-slate-200"} ${ae} ${Te}">${ut}</td>`},pt=p.map(st).join(""),Y=g.map(st).join(""),D=M.socialAverage!==null&&M.socialAverage!==void 0?Number(M.socialAverage).toFixed(1):"-",L=M.socialAverage!==null&&M.socialAverage!==void 0&&Number(M.socialAverage)<60,R=M.scienceAverage!==null&&M.scienceAverage!==void 0?Number(M.scienceAverage).toFixed(1):"-",N=M.scienceAverage!==null&&M.scienceAverage!==void 0&&Number(M.scienceAverage)<60,$t=M.hasScore!==!1&&M.gradeLevel?`<span class="font-bold ${M.gradeLevel==="丁"?"text-rose-700":M.gradeLevel==="優"?"text-emerald-700":"text-slate-800"}">${_(M.gradeLevel)}</span>`:["學中","特教","特教班","秀才","非學","中輟"].includes(M.identity)?'<span class="text-slate-400">免</span>':'<span class="text-amber-700 font-bold">缺</span>',xs=M.classRank?`${M.classRank}`:"-",ms=M.schoolRank?`${M.schoolRank}`:"-",vs=M.schoolPR!==null&&M.schoolPR!==void 0?`${M.schoolPR}`:"-";return`
      <tr class="${F%2===1?"bg-slate-50/60":"bg-white"} ${M.isFailing?"bg-rose-50/20":""}">
        <td class="${A} text-center font-mono font-bold text-slate-800 border-b border-r border-slate-300">${M.seatNo}</td>
        <td class="${A} text-left font-semibold text-slate-900 border-b border-r border-slate-400 whitespace-nowrap">${_(M.name)}</td>
        ${pt}
        <td class="${A} text-center font-mono font-bold border-b border-r border-amber-300 bg-amber-50/60 ${L?"text-rose-700":"text-amber-950"}">${D}</td>
        ${Y}
        ${u?`<td class="${A} text-center font-mono font-bold border-b border-r border-cyan-300 bg-cyan-50/60 ${N?"text-rose-700":"text-cyan-950"}">${R}</td>`:""}
        <td class="${A} text-center font-mono font-bold text-slate-900 border-b border-r border-slate-200 bg-slate-50/50">${M.hasScore!==!1&&M.totalScore!==null&&M.totalScore!==void 0?M.totalScore:"-"}</td>
        <td class="${A} text-center font-mono font-bold border-b border-r border-slate-200 bg-slate-50/50 ${M.hasScore!==!1&&M.isFailing?"text-rose-700":"text-slate-900"}">${M.hasScore!==!1&&M.averageScore!==null&&M.averageScore!==void 0?M.averageScore:"-"}</td>
        <td class="${A} text-center border-b ${r?"border-r border-slate-300":"border-slate-300"}">${$t}</td>
        ${r?`
          <td class="${A} text-center font-mono font-bold text-slate-800 border-b border-r border-slate-200">${xs}</td>
          <td class="${A} text-center font-mono text-slate-800 border-b border-r border-slate-200">${ms}</td>
          <td class="${A} text-center font-mono text-slate-700 border-b border-slate-300">${vs}</td>
        `:""}
      </tr>
    `}).join(""),W=[{label:"班平均",map:v.classAverage,cls:"bg-emerald-50/80 text-emerald-950 font-bold"},{label:`年平均 (${C})`,map:v.schoolAverage,cls:"bg-slate-50 text-slate-800 font-semibold"},{label:"班高標",map:v.classHigh,cls:"bg-blue-50/70 text-blue-950 font-bold"},{label:`年高標 (${C})`,map:v.schoolHigh,cls:"bg-slate-50 text-slate-800 font-semibold"},{label:"班低標",map:v.classLow,cls:"bg-rose-50/70 text-rose-950 font-bold"},{label:`年低標 (${C})`,map:v.schoolLow,cls:"bg-slate-50 text-slate-800 font-semibold"}],U=l&&v.classAverage?`
    <tfoot class="border-t-2 border-slate-500">
      ${W.map(M=>`
        <tr class="${M.cls}">
          <td colspan="2" class="${A} text-left font-bold border-b border-r border-slate-400 whitespace-nowrap">${_(M.label)}</td>
          ${p.map(F=>`<td class="${A} text-center font-mono border-b border-r ${["英文","英語","數學"].includes(F)?"border-r-slate-400":"border-slate-200"}">${Ut(M.map?.[F])}</td>`).join("")}
          <td class="${A} text-center font-mono font-bold border-b border-r border-amber-300 bg-amber-100/60 text-amber-950">${Ut(M.map?.社平??M.map?.社會)}</td>
          ${g.map(F=>`<td class="${A} text-center font-mono border-b border-r border-slate-200">${Ut(M.map?.[F])}</td>`).join("")}
          ${u?`<td class="${A} text-center font-mono font-bold border-b border-r border-cyan-300 bg-cyan-100/60 text-cyan-950">${Ut(M.map?.自平??M.map?.自然)}</td>`:""}
          <td class="${A} text-center font-mono font-bold border-b border-r border-slate-200">${Ut(M.map?.總分)}</td>
          <td class="${A} text-center font-mono font-bold border-b border-r border-slate-200">${Ut(M.map?.平均)}</td>
          <td colspan="${r?4:1}" class="${A} text-center text-[9px] text-slate-500 border-b border-slate-300 font-normal">常模對照基準</td>
        </tr>
      `).join("")}
    </tfoot>
  `:"",G=e?.className||t||"";return`
    <div class="a3-class-sheet ${T?"a3-portrait":"a3-landscape"} font-sans text-slate-900 bg-white flex flex-col justify-between">
      <div>
        <!-- 1. A3 公文規格抬頭與班級統計摘要 -->
        <div class="border-b-2 border-slate-900 pb-1.5 mb-1.5">
          <div class="flex justify-between items-end gap-4">
            <div>
              <h1 class="text-base font-black tracking-wide text-slate-900 leading-tight">
                桃園市立大溪國民中學 ${_(e?.academicYear||"")} ${_(e?.semester||"")} ${_(e?.examName||"定期評量")} 整班成績總表
              </h1>
              <div class="flex flex-wrap items-center gap-x-4 gap-y-0.5 text-[11px] text-slate-700 mt-1">
                <span>班級：<b class="text-slate-900">${_(G)}</b></span>
                <span>導師：<b class="text-slate-900">${_(s||"—")}</b></span>
                <span>人數：<b>${m.length} / ${n.length}</b> 人（應試/全班）</span>
                <span>班總平均：<b class="font-mono text-slate-900">${S}</b> 分</span>
                <span>及格率：<b class="font-mono text-emerald-800">${w}%</b>（${k}/${m.length}）</span>
                <span class="font-mono text-[10px] text-slate-600">五標（頂/前/均/後/底）：${$.ding||0} / ${$.qian||0} / ${$.jun||0} / ${$.hou||0} / ${$.di||0}</span>
              </div>
            </div>
            <div class="text-right text-[10px] text-slate-600 font-mono whitespace-nowrap">
              <div>等第：優${y.優||0} 甲${y.甲||0} 乙${y.乙||0} 丙${y.丙||0} 丁${y.丁||0}</div>
              <div>印表日期：${d}</div>
            </div>
          </div>
        </div>

        <!-- 2. 整班成績總表 -->
        <table class="w-full border border-slate-400 border-collapse ${O} leading-tight">
          <thead>
            <tr class="bg-slate-200/80 text-slate-800 font-bold">
              <th colspan="2" class="${A} text-center border-b border-r border-slate-400">學生基本</th>
              <th colspan="2" class="${A} text-center border-b border-r border-slate-400 bg-indigo-50 text-indigo-950">語文領域</th>
              <th colspan="1" class="${A} text-center border-b border-r border-slate-400 bg-violet-50 text-violet-950">數學</th>
              <th colspan="4" class="${A} text-center border-b border-r border-amber-300 bg-amber-100/80 text-amber-950">社會領域（地/歷/公 ➔ 社平）</th>
              <th colspan="${u?4:g.length||1}" class="${A} text-center border-b border-r border-cyan-300 bg-cyan-100/80 text-cyan-950">自然領域${u?"（理3/地2/生1 ➔ 自平）":""}</th>
              <th colspan="${r?6:3}" class="${A} text-center border-b border-slate-400 bg-slate-100 text-slate-900">總計評定${r?"與序位":""}</th>
            </tr>
            <tr class="bg-slate-100 text-slate-700 font-bold">
              <th class="${A} text-center border-b-2 border-r border-slate-300 w-[30px]">座號</th>
              <th class="${A} text-left border-b-2 border-r border-slate-400 w-[56px]">姓名</th>
              ${p.map(M=>`<th class="${A} text-center border-b-2 border-r ${["英文","英語","數學"].includes(M)?"border-r-slate-400":"border-slate-200"} ${["地理","歷史","公民"].includes(M)?"bg-amber-50 text-amber-950":""}">${_(M)}</th>`).join("")}
              <th class="${A} text-center border-b-2 border-r border-amber-300 bg-amber-100/70 text-amber-950">社平</th>
              ${g.map(M=>`<th class="${A} text-center border-b-2 border-r border-slate-200 bg-cyan-50 text-cyan-950">${_(M)}</th>`).join("")}
              ${u?`<th class="${A} text-center border-b-2 border-r border-cyan-300 bg-cyan-100/70 text-cyan-950">自平</th>`:""}
              <th class="${A} text-center border-b-2 border-r border-slate-200">總分</th>
              <th class="${A} text-center border-b-2 border-r border-slate-200">平均</th>
              <th class="${A} text-center border-b-2 border-r border-slate-300">等第</th>
              ${r?`
                <th class="${A} text-center border-b-2 border-r border-slate-200">班排</th>
                <th class="${A} text-center border-b-2 border-r border-slate-200">校排</th>
                <th class="${A} text-center border-b-2 border-slate-300">PR</th>
              `:""}
            </tr>
          </thead>
          <tbody>
            ${V}
          </tbody>
          ${U}
        </table>
      </div>

      <!-- 3. 底部公式說明與導師簽章欄 -->
      ${c?`
        <div class="mt-1.5 pt-1 border-t border-slate-300 flex flex-wrap justify-between items-center gap-3 text-[9.5px] text-slate-600">
          <div class="space-y-0.5">
            <div>📌 <b>計分與年標說明</b>：${_(e?.calculationNote||"社會採地理、歷史、公民平均；各科折算依評量規則計算。")}（年標母體：${_(C)}）</div>
            <div>※ 紅字表示未達 60 分及格基準；「-」為學中/特教免測未計分項目，「缺」為缺考未登錄。</div>
          </div>
          <div class="flex items-center text-[10.5px] text-slate-800 whitespace-nowrap">
            <span>導師簽章：<span class="inline-block border-b border-slate-700 w-28"></span></span>
          </div>
        </div>
      `:""}
    </div>
  `}function vd(e,t,s,n){let i="landscape",o="seatNo",a=!0,r=!0,l=!0;const c=document.createElement("div");c.id="class-a3-modal-wrapper",c.className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-2 sm:p-4 backdrop-blur-sm print:hidden";function d(){const h=md(e,t,s,n,{orientation:i,sortBy:o,includeRank:a,includeBenchmarks:r,includeFooterNote:l,printDate:Ao()}),f=i==="landscape";c.innerHTML=`
      <div class="bg-white w-full max-w-[96vw] max-h-[96vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200">
        <!-- 頂部控制列 -->
        <div class="px-5 py-3.5 bg-slate-900 text-white flex flex-wrap justify-between items-center gap-3">
          <div class="flex items-center gap-2.5">
            <span class="text-xl">🗞️</span>
            <div>
              <h3 class="font-bold text-sm sm:text-base leading-tight">整班定期評量成績總表（A3 單張列印）</h3>
              <p class="text-slate-400 text-xs mt-0.5">
                【${_(e?.className||t)}】${_(e?.academicYear||"")} ${_(e?.semester||"")} ${_(e?.examName||"")} ｜ 全班 ${n.length} 人濃縮於 1 張 A3
              </p>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <button id="btn-a3-do-print" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs sm:text-sm font-bold shadow flex items-center gap-1.5 transition">
              <span>🖨️</span>
              <span>立即列印整班（1 張 A3 ${f?"橫式":"直式"}）</span>
            </button>
            <button id="btn-a3-close" class="p-2 text-slate-400 hover:text-white rounded-lg transition text-lg leading-none" aria-label="關閉">✕</button>
          </div>
        </div>

        <!-- 選項列 -->
        <div class="px-5 py-2.5 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-700">
          <div class="flex flex-wrap items-center gap-4">
            <label class="flex items-center gap-1.5 cursor-pointer font-medium hover:text-slate-900">
              <input type="checkbox" id="chk-a3-rank" ${a?"checked":""} class="rounded text-indigo-600 focus:ring-indigo-500">
              <span>顯示班排 / 校排 / PR</span>
            </label>
            <label class="flex items-center gap-1.5 cursor-pointer font-medium hover:text-slate-900">
              <input type="checkbox" id="chk-a3-benchmarks" ${r?"checked":""} class="rounded text-indigo-600 focus:ring-indigo-500">
              <span>顯示六大指標基準列</span>
            </label>
            <label class="flex items-center gap-1.5 cursor-pointer font-medium hover:text-slate-900">
              <input type="checkbox" id="chk-a3-footer" ${l?"checked":""} class="rounded text-indigo-600 focus:ring-indigo-500">
              <span>顯示公式註記與導師簽章</span>
            </label>
          </div>

          <div class="flex flex-wrap items-center gap-2.5">
            <div class="flex items-center bg-white border border-slate-300 rounded-lg p-0.5 shadow-2xs">
              <button type="button" id="btn-a3-sort-seat" class="px-2.5 py-1 rounded text-xs font-semibold ${o==="seatNo"?"bg-slate-800 text-white":"text-slate-600 hover:bg-slate-50"}">
                依座號排序
              </button>
              <button type="button" id="btn-a3-sort-rank" class="px-2.5 py-1 rounded text-xs font-semibold ${o==="rank"?"bg-slate-800 text-white":"text-slate-600 hover:bg-slate-50"}">
                依名次排序
              </button>
            </div>

            <div class="flex items-center bg-white border border-slate-300 rounded-lg p-0.5 shadow-2xs">
              <button type="button" id="btn-a3-landscape" class="px-2.5 py-1 rounded text-xs font-semibold ${f?"bg-indigo-700 text-white":"text-slate-600 hover:bg-slate-50"}">
                A3 橫式（推薦）
              </button>
              <button type="button" id="btn-a3-portrait" class="px-2.5 py-1 rounded text-xs font-semibold ${f?"text-slate-600 hover:bg-slate-50":"bg-indigo-700 text-white"}">
                A3 直式
              </button>
            </div>
          </div>
        </div>

        <!-- A3 模擬紙張預覽 -->
        <div class="flex-1 overflow-auto p-3 sm:p-5 bg-slate-200/80">
          <div class="bg-white shadow-xl rounded-md border border-slate-300 p-4 text-slate-900 mx-auto ${f?"w-full max-w-[396mm] min-w-[980px]":"w-full max-w-[280mm] min-w-[780px]"}">
            ${h}
          </div>
        </div>

        <!-- 底部提示 -->
        <div class="px-5 py-2 bg-slate-50 border-t border-slate-200 text-slate-500 text-[11px] flex flex-wrap justify-between items-center gap-2">
          <span>💡 提示：點擊「立即列印整班」時，瀏覽器將自動套用 <b>A3 ${f?"橫向":"直向"}</b> 單頁格式；若列印預覽顯示「預設邊界」，整班成績即可完整印於同一張 A3 紙張。</span>
          <span class="font-mono text-slate-400">大溪國中成績查詢系統・A3 整班總表模組</span>
        </div>
      </div>
    `,document.getElementById("btn-a3-close")?.addEventListener("click",()=>c.remove()),document.getElementById("chk-a3-rank")?.addEventListener("change",u=>{a=u.target.checked,d()}),document.getElementById("chk-a3-benchmarks")?.addEventListener("change",u=>{r=u.target.checked,d()}),document.getElementById("chk-a3-footer")?.addEventListener("change",u=>{l=u.target.checked,d()}),document.getElementById("btn-a3-sort-seat")?.addEventListener("click",()=>{o="seatNo",d()}),document.getElementById("btn-a3-sort-rank")?.addEventListener("click",()=>{o="rank",d()}),document.getElementById("btn-a3-landscape")?.addEventListener("click",()=>{i="landscape",d()}),document.getElementById("btn-a3-portrait")?.addEventListener("click",()=>{i="portrait",d()}),document.getElementById("btn-a3-do-print")?.addEventListener("click",()=>{yd(h,i)})}document.body.appendChild(c),d()}function yd(e,t){let s=document.getElementById("print-class-a3-container");s||(s=document.createElement("div"),s.id="print-class-a3-container",document.body.appendChild(s)),s.innerHTML=e;let n=document.getElementById("dynamic-a3-page-style");n||(n=document.createElement("style"),n.id="dynamic-a3-page-style",document.head.appendChild(n)),n.textContent=`@page { size: A3 ${t==="portrait"?"portrait":"landscape"}; margin: 7mm 8mm; }`,document.body.classList.add("printing-class-a3");let i=!1;const o=()=>{i||(i=!0,document.body.classList.remove("printing-class-a3"),s&&(s.innerHTML=""),n&&n.remove())};window.addEventListener("afterprint",o,{once:!0}),setTimeout(()=>{window.print(),setTimeout(o,1200)},200)}const Lo=Object.freeze([{label:"100 分",min:100,max:100},...Array.from({length:10},(e,t)=>{const s=90-t*10;return{label:`${s}～${s+9} 分`,min:s,max:s+10}})].map(Object.freeze));function wd(e,t){return t.map(s=>{const n=Lo.map(c=>({...c,count:0})),i=[];let o=0,a=0;for(const c of e){const d=(c.assessmentScores??c.scores)?.[s];if(d==null||d==="")o++;else if(typeof d!="number"||!Number.isFinite(d)||d<0||d>100)a++;else{i.push(d);const h=d===100?0:10-Math.floor(d/10);n[h].count++}}const r=i.length,l=i.filter(c=>c>=60).length;return{subject:s,bands:n,validCount:r,unassessedCount:o,invalidCount:a,passCount:l,average:r?i.reduce((c,d)=>c+d,0)/r:null,highest:r?Math.max(...i):null,lowest:r?Math.min(...i):null,passRate:r?l/r*100:null}})}const Ue=e=>e===null?"—":Number(e.toFixed(2)).toString(),Ts=e=>e===null?"—":`${Number(e.toFixed(1))}%`;function _d(e,t,s,n={}){const i=wd(t,s),o=i.some(l=>l.invalidCount>0);e.innerHTML=`
    <div class="score-analysis-heading">
      <div>
        <p class="score-analysis-eyebrow">段考統計・全班 ${t.length} 人</p>
        <h3 id="score-analysis-title">各科分數區間分析</h3>
        <p>查看各分數區間人數與各科表現。本區統計完整班級，不受下方名冊搜尋影響。</p>
      </div>
      ${s.length?`<label class="score-subject-picker" for="score-distribution-subject">查看科目
        <select id="score-distribution-subject">${s.map((l,c)=>`<option value="${c}" ${l===n.selectedSubject?"selected":""}>${_(l)}</option>`).join("")}</select>
      </label>`:""}
    </div>
    <div id="score-distribution-detail" aria-live="polite"></div>
    <div class="score-matrix-heading"><h4>各科區間人數總表</h4><span>單位：人；表格可左右滑動</span></div>
    <div class="score-matrix-scroll" tabindex="0" role="region" aria-label="各科區間人數總表，可左右捲動">
      <table class="score-matrix">
        <caption class="sr-only">本次段考各科分數區間人數、有效人數、未評量人數、平均與及格率</caption>
        <thead><tr><th scope="col">科目</th>${Lo.map(l=>`<th scope="col">${l.label}</th>`).join("")}<th scope="col">有效人數</th><th scope="col">未評量</th>${o?'<th scope="col">待確認</th>':""}<th scope="col">平均</th><th scope="col">及格率</th></tr></thead>
        <tbody>${i.map(l=>`<tr data-subject="${_(l.subject)}">
          <th scope="row">${_(l.subject)}</th>
          ${l.bands.map((c,d)=>`<td data-band="${d}" data-count="${c.count}" class="${c.count?"score-count-present":"score-count-empty"}">${c.count}</td>`).join("")}
          <td data-stat="valid">${l.validCount}</td><td data-stat="unassessed">${l.unassessedCount}</td>${o?`<td data-stat="invalid">${l.invalidCount}</td>`:""}<td>${Ue(l.average)}</td><td>${Ts(l.passRate)}</td>
        </tr>`).join("")}</tbody>
      </table>
    </div>
    <p class="score-analysis-footnote">100 分單獨計數，其餘每 10 分一區；例如「90～99 分」含 90 分以上、未滿 100 分的小數成績。0 分計入統計；未評量${o?"及待確認資料":""}不列入平均與及格率，及格基準為 60 分。</p>
  `;function a(l){const c=i[l],d=e.querySelector("#score-distribution-detail");if(!c){d.innerHTML='<p class="score-analysis-empty">本次段考尚無可分析科目。</p>';return}d.innerHTML=`
      <div class="score-subject-summary">
        <div><span>有效成績／未評量</span><strong>${c.validCount}<small> 人 ／ ${c.unassessedCount} 人</small></strong></div>
        <div><span>${_(c.subject)}平均</span><strong>${Ue(c.average)}<small> 分</small></strong></div>
        <div><span>最高／最低</span><strong>${Ue(c.highest)}<small> ／ ${Ue(c.lowest)} 分</small></strong></div>
        <div><span>及格率</span><strong>${Ts(c.passRate)}</strong></div>
      </div>
      ${c.invalidCount?`<p class="score-analysis-empty">本科技分另有 ${c.invalidCount} 筆資料待確認，請洽註冊組。</p>`:""}
      ${c.validCount?"":'<p class="score-analysis-empty">本科目前尚無有效成績，區間人數均為 0。</p>'}
      <ol class="score-band-chart" aria-label="${_(c.subject)}各分數區間人數">
        ${c.bands.map(h=>{const f=c.validCount?h.count/c.validCount*100:0;return`<li><span class="score-band-label">${h.label}</span><span class="score-band-track" aria-hidden="true"><span style="width:${f}%"></span></span><span class="score-band-count">${h.count} 人</span><span class="score-band-percent">${Ts(f)}</span></li>`}).join("")}
      </ol>
    `}const r=Math.max(0,s.indexOf(n.selectedSubject));a(r),e.querySelector("#score-distribution-subject")?.addEventListener("change",l=>{const c=Number(l.target.value);a(c),n.onSubjectChange?.(s[c])})}function Mo(e,t={}){const{title:s="班級",isGradeWide:n=!1,examList:i=[],studentResults:o=[],onPrint:a=null}=t;let r="rankAvg",l=!0,c="",d="all";function h(){let u=o.slice();const b=(c||"").trim().toLowerCase();if(b)if(/^\d{1,2}$/.test(b)){const p=Number(b);u=u.filter(g=>Number(g.seatNo)===p)}else/^\d{3,}$/.test(b)?u=u.filter(p=>p.studentId&&String(p.studentId).toLowerCase().includes(b)||String(p.seatNo)===b):u=u.filter(p=>p.name&&p.name.toLowerCase().includes(b)||p.className&&p.className.toLowerCase().includes(b)||p.studentId&&String(p.studentId).toLowerCase().includes(b)||`${p.seatNo}號`===b);return u.sort((p,g)=>{if(r==="rankAvg")return p.rankAvg===null?1:g.rankAvg===null?-1:l?p.rankAvg-g.rankAvg:g.rankAvg-p.rankAvg;if(r==="seatNo")return p.className!==g.className?p.className.localeCompare(g.className,"zh-Hant"):l?p.seatNo-g.seatNo:g.seatNo-p.seatNo;if(r==="className")return p.className!==g.className?l?p.className.localeCompare(g.className,"zh-Hant"):g.className.localeCompare(p.className,"zh-Hant"):p.seatNo-g.seatNo;if(r==="latestRank"){const x=i.length?i[i.length-1].examKey:"",m=p.examRanks?.[x],S=g.examRanks?.[x];return m==null?1:S==null?-1:l?m-S:S-m}return 0}),u}function f(){const u=i.filter(y=>d==="all"?!0:d==="7"?y.label.startsWith("7"):d==="8"?y.label.startsWith("8"):d==="9"?y.label.startsWith("9"):!0),b=h(),p=o.length,g=o.filter(y=>y.rankAvg!==null).length,x=o.length&&o[0].rankAvg!==null?o[0].rankAvg:"-",m=i.some(y=>y.label.startsWith("7")),S=i.some(y=>y.label.startsWith("8")),k=i.some(y=>y.label.startsWith("9")),w=y=>y.length?y.map(v=>{const C=u.map(A=>{const O=v.examRanks?.[A.examKey];if(O==null)return'<td class="px-2 py-2 text-center text-xs text-slate-300 font-mono">-</td>';let V="text-slate-700";return O<=5?V="bg-amber-100 text-amber-950 font-black border border-amber-300 rounded px-1.5 py-0.5 shadow-2xs":O<=20?V="bg-blue-50 text-blue-900 font-bold border border-blue-200 rounded px-1.5 py-0.5":O<=50&&(V="bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200 rounded px-1 py-0.5"),`
          <td class="px-2 py-2 text-center text-xs font-mono font-medium">
            <span class="${V}">${O}</span>
          </td>
        `}).join("");let P=`<span class="font-mono text-sm font-bold text-slate-600">${v.overallRank}</span>`;v.overallRank===1?P='<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-950 font-black text-xs border border-amber-300 shadow-xs">🥇 1</span>':v.overallRank===2?P='<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-900 font-black text-xs border border-slate-300 shadow-xs">🥈 2</span>':v.overallRank===3?P='<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-900 font-black text-xs border border-amber-200 shadow-xs">🥉 3</span>':typeof v.overallRank=="number"&&v.overallRank<=10&&(P=`<span class="inline-block px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-900 font-bold text-xs border border-indigo-200">${v.overallRank}</span>`);let T='<span class="text-slate-300 text-xs">-</span>';if(i.length>=2&&v.rankAvg!==null){const A=i[i.length-1].examKey,O=v.examRanks?.[A];if(O!=null){const V=v.rankAvg-O;V>=15?T='<span class="inline-flex items-center text-emerald-700 font-bold text-xs bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200" title="最新段考優於歷史平均 15 名以上">↗ 大幅進步</span>':V>=5?T='<span class="inline-flex items-center text-emerald-600 font-semibold text-xs" title="最新段考有所進步">↗ 成長中</span>':V<=-15?T='<span class="inline-flex items-center text-rose-700 font-bold text-xs bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200" title="最新段考落後歷史平均 15 名以上">↘ 需關懷</span>':V<=-5?T='<span class="inline-flex items-center text-amber-700 text-xs" title="最新段考有些微波動">↘ 略退步</span>':T='<span class="inline-flex items-center text-slate-500 text-xs">→ 穩定</span>'}}return`
        <tr class="group hover:bg-slate-50/90 transition border-b border-slate-100">
          <td class="roster-sticky-col-1 bg-white group-hover:bg-slate-50 text-center px-2 py-2 border-r border-slate-200">
            ${P}
          </td>
          ${n?`
            <td class="px-2.5 py-2 text-center text-xs font-semibold text-indigo-900 bg-indigo-50/40 border-r border-slate-200 whitespace-nowrap">
              ${_(v.className)}
            </td>
          `:""}
          <td class="${n?"":"roster-sticky-col-2"} bg-white group-hover:bg-slate-50 text-center font-mono font-bold text-slate-800 border-r border-slate-200 px-2 py-2 text-xs sm:text-sm">
            ${v.seatNo}
          </td>
          <td class="${n?"":"roster-sticky-col-3"} bg-white group-hover:bg-slate-50 font-medium text-slate-900 border-r border-slate-300 roster-sticky-shadow px-3 py-2 whitespace-nowrap text-xs sm:text-sm">
            <span>${_(v.name)}</span>
          </td>
          ${C}
          <td class="px-2.5 py-2 text-center text-xs font-mono text-slate-500 border-l border-slate-200 bg-slate-50/30">
            ${v.validCount} / ${v.totalExams}
          </td>
          <!-- 校排加總 -->
          <td class="px-3 py-2 text-center font-mono text-xs sm:text-sm font-bold text-slate-800 bg-amber-50/30 border-l border-amber-200/60">
            ${v.rankSum!==null?v.rankSum:"-"}
          </td>
          <!-- 校排平均 -->
          <td class="px-3 py-2 text-center font-mono text-xs sm:text-sm font-black text-emerald-900 bg-emerald-50/80 border-l border-r border-emerald-300 shadow-2xs">
            ${v.rankAvg!==null?v.rankAvg:"-"}
          </td>
          <!-- 綜合排名 -->
          <td class="px-3 py-2 text-center text-xs font-bold text-slate-700 bg-slate-50/50 border-r border-slate-200">
            ${typeof v.overallRank=="number"?`第 ${v.overallRank} 名`:"-"}
          </td>
          <!-- 歷屆走勢 -->
          <td class="px-2.5 py-2 text-center whitespace-nowrap">
            ${T}
          </td>
        </tr>
      `}).join(""):`
          <tr>
            <td colspan="${4+(n?1:0)+u.length+4}" class="py-10 text-center text-slate-400 text-sm">
              查無符合「<b class="text-slate-600">${_(c)}</b>」的座號或學生姓名
            </td>
          </tr>
        `,$=w(b);e.innerHTML=`
      <!-- 頂部資訊與控制列 -->
      <div class="cohort-ranks-wrapper mb-6">
        <!-- 核心統計指標 -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mb-5">
          <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
            <div class="text-[11px] font-semibold text-slate-500 mb-1">參測學生總數</div>
            <div class="flex items-baseline gap-1.5 my-1">
              <span class="text-2xl font-black font-mono text-slate-900">${p}</span>
              <span class="text-xs text-slate-500">位學生</span>
            </div>
            <div class="text-[11px] text-slate-400">具備歷次成績：${g} 人</div>
          </div>

          <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
            <div class="text-[11px] font-semibold text-slate-500 mb-1">定期評量考次跨度</div>
            <div class="flex items-baseline gap-1.5 my-1">
              <span class="text-2xl font-black font-mono text-indigo-700">${i.length}</span>
              <span class="text-xs text-slate-500">場考次</span>
            </div>
            <div class="text-[11px] text-slate-400">跨越國一至最新段考</div>
          </div>

          <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
            <div class="text-[11px] font-semibold text-slate-500 mb-1">最佳校排平均</div>
            <div class="flex items-baseline gap-1.5 my-1">
              <span class="text-2xl font-black font-mono text-amber-800">${x}</span>
              <span class="text-xs text-slate-500">名</span>
            </div>
            <div class="text-[11px] text-slate-400">歷屆綜合表現最佳</div>
          </div>

          <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
            <div class="text-[11px] font-semibold text-slate-500 mb-1">計算指標說明</div>
            <div class="text-xs font-medium text-emerald-800 mt-1.5">
              校排平均 ＝ 校排加總 ÷ 應考次數
            </div>
            <div class="text-[11px] text-slate-400 mt-0.5">平均名次越小代表長期越領先</div>
          </div>
        </div>

        <!-- 表格工具列 -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="p-4 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-3.5">
            <div class="flex items-center gap-2.5 flex-wrap">
              <h3 class="font-bold text-slate-800 text-sm sm:text-base flex items-center gap-1.5">
                <span>🏆</span>
                <span>${_(s)} 歷屆校排綜合追蹤大榜</span>
              </h3>
              <span id="cohort-count-badge" class="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">
                共 ${b.length} 筆
              </span>
            </div>

            <!-- 控制群組 -->
            <div class="flex items-center gap-2.5 flex-wrap w-full md:w-auto">
              <!-- 年級考次篩選 -->
              ${m&&S?`
                <div class="inline-flex rounded-lg border border-slate-300 bg-white p-0.5 text-xs font-medium text-slate-700 shadow-2xs">
                  <button type="button" class="btn-filter-grade px-2.5 py-1 rounded-md transition ${d==="all"?"bg-slate-800 text-white font-bold":"hover:bg-slate-100"}" data-filter="all">全部考次</button>
                  <button type="button" class="btn-filter-grade px-2.5 py-1 rounded-md transition ${d==="7"?"bg-slate-800 text-white font-bold":"hover:bg-slate-100"}" data-filter="7">七年級</button>
                  <button type="button" class="btn-filter-grade px-2.5 py-1 rounded-md transition ${d==="8"?"bg-slate-800 text-white font-bold":"hover:bg-slate-100"}" data-filter="8">八年級</button>
                  ${k?`<button type="button" class="btn-filter-grade px-2.5 py-1 rounded-md transition ${d==="9"?"bg-slate-800 text-white font-bold":"hover:bg-slate-100"}" data-filter="9">九年級</button>`:""}
                </div>
              `:""}

              <!-- 排序切換鈕 -->
              <div class="inline-flex rounded-lg border border-slate-300 bg-white p-0.5 text-xs font-medium text-slate-700 shadow-2xs">
                <button type="button" id="btn-sort-rank" class="px-2.5 py-1 rounded-md transition ${r==="rankAvg"?"bg-emerald-700 text-white font-bold":"hover:bg-slate-100"}" title="依校排平均排序">🏆 綜合名次</button>
                <button type="button" id="btn-sort-seat" class="px-2.5 py-1 rounded-md transition ${r==="seatNo"?"bg-emerald-700 text-white font-bold":"hover:bg-slate-100"}" title="依座號排序">🔢 座號排序</button>
                <button type="button" id="btn-sort-latest" class="px-2.5 py-1 rounded-md transition ${r==="latestRank"?"bg-emerald-700 text-white font-bold":"hover:bg-slate-100"}" title="依最新段考校排排序">🚀 最新校排</button>
              </div>

              <!-- 搜尋框 -->
              <div class="w-full sm:w-44">
                <input type="search" id="cohort-search-input" value="${_(c)}" placeholder="🔍 輸入座號(如 5)或姓名..." class="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none" autocomplete="off" />
              </div>

              <!-- 列印與匯出按鈕 -->
              <button type="button" id="btn-cohort-print" class="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-lg text-xs font-semibold shadow-2xs transition inline-flex items-center gap-1" title="列印歷屆校排總表">
                <span>🖨️</span>
                <span>列印</span>
              </button>
              <button type="button" id="btn-cohort-export" class="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-lg text-xs font-semibold shadow-2xs transition inline-flex items-center gap-1" title="匯出 CSV 檔">
                <span>📥</span>
                <span>匯出 CSV</span>
              </button>
            </div>
          </div>

          <!-- 說明列 -->
          <div class="px-6 py-2 bg-amber-50/50 border-b border-amber-200/60 text-xs text-amber-900 flex flex-wrap items-center justify-between gap-2">
            <span class="inline-flex items-center gap-1.5">
              <span>💡</span>
              <span><b>各考次數值為該次之真實校排</b>。表格右側<b>【校排加總】</b>為歷次校排總和，<b>【校排平均】</b>為加總除以參測次數，並已依<b>校排平均由小至大進行綜合排名</b>。</span>
            </span>
            <span class="text-amber-800 font-medium">※ 特教生、體育班依教育部分類原則計算校排常模</span>
          </div>

          <!-- 大榜表格 -->
          <div class="roster-table-container overflow-x-auto" tabindex="0" role="region" aria-label="歷屆校排綜合追蹤名冊，可上下與左右捲動">
            <table class="roster-table cohort-roster-table w-full text-left text-sm text-slate-700 border-collapse">
              <thead class="text-slate-700 text-xs font-semibold">
                <!-- 第一層表頭 -->
                <tr class="text-xs font-bold border-b border-slate-200">
                  <th class="roster-sticky-header-1 bg-slate-100 text-slate-800 px-2 py-2 text-center border-r border-slate-200 w-[56px]">綜合名次</th>
                  ${n?'<th class="bg-indigo-50 text-indigo-900 px-2.5 py-2 text-center border-r border-slate-200 w-[70px]">班級</th>':""}
                  <th class="${n?"":"roster-sticky-header-2"} bg-slate-100 text-slate-700 px-2 py-2 text-center border-r border-slate-200 w-[42px]">座號</th>
                  <th class="${n?"":"roster-sticky-header-3"} bg-slate-100 text-slate-800 px-3 py-2 text-left border-r border-slate-300 roster-sticky-shadow w-[78px]">姓名</th>
                  <th colspan="${u.length||1}" class="bg-indigo-50 text-indigo-950 px-2 py-2 text-center border-r border-indigo-200">
                    歷次定期評量真實校排 (入學第1次 ➔ 最新評量)
                  </th>
                  <th class="bg-slate-100 text-slate-600 px-2 py-2 text-center border-r border-slate-200 w-[64px]">參測次數</th>
                  <th class="bg-amber-100 text-amber-950 px-3 py-2 text-center border-r border-amber-200 w-[76px]">校排加總</th>
                  <th class="bg-emerald-100 text-emerald-950 px-3 py-2 text-center border-r border-emerald-300 w-[84px] font-black">校排平均</th>
                  <th class="bg-slate-100 text-slate-800 px-3 py-2 text-center border-r border-slate-200 w-[74px]">綜合排名</th>
                  <th class="bg-slate-100 text-slate-600 px-2.5 py-2 text-center w-[74px]">歷屆走向</th>
                </tr>
                <!-- 第二層考次細目 -->
                <tr class="bg-slate-50 text-slate-600 text-xs font-semibold border-b border-slate-200">
                  <th class="roster-sticky-header-1 bg-slate-50 text-center border-r border-slate-200 py-1.5">名次</th>
                  ${n?'<th class="bg-slate-50 text-center border-r border-slate-200 py-1.5">班級</th>':""}
                  <th class="${n?"":"roster-sticky-header-2"} bg-slate-50 text-center border-r border-slate-200 py-1.5">座號</th>
                  <th class="${n?"":"roster-sticky-header-3"} bg-slate-50 text-left border-r border-slate-300 roster-sticky-shadow py-1.5 px-3">姓名</th>
                  ${u.map(y=>`
                    <th class="px-2 py-1.5 text-center font-mono text-xs w-[54px] bg-indigo-50 text-indigo-900 border-r border-slate-200" title="${_(y.academicYear)} ${_(y.semester)} ${_(y.examName)}">
                      ${_(y.label)}
                    </th>
                  `).join("")}
                  <th class="bg-slate-50 py-1.5 text-center font-mono border-r border-slate-200">次數</th>
                  <th class="py-1.5 text-center font-mono font-bold text-amber-950 bg-amber-50 border-r border-amber-200">總和</th>
                  <th class="py-1.5 text-center font-mono font-black text-emerald-900 bg-emerald-50 border-r border-emerald-300">平均</th>
                  <th class="bg-slate-50 py-1.5 text-center font-bold border-r border-slate-200">總排</th>
                  <th class="bg-slate-50 py-1.5 text-center">趨勢</th>
                </tr>
              </thead>
              <tbody id="cohort-tbody">
                ${$}
              </tbody>
            </table>
          </div>

          <div class="px-6 py-2.5 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex flex-wrap justify-between items-center gap-2">
            <span>📌 說明：各次段考真實校排由該次全體普通班/體育班常模精算；若學生當次未就讀、缺考或免測則以「-」標示。</span>
            <span class="font-mono text-slate-400">大溪國中教務處註冊組・歷屆學習歷程分析</span>
          </div>
        </div>
      </div>
    `,requestAnimationFrame(()=>{const y=e.querySelector(".roster-table"),v=y?.querySelector("thead tr:first-child");if(y&&v){const C=Math.round(v.getBoundingClientRect().height);C>0&&y.style.setProperty("--roster-head-row1-h",`${C}px`)}}),e.querySelector("#btn-sort-rank")?.addEventListener("click",()=>{r==="rankAvg"?l=!l:(r="rankAvg",l=!0),f()}),e.querySelector("#btn-sort-seat")?.addEventListener("click",()=>{r==="seatNo"?l=!l:(r="seatNo",l=!0),f()}),e.querySelector("#btn-sort-latest")?.addEventListener("click",()=>{r==="latestRank"?l=!l:(r="latestRank",l=!0),f()}),e.querySelectorAll(".btn-filter-grade").forEach(y=>{y.addEventListener("click",v=>{d=v.currentTarget.getAttribute("data-filter")||"all",f()})}),e.querySelector("#cohort-search-input")?.addEventListener("input",y=>{c=y.target.value;const v=h(),C=e.querySelector("#cohort-tbody"),P=e.querySelector("#cohort-count-badge");C&&(C.innerHTML=w(v)),P&&(P.textContent=`共 ${v.length} 筆`)}),e.querySelector("#btn-cohort-print")?.addEventListener("click",()=>{a?a():window.print()}),e.querySelector("#btn-cohort-export")?.addEventListener("click",()=>{kd(s,u,h(),n)})}f()}function kd(e,t,s,n){const i=["綜合排名"];n&&i.push("班級"),i.push("座號","姓名"),t.forEach(c=>i.push(c.label)),i.push("參測次數","校排加總","校排平均","總排名");const o=[i.join(",")];s.forEach(c=>{const d=[c.overallRank];n&&d.push(`"${c.className}"`),d.push(c.seatNo,`"${c.name}"`),t.forEach(h=>{const f=c.examRanks?.[h.examKey];d.push(f??"")}),d.push(`"${c.validCount}/${c.totalExams}"`,c.rankSum!==null?c.rankSum:"",c.rankAvg!==null?c.rankAvg:"",c.overallRank),o.push(d.join(","))});const a=new Blob(["\uFEFF"+o.join(`\r
`)],{type:"text/csv;charset=utf-8;"}),r=URL.createObjectURL(a),l=document.createElement("a");l.href=r,l.download=`${e}_歷屆校排綜合追蹤表_${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(l),l.click(),document.body.removeChild(l),URL.revokeObjectURL(r)}function Sd(e){if(!e||!e.length)return{examList:[],studentResults:[]};const t=e.map(a=>{const r=(a.semester||"").includes("1")?"上":"下",l=(a.examName||"").match(/\d+/),c=l?l[0]:"1",h=`${(a.gradeLevelLabel||"").includes("七")?"7":(a.gradeLevelLabel||"").includes("八")?"8":"9"}${r}-${c}`;return{examKey:a.examKey,label:h,academicYear:a.academicYear,semester:a.semester,examName:a.examName,gradeLevelLabel:a.gradeLevelLabel}}),s=e[e.length-1],i=(s.students||[]).map(a=>{let r=0,l=0;const c={};e.forEach(h=>{const f=h.students.find(b=>a.studentId&&b.studentId?b.studentId===a.studentId:!a.studentId&&!b.studentId?b.seatNo===a.seatNo&&b.name===a.name:b.name===a.name&&b.seatNo===a.seatNo),u=f&&typeof f.schoolRank=="number"?f.schoolRank:null;c[h.examKey]=u,u!==null&&(r+=u,l++)});const d=l>0?Number((r/l).toFixed(2)):null;return{studentId:a.studentId,name:a.name,className:a.className||s.className,seatNo:a.seatNo,identity:a.identity,examRanks:c,validCount:l,totalExams:e.length,rankSum:l>0?r:null,rankAvg:d}});i.sort((a,r)=>a.rankAvg===null?1:r.rankAvg===null?-1:a.rankAvg-r.rankAvg);let o=1;return i.forEach((a,r)=>{a.rankAvg===null?a.overallRank="-":(r>0&&i[r-1].rankAvg===a.rankAvg?a.overallRank=i[r-1].overallRank:a.overallRank=o,o++)}),{examList:t,studentResults:i}}function $d(e,t){const s=new Set;if((e||[]).forEach(r=>{const l=Us(r,t);l&&s.add(l)}),s.size===0){const r=String(t||"").trim().match(/^([789])/);r&&s.add(Number(r[1]))}const n=[...s].sort((r,l)=>r-l),i={7:"國一",8:"國二",9:"國三"},o=(e||[]).length;return n.length?`${n.length===1?i[n[0]]:`${i[n[0]]}至${i[n[n.length-1]]}`}共 ${o} 場段考`:`共 ${o} 場段考`}async function pn(e,t,s={}){const n=t.role==="admin"&&!!s.className,i=n?s.className:t.assignedClass;e.innerHTML=`
    <div class="flex items-center justify-center py-20 text-slate-500">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mr-3"></div>
      <span>正在從雲端試算表讀取【${_(i||"負責班級")}】成績資料...</span>
    </div>
  `;const o=!!s.forceRefresh,a=n?await tt("getAdminClassData",{className:i},{forceRefresh:o}):await tt("getTeacherClassData",{teacherAccount:t.account,className:i},{forceRefresh:o});if(!a.success){e.innerHTML=`
      <div class="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 text-center max-w-lg mx-auto mt-12">
        <div class="w-16 h-16 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto text-2xl mb-4">⚠️</div>
        <h3 class="text-xl font-bold text-slate-800 mb-2">無法載入班級成績</h3>
        <p class="text-slate-600 mb-6 text-sm">${_(a.message||"查無此班級之成績紀錄")}</p>
        <button id="btn-teacher-retry" class="px-5 py-2.5 bg-slate-800 text-white rounded-xl text-sm font-medium hover:bg-slate-700">重新整理</button>
      </div>
    `,e.querySelector("#btn-teacher-retry")?.addEventListener("click",()=>{pn(e,t,{...s,forceRefresh:!0})});return}const{className:r,exams:l}=a,c=n?a.teacherName||s.teacherName||"":t.displayName||t.account;if(!l||l.length===0){e.innerHTML=`
      <div class="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 text-center max-w-lg mx-auto mt-12">
        <div class="w-16 h-16 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto text-2xl mb-4">📋</div>
        <h3 class="text-xl font-bold text-slate-800 mb-2">目前尚無班級成績資料</h3>
        <p class="text-slate-600 text-sm">【${_(r)}】在試算表成績資料庫中暫無紀錄，請由教務處統一匯入。</p>
      </div>
    `;return}let d="single",h=l.length-1,f="",u="",b=!1;function p(){const g=l[h],x=g.subjects||[],m=g.fiveBenchmarks||{},S=g.gradeDistribution||{},k=g.students||[],w=(D,L)=>{const R=(L||"").trim().toLowerCase();if(!R)return D;if(/^\d{1,2}$/.test(R)){const N=Number(R);return D.filter($t=>Number($t.seatNo)===N)}return/^\d{3,}$/.test(R)?D.filter(N=>N.studentId&&String(N.studentId).toLowerCase().includes(R)||String(N.seatNo)===R):D.filter(N=>N.name&&N.name.toLowerCase().includes(R)||N.studentId&&String(N.studentId).toLowerCase().includes(R)||`${N.seatNo}號`===R)},$=w(k,f),y=k.filter(D=>D.hasScore!==!1),v=y.length?Number((y.reduce((D,L)=>D+(L.rawAverageScore??L.averageScore),0)/y.length).toFixed(1)):0,C=/[九9]/.test(g.gradeSheet||"")||/[九9]/.test(g.gradeLevelLabel||"")||x.includes("地科"),P=C&&k.some(D=>D.scienceAverage!==null&&D.scienceAverage!==void 0),T=x.indexOf("公民"),A=T!==-1?x.slice(0,T+1):x,O=T!==-1?x.slice(T+1):[],V=3+A.length+1+O.length+(P?1:0)+6,W=D=>D.length?D.map(L=>{const R=ut=>{const Rt=L.scores[ut],ae=["英文","英語","數學"].includes(ut);if(Rt==null){const Te=["學中","特教","特教班","秀才"].includes(L.identity);return`<td class="px-1.5 py-2 text-center font-mono text-xs ${ae?"border-r border-slate-200":""} ${["地理","歷史","公民"].includes(ut)?"bg-amber-50/20":["理化","地科","生物"].includes(ut)?"bg-cyan-50/20":""}" title="${Te?"學習中心/特教免測":"缺考/未測驗"}">${Te?'<span class="text-slate-400">-</span>':'<span class="text-amber-700 font-bold">缺</span>'}</td>`}return`
            <td class="px-1.5 py-2 text-center font-mono text-xs sm:text-sm ${ae?"border-r border-slate-200":""} ${["地理","歷史","公民"].includes(ut)?"bg-amber-50/20":["理化","地科","生物"].includes(ut)?"bg-cyan-50/20":""} ${Rt<60?"text-rose-600 font-bold":"text-slate-700"}">
              ${Rt}
            </td>
          `},N=A.map(R).join(""),$t=O.map(R).join(""),xs=`
          <td class="px-1.5 py-2 text-center font-mono text-xs sm:text-sm font-bold text-amber-950 bg-amber-50/60 border-r border-amber-200">
            ${L.socialAverage!==null&&L.socialAverage!==void 0?Number(L.socialAverage).toFixed(1):"-"}
          </td>
        `,ms=P?`
          <td class="px-1.5 py-2 text-center font-mono text-xs sm:text-sm font-bold text-cyan-950 bg-cyan-50/60 border-r border-cyan-200">
            ${L.scienceAverage!==null&&L.scienceAverage!==void 0?Number(L.scienceAverage).toFixed(1):"-"}
          </td>
        `:"",vs=_(L.classRankInterval||(L.classRank?L.classRank+"名":"-")),gn=_(L.schoolRankInterval||(L.schoolRank?L.schoolRank+"名":"-"));let vt='<span class="text-slate-300 text-xs">-</span>';return L.identity==="體育班"?vt='<span class="text-[10px] px-1 py-0.5 rounded bg-blue-100 text-blue-800 font-bold border border-blue-200">體育</span>':L.identity==="學中"?vt='<span class="text-[10px] px-1 py-0.5 rounded bg-amber-100 text-amber-800 font-bold border border-amber-200">學中</span>':L.identity&&L.identity!=="*"&&(vt=`<span class="text-[10px] px-1 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">${_(L.identity)}</span>`),`
          <tr class="group hover:bg-slate-50/90 transition ${L.isFailing?"bg-rose-50/30":""}">
            <td class="roster-sticky-col-1 bg-white group-hover:bg-slate-50 text-center font-mono font-bold text-slate-800 border-r border-slate-200 px-1 py-1.5 text-xs sm:text-sm">${L.seatNo}</td>
            <td class="roster-sticky-col-2 bg-white group-hover:bg-slate-50 font-medium text-slate-900 border-r border-slate-300 roster-sticky-shadow px-2 py-1.5 whitespace-nowrap text-xs sm:text-sm">
              <span>${_(L.name)}</span>
            </td>
            <td class="px-1.5 py-2 text-center border-r border-slate-200">${vt}</td>
            ${N}
            ${xs}
            ${$t}
            ${ms}
            <td class="px-1.5 py-2 text-center font-mono text-xs sm:text-sm font-bold text-slate-800 bg-slate-50/40">
              ${L.totalScore!==null&&L.totalScore!==void 0?L.totalScore:"-"}
            </td>
            <td class="px-1.5 py-2 text-center font-mono text-xs sm:text-sm font-bold ${L.isFailing?"text-rose-600":"text-slate-900"} bg-slate-50/40">
              ${L.averageScore!==null&&L.averageScore!==void 0?L.averageScore:"-"}
            </td>
            <td class="px-1.5 py-2 text-center text-xs">
              ${L.hasScore!==!1&&L.gradeLevel?me(L.gradeLevel):["學中","特教","特教班","秀才"].includes(L.identity)?'<span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-400">免測</span>':'<span class="text-[10px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 font-bold border border-amber-200">缺考</span>'}
            </td>
            <td class="px-1.5 py-2 text-center font-mono text-xs whitespace-nowrap" title="${L.classRank?`班名次：第${L.classRank}名`:""}">
              <div class="font-bold text-slate-800">${vs}</div>
              ${L.classRank?`<div class="text-[10px] text-slate-400 font-normal">第${L.classRank}名</div>`:""}
            </td>
            <td class="px-1.5 py-2 text-center font-mono text-xs whitespace-nowrap border-r border-slate-200" title="${L.schoolRank?`校名次：第${L.schoolRank}名 (PR ${L.schoolPR})`:""}">
              <div class="font-bold text-slate-800">${gn}</div>
              ${L.schoolRank?`<div class="text-[10px] text-slate-400 font-normal">第${L.schoolRank}名 (PR ${L.schoolPR})</div>`:""}
            </td>
            <td class="px-2 py-2 text-center whitespace-nowrap">
              <button class="btn-print-single px-2 py-1 text-xs font-semibold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-300 rounded-lg transition inline-flex items-center gap-0.5 shadow-xs" data-seat="${L.seatNo}" title="預覽或列印 ${L.seatNo}號 ${_(L.name)} 成績單">
                <span>🖨️</span>
                <span>列印</span>
              </button>
            </td>
          </tr>
        `}).join(""):`
          <tr>
            <td colspan="${V}" class="py-10 text-center text-slate-400 text-sm">
              查無符合「<b class="text-slate-600">${_(f)}</b>」的座號或學生姓名
            </td>
          </tr>
        `,U=W($),G=g.benchmarks||{},M=G.cohortLabel||(/(?:^|[^\d])9班|(?:\d09)$/.test(r)?"含體育班":"不含體育班"),F=D=>D==null||isNaN(D)?"-":Number(D).toFixed(2),st=[{label:"班平均",map:G.classAverage,cls:"bg-emerald-50/70 text-emerald-950 font-bold",stickyBg:"bg-emerald-50"},{label:`年平均 (${M})`,map:G.schoolAverage,cls:"bg-slate-50 text-slate-800 font-semibold",stickyBg:"bg-slate-50"},{label:"班高標",map:G.classHigh,cls:"bg-blue-50/70 text-blue-950 font-bold",stickyBg:"bg-blue-50"},{label:`年高標 (${M})`,map:G.schoolHigh,cls:"bg-slate-50 text-slate-800 font-semibold",stickyBg:"bg-slate-50"},{label:"班低標",map:G.classLow,cls:"bg-rose-50/70 text-rose-950 font-bold",stickyBg:"bg-rose-50"},{label:`年低標 (${M})`,map:G.schoolLow,cls:"bg-slate-50 text-slate-800 font-semibold",stickyBg:"bg-slate-50"}],pt=G.classAverage?`
      <tfoot class="border-t-2 border-slate-300 divide-y divide-slate-200">
        ${st.map(D=>`
          <tr class="${D.cls}">
            <td class="roster-sticky-col-1 ${D.stickyBg||"bg-slate-50"} px-2 py-2 text-center text-xs font-mono font-bold text-slate-400 border-r border-slate-200">◆</td>
            <td class="roster-sticky-col-2 ${D.stickyBg||"bg-slate-50"} px-3 py-2 text-xs font-bold border-r border-slate-300 roster-sticky-shadow whitespace-nowrap">${_(D.label)}</td>
            <td class="px-1.5 py-2 text-center text-xs text-slate-400 border-r border-slate-200">基準</td>
            ${A.map(L=>`<td class="px-1.5 py-2 text-center font-mono text-xs ${["英文","英語","數學"].includes(L)?"border-r border-slate-200":""}">${F(D.map?.[L])}</td>`).join("")}
            <td class="px-1.5 py-2 text-center font-mono text-xs font-bold text-amber-950 bg-amber-100/70 border-r border-amber-200">${F(D.map?.社平??D.map?.社會)}</td>
            ${O.map((L,R)=>`<td class="px-1.5 py-2 text-center font-mono text-xs ${R===O.length-1&&!P?"border-r border-slate-200":""}">${F(D.map?.[L])}</td>`).join("")}
            ${P?`<td class="px-1.5 py-2 text-center font-mono text-xs font-bold text-cyan-950 bg-cyan-100/70 border-r border-cyan-200">${F(D.map?.自平??D.map?.自然)}</td>`:""}
            <td class="px-1.5 py-2 text-center font-mono text-xs font-bold text-slate-900 bg-slate-100/60">${F(D.map?.總分)}</td>
            <td class="px-1.5 py-2 text-center font-mono text-xs font-bold text-slate-900 bg-slate-100/60">${F(D.map?.平均)}</td>
            <td colspan="4" class="px-3 py-2 text-center text-xs text-slate-400 font-normal">全班常模基準</td>
          </tr>
        `).join("")}
      </tfoot>
    `:"";e.innerHTML=`
      <!-- 導師專區頂部標題列 -->
      <div class="portal-toolbar flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
        <div>
          <div class="flex items-center gap-2">
            <h2 class="text-2xl font-bold text-slate-900">${_(r)} ${n?"班級成績管理":"導師成績儀表板"}${g&&g.className&&g.className!==r?` <span class="text-base font-normal text-slate-500">（評量時為 ${_(g.className)}）</span>`:""}</h2>
            <span class="bg-emerald-100 text-emerald-800 text-xs px-2.5 py-1 rounded-full font-semibold">${n?"註冊組長・全校檢視":_(t.displayName||t.account)}</span>
          </div>
          <p class="text-slate-500 text-xs mt-1">
            各科段考成績、分數區間分析、歷屆真實校排綜合追蹤與成績單
          </p>
        </div>

        <div class="flex items-center gap-2.5 w-full sm:w-auto flex-wrap">
          <!-- 1人1頁 A4 個人成績單批量列印 -->
          <button id="btn-print-batch-cards" class="flex items-center gap-1.5 px-4 py-2 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-sm font-bold shadow-sm transition">
            <span>📄</span>
            <span>全班成績單（A4）</span>
          </button>

          <!-- 全班成績總表列印（整班一張大張 A3） -->
          <button id="btn-print-class" class="flex items-center gap-1.5 px-3.5 py-2 bg-indigo-700 hover:bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-sm transition" title="預覽並列印整班一張大張 A3 成績總表">
            <span>🗞️</span>
            <span>整班成績單（A3）</span>
          </button>
        </div>
      </div>

      <!-- 導師功能導航與段考選擇整控列 (名冊切換與考次選單緊密相鄰) -->
      <div class="teacher-control-bar bg-white p-2.5 sm:p-3 rounded-2xl border border-slate-200 shadow-xs mb-6 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 print:hidden">
        <!-- 核心視圖切換與考次選單緊密結合 -->
        <div class="flex items-center gap-2 flex-wrap max-w-full min-w-0">
          <!-- 區塊 1：各科段考成績名冊 ＋ 緊鄰的考次選擇器 -->
          <div class="flex flex-wrap sm:flex-nowrap items-center gap-1.5 p-1 rounded-xl transition max-w-full min-w-0 ${d==="single"?"bg-emerald-50/90 border-2 border-emerald-500/60 shadow-2xs":"bg-slate-50 border border-slate-200"}">
            <button type="button" id="tab-btn-single-exam" class="px-3.5 py-2 rounded-lg text-sm font-bold transition flex items-center gap-1.5 ${d==="single"?"bg-emerald-700 text-white shadow-xs":"text-slate-600 hover:text-slate-900"}" aria-pressed="${d==="single"}">
              <span>📋</span>
              <span>各科段考成績名冊</span>
            </button>

            ${d==="single"?`
              <!-- 緊鄰各科段考成績名冊之考次選單與快速切換鍵 -->
              <div class="flex items-center gap-1 sm:pl-1.5 pr-1 sm:border-l sm:border-emerald-300 max-w-full min-w-0 w-full sm:w-auto">
                <span class="text-xs font-bold text-emerald-950 whitespace-nowrap hidden sm:inline">考次：</span>
                <button type="button" id="btn-prev-exam" class="w-7 h-7 shrink-0 flex items-center justify-center rounded-md border border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-100 disabled:opacity-30 disabled:cursor-not-allowed transition text-xs font-bold shadow-2xs" title="看上一場段考" ${h<=0?"disabled":""}>
                  ◀
                </button>
                <select id="teacher-exam-select" class="px-2.5 py-1.5 bg-white border border-emerald-300 rounded-lg text-xs sm:text-sm font-bold text-slate-800 shadow-2xs focus:ring-2 focus:ring-emerald-500 cursor-pointer min-w-0 flex-1 sm:flex-initial max-w-full sm:max-w-[360px]">
                  ${l.map((D,L)=>`
                    <option value="${L}" ${L===h?"selected":""}>
                      ${_(D.academicYear||"")} ${_(D.semester||"")} ${_(D.examName)}${D.gradeLevelLabel?` (${_(D.gradeLevelLabel)})`:""}
                    </option>
                  `).join("")}
                </select>
                <button type="button" id="btn-next-exam" class="w-7 h-7 shrink-0 flex items-center justify-center rounded-md border border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-100 disabled:opacity-30 disabled:cursor-not-allowed transition text-xs font-bold shadow-2xs" title="看下一場段考" ${h>=l.length-1?"disabled":""}>
                  ▶
                </button>
              </div>
            `:""}
          </div>

          <!-- 區塊 2：歷屆校排綜合追蹤 -->
          <button type="button" id="tab-btn-cohort-ranks" class="px-4 py-2.5 rounded-xl text-sm font-bold transition flex items-center gap-1.5 ${d==="cohort"?"bg-emerald-700 text-white shadow-xs border-2 border-emerald-600":"bg-white text-slate-700 hover:bg-slate-100 border border-slate-300"}" aria-pressed="${d==="cohort"}">
            <span>🏆</span>
            <span>歷屆校排綜合追蹤（入學至最新）</span>
          </button>
        </div>

        <!-- 右側當前狀態標籤 -->
        <div class="text-xs flex items-center gap-2 pl-2 text-slate-600">
          ${d==="single"?`
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
              <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>當前考次：<b class="text-slate-800 font-bold">${_(g.academicYear)} ${_(g.semester)} ${_(g.examName)}</b></span>
            </span>
          `:`
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-900">
              <span class="w-2 h-2 rounded-full bg-indigo-500"></span>
              <span>涵蓋歷程：<b class="font-bold">${_($d(l,r))}</b></span>
            </span>
          `}
        </div>
      </div>

      <!-- 視圖主內容掛載點 -->
      <div id="teacher-view-content"></div>
    `;const Y=e.querySelector("#teacher-view-content");if(d==="cohort"){const D=Sd(l);Mo(Y,{title:r,isGradeWide:!1,examList:D.examList,studentResults:D.studentResults,onPrint:()=>window.print()})}else{Y.innerHTML=`
        <p class="calculation-note print:hidden">${_(g.calculationNote||"社會採地理、歷史、公民平均；各科折算及名次依本次評量規則計算。")}</p>
        <!-- 班級四大指標統計 (Tailwind Cards) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <!-- 班級人數與平均 -->
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <div class="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">班級總人數 / 總平均</div>
            <div class="flex items-baseline gap-2 my-2">
              <span class="text-3xl font-black font-mono text-slate-900">${v}</span>
              <span class="text-xs text-slate-500">分 / 全班 ${k.length} 人</span>
            </div>
            <div class="text-[11px] text-slate-400">總平均達丙等 (60分) 以上及格基準</div>
          </div>

          <!-- 班級五標常模 (教育部合規) -->
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <div class="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">班級常模五標</div>
            <div class="grid grid-cols-3 gap-1 my-2 text-xs font-mono">
              <div><span class="text-slate-400">頂:</span> <b class="text-emerald-700">${m.ding||0}</b></div>
              <div><span class="text-slate-400">前:</span> <b class="text-blue-700">${m.qian||0}</b></div>
              <div><span class="text-slate-400">均:</span> <b class="text-slate-800">${m.jun||0}</b></div>
              <div><span class="text-slate-400">後:</span> <b class="text-amber-700">${m.hou||0}</b></div>
              <div><span class="text-slate-400">底:</span> <b class="text-rose-700">${m.di||0}</b></div>
            </div>
            <div class="text-[11px] text-slate-400">P88 / P75 / P50 / P25 / P12</div>
          </div>

          <!-- 教育部等第人數分佈 -->
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <div class="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">等第人數分佈</div>
            <div class="flex items-center gap-2 my-2">
              <span class="text-xs font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">優 ${S.優||0}</span>
              <span class="text-xs font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">甲 ${S.甲||0}</span>
              <span class="text-xs font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200">乙 ${S.乙||0}</span>
              <span class="text-xs font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">丙 ${S.丙||0}</span>
              <span class="text-xs font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">丁 ${S.丁||0}</span>
            </div>
            <div class="text-[11px] text-slate-400">及格率：${k.length?Math.round((k.length-(S.丁||0))/k.length*100):0}%</div>
          </div>

          <!-- 班級及格率 -->
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <div class="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">班級及格率 (丙等以上)</div>
            <div class="flex items-baseline justify-between my-2">
              <span class="text-3xl font-black font-mono text-emerald-700">${g.passRate??Math.round((k.length-(S.丁||0))/(k.length||1)*100)}%</span>
              <span class="text-xs font-mono text-slate-500">${k.length-(S.丁||0)} / ${k.length} 及格</span>
            </div>
            <div class="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div class="bg-emerald-600 h-full rounded-full transition-all duration-500" style="width: ${g.passRate??Math.round((k.length-(S.丁||0))/(k.length||1)*100)}%;"></div>
            </div>
          </div>
        </div>

        <section id="subject-score-analysis" class="score-analysis" aria-labelledby="score-analysis-title"></section>

        <!-- 全班學生成績總表 -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">
          <div class="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div class="flex items-center gap-2 flex-wrap">
              <h3 class="font-bold text-slate-800 text-sm">全班定期評量成績名冊</h3>
              <span id="roster-count-badge" class="text-xs bg-slate-200/80 text-slate-600 px-2 py-0.5 rounded-full font-medium">${$.length} 筆</span>
              ${C?'<span class="text-[11px] bg-indigo-50 text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded-md font-medium hidden sm:inline">九年級 9 學科完整版面</span>':""}
            </div>
            <div class="flex items-center gap-2.5 w-full sm:w-auto">
              <button id="btn-toggle-density" type="button" class="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition flex items-center gap-1 shadow-xs" title="切換名冊檢視鬆緊度">
                <span>${b?"📐 舒適視圖":"📏 緊湊視圖"}</span>
              </button>
              <div class="w-full sm:w-56">
                <input type="search" id="teacher-search-input" value="${_(f)}" placeholder="🔍 輸入座號(如 5)或姓名..." class="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none" autocomplete="off" />
              </div>
            </div>
          </div>

          <div class="px-6 py-2 bg-slate-50/70 border-b border-slate-200 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2">
            <span class="inline-flex items-center gap-1.5">
              <span class="text-emerald-600 font-bold">📌</span>
              <span>已啟用 Excel 式凍結窗格：往下捲動時<b>上方領域與科目表頭</b>恆定固定，左右滑動時<b>左側座號與姓名</b>恆定釘選。</span>
            </span>
            <span class="text-slate-400 hidden sm:inline">社會領域（琥珀黃）與自然領域（青藍）已按領域分組對齊</span>
          </div>

          <div class="roster-table-container overflow-x-auto" tabindex="0" role="region" aria-label="班級成績名冊，可上下與左右捲動">
            <table class="roster-table ${C?"roster-table-g9":""} ${b?"roster-compact":""} w-full text-left text-sm text-slate-700">
              <thead class="text-slate-700 text-xs font-semibold">
                <!-- 第一層：領域分類與結構分組 -->
                <tr class="text-xs font-bold border-b border-slate-200">
                  <th colspan="2" class="roster-sticky-header-1 bg-slate-100 text-slate-700 px-3 py-2 text-center border-r border-slate-300">學生基本</th>
                  <th class="bg-slate-100 text-slate-600 px-1.5 py-2 text-center border-r border-slate-200">身分</th>
                  <th colspan="2" class="bg-indigo-50 text-indigo-950 px-2 py-2 text-center border-r border-indigo-200">語文領域</th>
                  <th colspan="1" class="bg-violet-50 text-violet-950 px-1.5 py-2 text-center border-r border-violet-200">數學領域</th>
                  <th colspan="4" class="bg-amber-100 text-amber-950 px-2 py-2 text-center border-r border-amber-200">社會領域 (地理/歷史/公民 ➔ 社平)</th>
                  <th colspan="${P?4:O.length||1}" class="bg-cyan-100 text-cyan-950 px-2 py-2 text-center border-r border-cyan-200">自然領域 ${P?"(理化3/地科2/生物1 ➔ 自平)":""}</th>
                  <th colspan="5" class="bg-slate-100 text-slate-800 px-2 py-2 text-center border-r border-slate-200">總計評定與序位</th>
                  <th class="bg-slate-100 text-slate-600 px-2 py-2 text-center">操作</th>
                </tr>
                <!-- 第二層：各科目與欄位項目 -->
                <tr class="bg-slate-50 text-slate-600 text-xs font-semibold border-b border-slate-200">
                  <th class="roster-sticky-header-1 bg-slate-50 w-[42px] px-1 py-2 text-center border-r border-slate-200">座號</th>
                  <th class="roster-sticky-header-2 bg-slate-50 w-[74px] px-2 py-2 text-left border-r border-slate-300 roster-sticky-shadow">姓名</th>
                  <th class="bg-slate-50 w-[42px] px-1 py-2 text-center border-r border-slate-200">身分</th>
                  ${A.map(L=>`
                    <th class="w-[48px] px-1 py-2 text-center ${["英文","英語","數學"].includes(L)?"border-r border-slate-200":""} ${["地理","歷史","公民"].includes(L)?"bg-amber-50 text-amber-950":"bg-slate-50"}">${_(L)}</th>
                  `).join("")}
                  <th class="w-[52px] px-1 py-2 text-center font-bold bg-amber-100 text-amber-950 border-r border-amber-200" title="社會領域平均 (地理/歷史/公民)">社平</th>
                  ${O.map((L,R)=>`
                    <th class="w-[48px] px-1 py-2 text-center bg-cyan-50 text-cyan-950 ${R===O.length-1&&!P?"border-r border-slate-200":""}">${_(L)}</th>
                  `).join("")}
                  ${P?'<th class="w-[52px] px-1 py-2 text-center font-bold bg-cyan-100 text-cyan-950 border-r border-cyan-200" title="自然領域平均 (理化3/地科2/生物1)">自平</th>':""}
                  <th class="w-[56px] px-1 py-2 text-center font-bold bg-slate-50">總分</th>
                  <th class="w-[52px] px-1 py-2 text-center font-bold bg-slate-50">平均</th>
                  <th class="w-[46px] px-1 py-2 text-center bg-slate-50">等第</th>
                  <th class="w-[74px] px-1 py-2 text-center bg-slate-50" title="5人班級序位區間">班級序位</th>
                  <th class="w-[84px] px-1 py-2 text-center bg-slate-50 border-r border-slate-200" title="10人年級序位區間">年級序位</th>
                  <th class="w-[72px] px-1 py-2 text-center bg-slate-50">成績單</th>
                </tr>
              </thead>
              <tbody id="roster-tbody" class="divide-y divide-slate-100">
                ${U}
              </tbody>
              ${pt}
            </table>
          </div>
          <div class="px-6 py-2.5 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex flex-wrap justify-between items-center gap-2">
            <span>📌 標標說明：年標採學校總表規範（普通班以普通班為母體，體育班以全體學生為母體）。</span>
            <span class="font-mono text-slate-400">高標 / 低標：Q2 中位數前後 50% 學生之平均值</span>
          </div>
        </div>
      `,_d(Y.querySelector("#subject-score-analysis"),k,x,{selectedSubject:u,onSubjectChange:L=>{u=L}}),e.querySelector("#teacher-exam-select")?.addEventListener("change",L=>{h=Number(L.target.value)||0,p()}),e.querySelector("#btn-prev-exam")?.addEventListener("click",()=>{h>0&&(h--,p())}),e.querySelector("#btn-next-exam")?.addEventListener("click",()=>{h<l.length-1&&(h++,p())});const D=()=>{const L=Y.querySelector(".roster-table"),R=L?.querySelector("thead tr:first-child");if(L&&R){const N=Math.round(R.getBoundingClientRect().height);N>0&&L.style.setProperty("--roster-head-row1-h",`${N}px`)}};requestAnimationFrame(D),Y.querySelector("#btn-toggle-density")?.addEventListener("click",L=>{b=!b;const R=Y.querySelector(".roster-table");R&&R.classList.toggle("roster-compact",b);const N=L.currentTarget.querySelector("span");N&&(N.textContent=b?"📐 舒適視圖":"📏 緊湊視圖"),D()}),Y.querySelector("#teacher-search-input")?.addEventListener("input",L=>{f=L.target.value;const R=w(k,f),N=Y.querySelector("#roster-tbody"),$t=Y.querySelector("#roster-count-badge");N&&(N.innerHTML=W(R)),$t&&($t.textContent=`${R.length} 筆`)}),Y.querySelector("#roster-tbody")?.addEventListener("click",L=>{const R=L.target.closest(".btn-print-single");if(!R)return;const N=Number(R.getAttribute("data-seat"));Ii(g,g&&g.className||r,c,k,N)})}e.querySelector("#btn-print-batch-cards")?.addEventListener("click",()=>{Ii(g,g&&g.className||r,c,k,null)}),e.querySelector("#btn-print-class")?.addEventListener("click",()=>{vd(g,g&&g.className||r,c,k)}),e.querySelector("#tab-btn-single-exam")?.addEventListener("click",()=>{d!=="single"&&(d="single",p())}),e.querySelector("#tab-btn-cohort-ranks")?.addEventListener("click",()=>{d!=="cohort"&&(d="cohort",p())})}p()}async function Co(e,t){e.innerHTML='<p class="admin-class-message" role="status">正在讀取全校班級名單…</p>';const s=await tt("getAdminClasses");if(!s.success||!Array.isArray(s.classes)){e.innerHTML=`<div class="admin-class-message"><h3>無法載入全校班級</h3><p>${_(s.message||"請確認前後端版本一致，並重新登入註冊組長帳號。")}</p><button type="button" class="admin-class-retry">重新載入</button></div>`,e.querySelector("button")?.addEventListener("click",async()=>{await tt("getAdminClasses",{},{forceRefresh:!0}),Co(e,t)});return}const n=s.classes;if(!n.length){e.innerHTML='<p class="admin-class-message">最新學生名冊尚無班級資料，請先確認學生名單。</p>';return}e.innerHTML=`
    <section class="admin-class-picker" aria-labelledby="admin-class-title">
      <div>
        <h3 id="admin-class-title">各班成績與全校歷屆校排檢視</h3>
        <p>註冊組長可檢視各班完整成績，亦可切換「全校全年級歷屆校排大榜」綜合排名。</p>
      </div>
      <div class="admin-class-selectors">
        <label>年級
          <select id="admin-grade-select">
            <option value="">全部年級</option>
            <option value="9">九年級（國一至國三歷屆）</option>
            <option value="8">八年級（國一至國二歷屆）</option>
            <option value="7">七年級（國一歷屆）</option>
          </select>
        </label>
        <label>檢視項目（全校大榜或個別班級）
          <select id="admin-class-select"></select>
        </label>
        <button type="button" id="btn-admin-refresh-selection" class="px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-xl text-xs font-semibold shadow-2xs transition self-end" title="略過瀏覽器快取並從試算表重新讀取最新資料">
          🔄 重新整理
        </button>
      </div>
      <p id="admin-class-description" role="status"></p>
    </section>
    <div id="admin-selected-class"></div>
  `;const i=e.querySelector("#admin-grade-select"),o=e.querySelector("#admin-class-select"),a=e.querySelector("#btn-admin-refresh-selection"),r=e.querySelector("#admin-selected-class");let l=0;async function c(h={}){const f=!!h.forceRefresh,u=o.value;if(!u)return;if(u.startsWith("cohort_grade_")){const x=Number(u.replace("cohort_grade_","")),m=Gs(x),S=++l,k=document.createElement("div");k.className="admin-grade-cohort-stage",r.replaceChildren(k),e.querySelector("#admin-class-description").textContent=`${m}全校歷屆校排綜合追蹤大榜｜全校學生跨班級統一依照歷屆校排平均綜合排序`,k.innerHTML=`
        <div class="py-16 text-center text-slate-500">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mx-auto mb-3"></div>
          <span class="text-sm">正在計算【${m}全校歷屆校排大榜】（包含所有班級學生與各次段考真實校排）...</span>
        </div>
      `;const w=await tt("getAdminGradeCohortData",{grade:x},{forceRefresh:f});if(S!==l)return;w.success?(k.innerHTML="",Mo(k,{title:`${m}全校`,isGradeWide:!0,examList:w.examList,studentResults:w.studentResults,onPrint:()=>window.print()})):k.innerHTML=`<div class="p-8 bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl text-center text-sm font-medium">${_(w.message||"無法載入全校校排資料")}</div>`;return}const b=n.find(x=>x.className===u);if(!b)return;const p=++l,g=document.createElement("div");g.className="admin-inherited-class",r.replaceChildren(g),e.querySelector("#admin-class-description").textContent=`${b.className}｜在校名冊 ${b.studentCount} 人｜導師：${b.teacherName||"尚未設定"}`,await pn(g,t,{className:b.className,teacherName:b.teacherName,forceRefresh:f}),p!==l&&g.remove()}function d(){const h=o.value,f=i.value,u=n.filter(p=>!f||p.className.startsWith(f+"年"));let b="";f?(b+='<optgroup label="🌟 全校年級綜合大榜">',b+=`<option value="cohort_grade_${f}">🏆【${Gs(f)}全體・全校歷屆校排大榜】</option>`,b+="</optgroup>"):(b+='<optgroup label="🌟 全校年級綜合大榜">',b+='<option value="cohort_grade_9">🏆【九年級全體・全校歷屆校排大榜】</option>',b+='<option value="cohort_grade_8">🏆【八年級全體・全校歷屆校排大榜】</option>',b+='<option value="cohort_grade_7">🏆【七年級全體・全校歷屆校排大榜】</option>',b+="</optgroup>"),b+='<optgroup label="🏫 個別班級成績名冊與歷屆追蹤">',b+=u.map(p=>`<option value="${_(p.className)}">${_(p.className)}（${p.studentCount} 人｜導師: ${_(p.teacherName||"未設")}）</option>`).join(""),b+="</optgroup>",o.innerHTML=b,o.disabled=u.length===0,u.some(p=>p.className===h)?o.value=h:h&&h.startsWith("cohort_grade_")&&(o.value=f?`cohort_grade_${f}`:h),!o.value&&o.options.length>0&&(o.selectedIndex=0),o.value?c():(l++,r.innerHTML='<p class="admin-class-message">此年級尚無資料。</p>',e.querySelector("#admin-class-description").textContent="")}i.addEventListener("change",d),o.addEventListener("change",()=>void c()),a?.addEventListener("click",()=>void c({forceRefresh:!0})),d()}async function Yt(e,t,s={}){e.innerHTML=`
    <div class="flex items-center justify-center py-20 text-slate-500">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mr-3"></div>
      <span>正在讀取 Google Sheets 資料庫狀態...</span>
    </div>
  `;const n=await tt("getAdminOverview",{},{forceRefresh:!!s.forceRefresh});if(!n.success||!n.stats){e.innerHTML=`<div class="admin-class-message"><h2>無法載入管理資料</h2><p>${_(n.message||"請稍後重新載入。")}</p><button type="button" id="btn-admin-retry">重新載入</button></div>`,e.querySelector("#btn-admin-retry")?.addEventListener("click",()=>Yt(e,t,{forceRefresh:!0}));return}const i=n.stats,o=ts(),a=n.spreadsheetUrl||"";function r(){e.innerHTML=`
      <!-- 管理者標題列 -->
      <div class="registrar-overview-toolbar portal-toolbar flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <div class="flex items-center gap-2">
            <h2 class="text-2xl font-bold text-slate-900">註冊組長管理專區</h2>
            <span class="bg-indigo-100 text-indigo-800 text-xs px-2.5 py-1 rounded-full font-semibold">全校管理・包含導師功能</span>
          </div>
          <p class="text-slate-500 text-xs mt-1">
            全校資料概況、各班成績檢視與成績單列印
          </p>
        </div>

        <div class="flex items-center gap-2 flex-wrap">
          ${a?`
          <a href="${_(a)}" target="_blank" rel="noopener noreferrer" id="btn-open-spreadsheet" class="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-xl text-sm font-bold shadow-xs transition inline-flex items-center gap-1.5" title="以新分頁開啟後端 Google 試算表資料庫">
            <span>📊</span>
            <span>開啟 Google 試算表資料庫</span>
            <span class="text-xs text-emerald-600">↗</span>
          </a>
          `:""}
          <button id="btn-config-gas" class="px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-xl text-sm font-medium shadow-sm transition">
            ⚙️ GAS 網址設定
          </button>
          <button id="btn-test-gas" class="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-sm font-semibold shadow-sm transition">
            ⚡ 測試連線
          </button>
          <button type="button" id="btn-admin-refresh-overview" class="px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-xl text-sm font-medium shadow-sm transition" title="清除瀏覽器快取並從試算表重新讀取最新數據">
            🔄 重新整理
          </button>
        </div>
      </div>

      <nav class="admin-section-tabs" aria-label="管理功能">
        <button type="button" id="admin-tab-overview" aria-pressed="true" aria-controls="admin-overview-panel">全校總覽與維護</button>
        <button type="button" id="admin-tab-classes" aria-pressed="false" aria-controls="admin-class-panel">各班成績與列印</button>
      </nav>
      <div id="admin-overview-panel">
      <!-- 核心統計數據 (Tailwind Cards) -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <div class="text-[11px] font-semibold text-slate-500 mb-1">【學生名單】</div>
          <div class="text-2xl font-black font-mono text-slate-900 my-1">${i.studentCount||0}</div>
          <div class="text-[10px] text-slate-400">在校學生名冊</div>
        </div>

        <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <div class="text-[11px] font-semibold text-slate-500 mb-1">【導師名單】</div>
          <div class="text-2xl font-black font-mono text-emerald-700 my-1">${i.teacherCount||0}</div>
          <div class="text-[10px] text-slate-400">7、8、9年級導師</div>
        </div>

        <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <div class="text-[11px] font-semibold text-teal-700 mb-1">【七年級成績資料庫】</div>
          <div class="text-2xl font-black font-mono text-teal-700 my-1">${i.grade7Count||0}</div>
          <div class="text-[10px] text-slate-400">7 門學科</div>
        </div>

        <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <div class="text-[11px] font-semibold text-sky-700 mb-1">【八年級成績資料庫】</div>
          <div class="text-2xl font-black font-mono text-sky-700 my-1">${i.grade8Count||0}</div>
          <div class="text-[10px] text-slate-400">7 門學科（含理化）</div>
        </div>

        <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <div class="text-[11px] font-semibold text-purple-700 mb-1">【九年級成績資料庫】</div>
          <div class="text-2xl font-black font-mono text-purple-700 my-1">${i.grade9Count||0}</div>
          <div class="text-[10px] text-slate-400">9 門學科（含理化地科）</div>
        </div>

        <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <div class="text-[11px] font-semibold text-slate-500 mb-1">全校累計筆數</div>
          <div class="text-2xl font-black font-mono text-indigo-700 my-1">${i.gradeRecordCount||0}</div>
          <div class="text-[10px] text-slate-400">${(i.exams||[]).length||1} 場定期評量</div>
        </div>
      </div>

      <!-- Google Sheets 試算表結構說明與管理面板 -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-2">
          <h3 class="text-base font-bold text-slate-900">📋 Google Sheets 試算表架構規劃（同一個 Google 試算表內）</h3>
          ${a?`
          <a href="${_(a)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-lg text-xs font-bold transition inline-flex items-center gap-1 shadow-2xs">
            <span>📊 開啟試算表</span>
            <span class="text-[10px]">↗</span>
          </a>
          `:""}
        </div>
        <p class="text-xs text-slate-500 mb-5">
          系統透過 Google Apps Script 自動對應試算表中的各工作表，無須另外架設傳統資料庫，直接於試算表中貼上或覆蓋資料即可生效：
        </p>

        <!-- 第一排：基本名冊 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <!-- 學生名單 -->
          <div class="border border-slate-200 rounded-xl p-4 bg-slate-50/50">
            <div class="flex items-center justify-between mb-2">
              <span class="font-bold text-slate-800 text-sm">1. 學生名單</span>
              <span class="text-[11px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-mono">Student List</span>
            </div>
            <p class="text-xs text-slate-600 mb-2">每次段考前直接覆蓋或更新，學號雙重防呆比對。</p>
            <div class="text-[11px] font-mono text-slate-500 bg-white p-2 rounded border border-slate-200">
              欄位：學號、姓名、班級、座號、身分證後四碼、出生月日、密碼<br/>
              <b>預設密碼公式：=E2&F2</b>（自動產生8碼，學生可自由選擇是否自行加密修改）
            </div>
          </div>

          <!-- 導師名單 -->
          <div class="border border-slate-200 rounded-xl p-4 bg-slate-50/50">
            <div class="flex items-center justify-between mb-2">
              <span class="font-bold text-slate-800 text-sm">2. 導師名單</span>
              <span class="text-[11px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-mono">Teacher List</span>
            </div>
            <p class="text-xs text-slate-600 mb-2">管理導師登入帳號、負責班級與強制改密碼狀態。</p>
            <div class="text-[11px] font-mono text-slate-500 bg-white p-2 rounded border border-slate-200">
              欄位：教師帳號、教師姓名、負責班級、密碼、首次登入標記<br/>
              <b>機制：首次登入標記為 TRUE 則強制彈窗修改密碼</b>
            </div>
          </div>

          <!-- 管理者名單 -->
          <div class="border border-slate-200 rounded-xl p-4 bg-slate-50/50">
            <div class="flex items-center justify-between mb-2">
              <span class="font-bold text-slate-800 text-sm">3. 管理者名單</span>
              <span class="text-[11px] bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded font-mono">Admin List</span>
            </div>
            <p class="text-xs text-slate-600 mb-2">註冊組長帳號；具全校管理權限及各班導師檢視、搜尋與列印功能。</p>
            <div class="text-[11px] font-mono text-slate-500 bg-white p-2 rounded border border-slate-200">
              欄位：帳號、姓名、密碼<br/>
              <b>帳號及密碼由授權管理人員維護</b>
            </div>
          </div>
        </div>

        <!-- 第二排：分年級成績工作表 (七、八、九年級) -->
        <div class="border-t border-slate-100 pt-4">
          <div class="text-xs font-bold text-slate-800 mb-3 flex items-center gap-1.5">
            <span>📊 成績庫工作表（分成三個獨立年級表，欄位以「班級、座號、姓名」開頭直連匯入）：</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <!-- 七年級成績資料庫 -->
            <div class="border border-teal-200 bg-teal-50/30 rounded-xl p-4">
              <div class="flex items-center justify-between mb-2">
                <span class="font-bold text-teal-900 text-sm">4. 七年級成績資料庫</span>
                <span class="text-[11px] bg-teal-100 text-teal-800 px-2 py-0.5 rounded font-mono">Grade 7 DB</span>
              </div>
              <p class="text-xs text-teal-800 font-semibold mb-1">7 科目：國文、英文、數學、地理、歷史、公民、生物</p>
              <div class="text-[11px] font-mono text-slate-600 bg-white p-2 rounded border border-teal-200">
                順序：<b>班級</b>、<b>座號</b>、<b>姓名</b>、國文、英文、數學、地理、歷史、公民、生物、<b>身分別</b>、考試別、學年度、學期
                <div class="mt-1 text-[10px] text-teal-700 font-sans">※ 身分別支援「*」(普通生)、「體育班」、「學中」(學習中心)。總分、平均與雙軌校排由系統自動運算</div>
              </div>
            </div>

            <!-- 八年級成績資料庫 -->
            <div class="border border-sky-200 bg-sky-50/30 rounded-xl p-4">
              <div class="flex items-center justify-between mb-2">
                <span class="font-bold text-sky-900 text-sm">5. 八年級成績資料庫</span>
                <span class="text-[11px] bg-sky-100 text-sky-800 px-2 py-0.5 rounded font-mono">Grade 8 DB</span>
              </div>
              <p class="text-xs text-sky-800 font-semibold mb-1">7 科目：國文、英文、數學、地理、歷史、公民、理化</p>
              <div class="text-[11px] font-mono text-slate-600 bg-white p-2 rounded border border-sky-200">
                順序：<b>班級</b>、<b>座號</b>、<b>姓名</b>、國文、英文、數學、地理、歷史、公民、理化、<b>身分別</b>、考試別、學年度、學期
                <div class="mt-1 text-[10px] text-sky-700 font-sans">※ 身分別支援「*」(普通生)、「體育班」、「學中」(學習中心)。總分、平均與雙軌校排由系統自動運算</div>
              </div>
            </div>

            <!-- 九年級成績資料庫 -->
            <div class="border border-purple-200 bg-purple-50/30 rounded-xl p-4">
              <div class="flex items-center justify-between mb-2">
                <span class="font-bold text-purple-900 text-sm">6. 九年級成績資料庫</span>
                <span class="text-[11px] bg-purple-100 text-purple-800 px-2 py-0.5 rounded font-mono">Grade 9 DB</span>
              </div>
              <p class="text-xs text-purple-800 font-semibold mb-1">9 科目：國文、英文、數學、地理、歷史、公民、理化、地科、生物</p>
              <div class="text-[11px] font-mono text-slate-600 bg-white p-2 rounded border border-purple-200">
                順序：<b>班級</b>、<b>座號</b>、<b>姓名</b>、國文、英文、數學、地理、歷史、公民、理化、地科、生物、<b>身分別</b>、考試別、學年度、學期
                <div class="mt-1 text-[10px] text-purple-700 font-sans">※ 身分別支援「*」(普通生)、「體育班」、「學中」(學習中心)。總分、平均與雙軌校排由系統自動運算</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 後端連線與快速操作卡片 -->
      <div class="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-2xl p-6 shadow-md mb-8">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h3 class="text-lg font-bold">Google Apps Script Web App 串接狀態</h3>
            <p class="text-slate-300 text-xs mt-1 font-mono break-all">
              ${o?`已連線：${_(o)}`:"目前處於：【本地示範模式】（可立即點選右側設定貼上您的 GAS 網址）"}
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button id="btn-open-gas-instructions" class="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white text-xs rounded-xl font-medium border border-white/20 transition">
              📖 檢視部署教學手冊
            </button>
            <button id="btn-autoresize-remote" class="px-3.5 py-2 bg-sky-600 hover:bg-sky-500 text-white text-xs rounded-xl font-semibold shadow transition flex items-center gap-1.5">
              📐 自動調整所有欄寬
            </button>
            <button id="btn-init-db-remote" class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs rounded-xl font-semibold shadow transition">
              ⚡ 一鍵在試算表初始化資料庫
            </button>
          </div>
        </div>
      </div>
      </div>
      <section id="admin-class-panel" class="admin-class-panel" hidden></section>
    `;let u=!1;const b=e.querySelector("#admin-overview-panel"),p=e.querySelector("#admin-class-panel"),g=e.querySelector("#admin-tab-overview"),x=e.querySelector("#admin-tab-classes");function m(S){const k=S==="classes";b.hidden=k,p.hidden=!k,g.setAttribute("aria-pressed",String(!k)),x.setAttribute("aria-pressed",String(k)),k&&!u&&(u=!0,Co(p,t))}g.addEventListener("click",()=>m("overview")),x.addEventListener("click",()=>m("classes")),document.getElementById("btn-config-gas")?.addEventListener("click",c),document.getElementById("btn-test-gas")?.addEventListener("click",d),document.getElementById("btn-admin-refresh-overview")?.addEventListener("click",()=>{Ce(),Yt(e,t,{forceRefresh:!0})}),document.getElementById("btn-init-db-remote")?.addEventListener("click",h),document.getElementById("btn-autoresize-remote")?.addEventListener("click",l),document.getElementById("btn-open-gas-instructions")?.addEventListener("click",f)}async function l(){j("正在自動調整試算表各工作表欄寬...");const u=await tt("autoResizeColumns");u.success?j(u.message||"🎉 所有工作表欄寬已全數調整至最佳寬度！"):j(u.message||"調整欄寬失敗","error")}function c(){const u=`
      <div class="p-6">
        <h3 class="text-base font-bold text-slate-900 mb-2">設定 Google Apps Script Web App 網址</h3>
        <p class="text-xs text-slate-500 mb-4">
          請貼上您在 Google Apps Script 中點選「部署」➔「網頁應用程式」所取得的 URL（以 /exec 結尾）：
        </p>
        <input type="url" id="input-gas-url" value="${_(ts())}" placeholder="https://script.google.com/macros/s/AKfycb.../exec" class="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-mono mb-4 focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
        <div class="flex justify-between items-center">
          <button id="btn-clear-gas-url" class="text-xs text-rose-600 hover:underline">重設為本校預設連線網址</button>
          <div class="flex gap-2">
            <button id="btn-modal-cancel" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-medium">取消</button>
            <button id="btn-modal-save-gas" class="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-semibold shadow-sm">儲存設定</button>
          </div>
        </div>
      </div>
    `;Me(u,()=>{document.getElementById("btn-modal-cancel")?.addEventListener("click",ht),document.getElementById("btn-clear-gas-url")?.addEventListener("click",()=>{es(""),j("已重設為本校預設 GAS 連線網址"),ht(),Yt(e,t,{forceRefresh:!0})}),document.getElementById("btn-modal-save-gas")?.addEventListener("click",()=>{const b=document.getElementById("input-gas-url")?.value.trim();if(!Ri(b)){j("請輸入有效的 Google Apps Script Web App 網址（須以 https://script.google.com/macros/s/ 開頭並以 /exec 結尾）","error");return}es(b),j("GAS 網址已儲存！"),ht(),Yt(e,t,{forceRefresh:!0})})})}async function d(){j("正在測試 GAS 後端連線...");const u=await tt("ping");u.success?j(`✓ 連線成功！試算表：${u.spreadsheetName||"已連線"}`):j(`連線失敗：${u.message}`,"error")}async function h(){if(!confirm("確定要在 Google Sheets 中建立【學生名單】、【導師名單】、【管理者名單】以及【七年級成績資料庫】、【八年級成績資料庫】、【九年級成績資料庫】三個工作表嗎？"))return;j("正在傳送初始化指令至 Google Apps Script...");const u=await tt("initDatabase");u.success?(j("🎉 Google Sheets 資料庫結構與七、八、九年級示範資料已順利建立！"),Yt(e,t)):j(u.message||"初始化指令執行失敗","error")}function f(){Me(`
      <div class="p-6 max-h-[80vh] overflow-y-auto">
        <h3 class="text-base font-bold text-slate-900 mb-2">📖 Google Sheets ＋ GAS 快速部署 3 步驟</h3>
        <ol class="list-decimal pl-5 space-y-3 text-xs text-slate-700 leading-relaxed">
          <li>
            <b>建立試算表</b>：在 Google Drive 建立新試算表，點選「擴充功能」➔「Apps Script」。
          </li>
          <li>
            <b>貼上 Code.gs</b>：將專案中的 <code>gas/Code.gs</code> 完整貼入，選擇 <code>initDatabase</code> 函式點選「執行」，允許權限後將自動建立六個工作表（學生名單、導師名單、管理者名單、七年級成績資料庫、八年級成績資料庫、九年級成績資料庫）與示範公式。
          </li>
          <li>
            <b>部署為網頁應用程式</b>：點選「部署」➔「新增部署作業」➔ 類型選擇「網頁應用程式」，設定「以我身分執行」，存取權限務必選<b>「任何人 (Anyone)」</b>，最後將 Web App 網址貼回系統即可！
          </li>
        </ol>
        <div class="mt-6 flex justify-end">
          <button id="btn-close-instructions" class="px-4 py-2 bg-slate-800 text-white rounded-xl text-xs font-semibold">我知道了</button>
        </div>
      </div>
    `,()=>{document.getElementById("btn-close-instructions")?.addEventListener("click",ht)})}r()}let gt="student";const Ad=900*1e3;let Ye=null,Oi=0;function bn(){Ye&&(clearTimeout(Ye),Ye=null),Qt()&&(Ye=setTimeout(()=>{Qt()&&(tt("logout"),Js(),ht(),j("🔒 為保護個人成績與校務資料安全，系統因閒置超過 15 分鐘已自動安全登出。","error"),ie())},Ad))}function Ld(){const e=()=>{const t=Date.now();t-Oi<5e3||(Oi=t,Qt()&&bn())};["mousemove","mousedown","keydown","touchstart","scroll"].forEach(t=>{window.addEventListener(t,e,{passive:!0})})}function Ks(){const e=document.getElementById("app-masthead");if(!e)return;const t=Qt();e.innerHTML=`
    <div class="school-masthead-inner">
      <!-- 學校校名與品牌 -->
      <div class="school-brand">
        <div class="school-emblem" aria-hidden="true">
          大溪
        </div>
        <div>
          <p class="school-name">桃園市立大溪國民中學</p>
          <h1 class="school-product-name">歷屆段考成績查詢系統</h1>
        </div>
      </div>

      <!-- 右側連線狀態與登入身分 -->
      <div class="school-account-tools">
        <!-- GAS 連線標章 -->
        ${t?.role==="admin"?'<button id="btn-masthead-gas-status" class="school-settings-button" title="管理系統連線設定">連線設定</button>':'<span class="school-service-label">校務查詢服務</span>'}

        ${t?`
          <div class="school-session">
            <div class="school-session-name">
              <span>
                ${t.role==="admin"?"管理者":t.role==="teacher"?"導師":"學生"}：
              </span>
              <span class="font-bold text-white">${_(t.displayName||t.account)}</span>
            </div>
            ${t.role==="student"||t.role==="teacher"?`
              <button id="btn-change-password" class="school-settings-button" title="修改個人登入密碼（SHA-256 加密保護）">
                🔑 修改密碼
              </button>
            `:""}
            <button id="btn-logout" class="school-logout">
              登出
            </button>
          </div>
        `:""}
      </div>
    </div>
  `,document.getElementById("btn-masthead-gas-status")?.addEventListener("click",Po),document.getElementById("btn-change-password")?.addEventListener("click",()=>{t&&Cd(t)}),document.getElementById("btn-logout")?.addEventListener("click",()=>{tt("logout"),Js(),bn(),j("您已安全登出系統。"),ie()})}function Xs(e){const s={student:{role:"student",title:"學生與家長登入",subtitle:"查詢個人段考成績與歷次段考紀錄。",accLabel:"學生學號（7 碼）",accPlaceholder:"請輸入 7 碼學生學號",pwdLabel:"驗證密碼（預設為身分證後四碼＋出生月日共 8 碼，或自訂密碼）",pwdPlaceholder:"請輸入登入密碼",help:"預設密碼之出生月日請使用四碼（如 0509）。登入後可點擊右上角「🔑 修改密碼」設定專屬加密密碼；若忘記密碼請洽教務處註冊組。",defaultAcc:"",defaultPwd:""},teacher:{role:"teacher",title:"班級導師登入",subtitle:"查詢班級段考成績、各科分數區間與列印成績單。",accLabel:"教師帳號",accPlaceholder:"請輸入公務信箱前綴帳號",pwdLabel:"教師密碼",pwdPlaceholder:"請輸入教師密碼",help:"請使用學校提供的教師帳號。首次登入須依畫面指示變更密碼；忘記密碼請洽教務處註冊組。",defaultAcc:"",defaultPwd:""},admin:{role:"admin",title:"註冊組長登入",subtitle:"管理全校資料，並可檢視各班成績與使用導師列印功能。",accLabel:"管理者帳號",accPlaceholder:"請輸入管理員帳號（例如：admin）",pwdLabel:"管理員密碼",pwdPlaceholder:"請輸入管理員密碼",help:"本專區限授權人員使用。請於使用完畢後登出，避免在共用設備儲存登入資料。",defaultAcc:"",defaultPwd:""}}[gt];e.innerHTML=`
    <div class="school-login-layout">
      <section class="school-login-intro" aria-labelledby="login-intro-title">
        <p class="school-eyebrow">大溪國中・親師生服務</p>
        <h2 id="login-intro-title">段考成績查詢<br/><span>掌握各科成績紀錄</span></h2>
        <p class="school-intro-description">提供學生與家長查詢段考成績，協助導師檢視班級各科分數區間。請選擇您的身分登入。</p>
        <ol class="school-login-steps">
          <li><span>01</span><div><strong>選擇登入身分</strong><p>學生與家長、班級導師或系統管理員。</p></div></li>
          <li><span>02</span><div><strong>輸入帳號與密碼</strong><p>請使用學校提供的帳號及登入資料。</p></div></li>
          <li><span>03</span><div><strong>查閱段考成績</strong><p>確認學年度、學期與段考次別。</p></div></li>
        </ol>
        <p class="school-intro-contact">資料查詢與操作協助<span>教務處註冊組</span></p>
      </section>
      <!-- 登入卡片主體 -->
      <section class="school-login-card" aria-labelledby="login-card-title">
        <!-- 身分切換標籤頁 (Tabs) -->
        <div class="school-role-switch" role="group" aria-label="選擇登入身分">
          <button type="button" aria-pressed="${gt==="student"}" class="role-tab-btn py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition ${gt==="student"?"bg-white text-slate-900 shadow-sm":"text-slate-600 hover:text-slate-900"}" data-role="student">
            學生／家長
          </button>
          <button type="button" aria-pressed="${gt==="teacher"}" class="role-tab-btn py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition ${gt==="teacher"?"bg-white text-slate-900 shadow-sm":"text-slate-600 hover:text-slate-900"}" data-role="teacher">
            班級導師
          </button>
          <button type="button" aria-pressed="${gt==="admin"}" class="role-tab-btn py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition ${gt==="admin"?"bg-white text-slate-900 shadow-sm":"text-slate-600 hover:text-slate-900"}" data-role="admin">
            註冊組長
          </button>
        </div>

        <div class="school-login-fields">
          <div class="mb-6">
            <h2 id="login-card-title" class="text-xl font-bold text-slate-900">${s.title}</h2>
            <p class="text-xs text-slate-500 mt-1 leading-relaxed">${s.subtitle}</p>
          </div>

          <!-- 登入表單 -->
          <form id="auth-login-form" class="space-y-4">
            <div>
              <label for="login-account-id" class="block text-xs font-semibold text-slate-700 mb-1.5">${s.accLabel}</label>
              <input type="text" id="login-account-id" autocomplete="username" ${gt==="student"?'inputmode="numeric"':""} required value="${_(s.defaultAcc)}" placeholder="${_(s.accPlaceholder)}" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none transition" />
            </div>

            <div>
              <label for="login-password" class="block text-xs font-semibold text-slate-700 mb-1.5">${s.pwdLabel}</label>
              <input type="password" id="login-password" autocomplete="current-password" aria-describedby="login-help" required value="${_(s.defaultPwd)}" placeholder="${_(s.pwdPlaceholder)}" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none transition" />
            </div>

            <div id="login-help" class="school-login-help">
              ${s.help}
            </div>

            <button type="submit" id="btn-submit-login" class="w-full py-3 bg-[#0F2537] hover:bg-slate-800 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition">
              驗證身分並進入系統
            </button>
          </form>
        </div>

        <div class="school-login-bottom">
          <span>帳號或成績資料有疑問？</span><strong>請洽教務處註冊組</strong>
        </div>
      </section>
    </div>
  `,e.querySelectorAll(".role-tab-btn").forEach(n=>{n.addEventListener("click",()=>{gt=n.getAttribute("data-role"),Xs(e)})}),document.getElementById("btn-open-gas-setup")?.addEventListener("click",Po),document.getElementById("auth-login-form")?.addEventListener("submit",async n=>{n.preventDefault();const i=document.getElementById("login-account-id")?.value.trim(),o=document.getElementById("login-password")?.value.trim(),a=document.getElementById("btn-submit-login");if(!i||!o){j("請輸入帳號與密碼！","error");return}a&&(a.disabled=!0,a.textContent="正在驗證帳密...");const r=await tt("login",{role:gt,account:i,password:o});if(a&&(a.disabled=!1,a.textContent="驗證身分並進入系統"),!r.success){j(r.message||"登入失敗，請確認帳號密碼","error");return}if(r.role==="teacher"&&r.mustChangePassword){Md(r.user.account,o,c=>{Ds({role:"teacher",account:r.user.account,displayName:r.user.name,assignedClass:r.user.assignedClass,authToken:c||r.authToken}),j("密碼已成功變更！歡迎進入導師儀表板。"),ie()},r.authToken);return}const l={role:r.role,account:r.user&&(r.user.account||r.user.studentId)||i,displayName:r.user&&(r.user.name||r.user.displayName)||i,authToken:r.authToken,studentId:r.role==="student"?r.user.studentId:void 0,assignedClass:r.role==="teacher"?r.user.assignedClass:void 0};Ds(l),j(`歡迎回來，${l.displayName}！`),ie()})}function Md(e,t,s,n){const i=`
    <div class="p-6">
      <div class="flex items-center gap-2 mb-3">
        <span class="text-xl">🔒</span>
        <h3 class="text-base font-bold text-slate-900">首次登入強制變更密碼</h3>
      </div>
      <p class="text-xs text-slate-600 mb-4 leading-relaxed">
        為維護學生個資安全與校務評量系統資安，導師首次登入必須設定新的安全密碼。新密碼將直接寫回 Google 試算表「導師名單」，並解除首次登入標記。
      </p>

      <form id="forced-pwd-form" class="space-y-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">目前密碼</label>
          <input type="password" id="forced-curr-pwd" required value="${_(t)}" class="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">設定新密碼 (至少 6 碼)</label>
          <input type="password" id="forced-new-pwd" required placeholder="請輸入新密碼" minlength="6" class="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">再次確認新密碼</label>
          <input type="password" id="forced-confirm-pwd" required placeholder="請再次輸入新密碼" minlength="6" class="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
        </div>
        <button type="submit" id="btn-submit-forced-pwd" class="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition shadow-sm mt-2">
          確認變更新密碼並進入系統
        </button>
      </form>
    </div>
  `;Me(i,()=>{document.getElementById("forced-pwd-form")?.addEventListener("submit",async o=>{o.preventDefault();const a=document.getElementById("forced-curr-pwd")?.value.trim(),r=document.getElementById("forced-new-pwd")?.value.trim(),l=document.getElementById("forced-confirm-pwd")?.value.trim(),c=document.getElementById("btn-submit-forced-pwd");if(r!==l){j("兩次輸入的新密碼不一致！","error");return}if(r.length<6){j("新密碼長度請至少包含 6 個字元！","error");return}c&&(c.disabled=!0,c.textContent="正在寫入 Google Sheets...");const d=await tt("changeTeacherPassword",{account:e,currentPassword:a,newPassword:r,authToken:n});d.success?(ht(),typeof s=="function"&&s(d.authToken)):(j(d.message||"變更密碼失敗，請重試","error"),c&&(c.disabled=!1,c.textContent="確認變更新密碼並進入系統"))})})}function Cd(e){const t=e.role==="student",s=t&&e.studentId||e.account,n=`
    <div class="p-6">
      <div class="flex items-center justify-between mb-3">
        <div class="flex items-center gap-2">
          <span class="text-xl">🔑</span>
          <h3 class="text-base font-bold text-slate-900">修改個人登入密碼</h3>
        </div>
      </div>
      <p class="text-xs text-slate-600 mb-4 leading-relaxed">
        帳號：<b class="text-slate-800">${_(s)}（${_(e.displayName||"")}）</b><br/>
        新密碼將透過 <b>SHA-256 單向加密雜湊</b> 寫入系統，防止他人以預設生日或身分證末碼查詢您的成績。若日後忘記密碼，可洽教務處註冊組協助重置。
      </p>

      <form id="self-pwd-form" class="space-y-3">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">目前密碼</label>
          <input type="password" id="self-curr-pwd" required placeholder="請輸入目前使用的登入密碼" class="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">設定新密碼 (至少 6 碼)</label>
          <input type="password" id="self-new-pwd" required placeholder="請輸入新密碼 (建議英數混合)" minlength="6" class="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">再次確認新密碼</label>
          <input type="password" id="self-confirm-pwd" required placeholder="請再次輸入新密碼" minlength="6" class="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" id="btn-cancel-self-pwd" class="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition">
            取消
          </button>
          <button type="submit" id="btn-submit-self-pwd" class="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition shadow-sm">
            確認加密更新密碼
          </button>
        </div>
      </form>
    </div>
  `;Me(n,()=>{document.getElementById("btn-cancel-self-pwd")?.addEventListener("click",ht),document.getElementById("self-pwd-form")?.addEventListener("submit",async i=>{i.preventDefault();const o=document.getElementById("self-curr-pwd")?.value.trim(),a=document.getElementById("self-new-pwd")?.value.trim(),r=document.getElementById("self-confirm-pwd")?.value.trim(),l=document.getElementById("btn-submit-self-pwd");if(a!==r){j("兩次輸入的新密碼不一致！","error");return}if(a.length<6){j("新密碼長度請至少包含 6 個字元！","error");return}if(o===a){j("新密碼不可與目前密碼相同！","error");return}l&&(l.disabled=!0,l.textContent="正在加密寫入...");const d=await tt(t?"changeStudentPassword":"changeTeacherPassword",{account:s,studentId:t?s:void 0,currentPassword:o,newPassword:a,authToken:e.authToken});d.success?(d.authToken&&Ds({...e,authToken:d.authToken}),ht(),j(d.message||"密碼已成功變更並完成加密保護！")):(j(d.message||"變更密碼失敗，請確認目前密碼是否正確","error"),l&&(l.disabled=!1,l.textContent="確認加密更新密碼"))})})}function Po(){const e=`
    <div class="p-6">
      <h3 class="text-base font-bold text-slate-900 mb-2">⚙️ Google Apps Script 試算表連線設定</h3>
      <p class="text-xs text-slate-500 mb-4 leading-relaxed">
        本系統可直接串接您的 Google 試算表。請將您部署為網頁應用程式 (Web App) 的 URL 貼於下方：
      </p>

      <div class="mb-4">
        <label class="block text-xs font-semibold text-slate-700 mb-1">Web App 部署網址 (以 /exec 結尾)</label>
        <input type="url" id="modal-gas-input" value="${_(ts())}" placeholder="https://script.google.com/macros/s/AKfycb.../exec" class="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
      </div>

      <div class="flex justify-between items-center text-xs">
        <button id="btn-modal-clear-gas" class="text-rose-600 hover:underline">
          重設為本校預設連線網址
        </button>
        <div class="flex gap-2">
          <button id="btn-modal-close" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-medium">
            取消
          </button>
          <button id="btn-modal-save" class="px-4 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-semibold shadow-sm">
            儲存連線
          </button>
        </div>
      </div>
    </div>
  `;Me(e,()=>{document.getElementById("btn-modal-close")?.addEventListener("click",ht),document.getElementById("btn-modal-clear-gas")?.addEventListener("click",()=>{es(""),j("已重設為本校預設 GAS 連線網址"),ht(),Ks()}),document.getElementById("btn-modal-save")?.addEventListener("click",()=>{const t=document.getElementById("modal-gas-input")?.value.trim();if(!Ri(t)){j("請輸入有效的 Google Apps Script Web App 網址（須以 https://script.google.com/macros/s/ 開頭並以 /exec 結尾）","error");return}es(t),j("GAS 連線網址已更新！"),ht(),Ks()})})}function ie(){Ks(),bn();const e=document.getElementById("app-root");if(!e)return;const t=Qt();if(e.dataset.view=t?.role||"login",e.classList.toggle("school-portal-root",!!t),!t){Xs(e);return}t.role==="student"?fd(e,t):t.role==="teacher"?pn(e,t):t.role==="admin"?Yt(e,t):(Js(),Xs(e))}Ld();document.readyState==="loading"?window.addEventListener("DOMContentLoaded",()=>{ie()}):ie();
