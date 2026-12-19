const e=require("../../widgets/buttons.cjs.js"),t=require("../../lib/components/decorators.cjs.js"),n=require("../../lib/components/web-component/WebComponent.cjs.js");require("../../lib/components/index.cjs.js");let r=require("lit"),i=require("lit/decorators.js"),a=require("solid-logic");require("../../widgets/index.cjs.js");let o=require("rdflib");require("../combobox/index.cjs.js"),require("../combobox-option/index.cjs.js"),require("../../_virtual/~icons/lucide/globe.cjs.js");const s=require("./AccessControlSharedAccess.styles.css.cjs.js"),c=require("./accessGrantDrafts.cjs.js");var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(e,t,n){I(e,t),t.set(e,n)}function I(e,t){if(t.has(e))throw TypeError(`Cannot initialize the same private elements twice on an object`)}function L(e,t,n){return e.set(z(e,t),n),n}function R(e,t){return e.get(z(e,t))}function z(e,t,n){if(typeof e==`function`?e===t:e.has(t))return arguments.length<3?t:n;throw TypeError(`Private element is not present on this object`)}function B(e,t,n){return(t=V(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function V(e){var t=H(e,`string`);return typeof t==`symbol`?t:t+``}function H(e,t){if(typeof e!=`object`&&typeof e!=`function`||!e)return e;for(var n,r,i=H.call,a=typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!=null,o=a?1:2;o--;)if((a||typeof(n=t===`string`==!o?e.valueOf:e.toString)==`function`)&&(typeof(r=a?i.call(n,e,t||`default`):i.call(n,e))!=`object`&&typeof r!=`function`||!r))return r;throw TypeError(a?`@@toPrimitive must return a primitive value.`:`Cannot convert object to primitive value`)}function U(e,t,n){typeof t==`symbol`&&(t=(t=t.description)===void 0?``:`[`+t+`]`);try{Object.defineProperty(e,"name",{configurable:!0,value:n?n+` `+t:t})}catch{}return e}function W(e){if(Object(e)!==e)throw TypeError(`right-hand side of 'in' should be an object, got `+(e===null?`null`:typeof e));return e}function G(e){return e}b=[t.customElement(`solid-ui-access-control-shared-access`)];var K;new(N=(f=new WeakMap,p=new WeakMap,m=new WeakMap,h=new WeakMap,g=new WeakMap,_=new WeakMap,P=(x=(0,i.property)({reflect:!0}),C=(0,i.property)({attribute:!1}),T=(0,i.property)({type:Boolean}),D=(0,i.property)({type:Boolean}),k=(0,i.property)({type:Boolean}),j=(0,i.state)(),`layout`),d=class extends (l=n){constructor(...e){super(...e),F(this,f,(v(this),S(this,`desktop`))),F(this,p,w(this,[])),F(this,m,E(this,!1)),F(this,h,O(this,!1)),F(this,g,A(this,!1)),F(this,_,M(this,``))}get[P](){return R(f,this)}set layout(e){L(f,this,e)}get accessGrantViewModels(){return R(p,this)}set accessGrantViewModels(e){L(p,this,e)}get disabled(){return R(m,this)}set disabled(e){L(m,this,e)}get showContainerScope(){return R(h,this)}set showContainerScope(e){L(h,this,e)}get advancedSharingOpen(){return R(g,this)}set advancedSharingOpen(e){L(g,this,e)}get searchValue(){return R(_,this)}set searchValue(e){L(_,this,e)}onSearchInput(e){let t=e.currentTarget;this.searchValue=typeof t?.value==`string`?t.value:``}onSearchSelect(e){let t=e.detail.option;if(typeof t.label!=`string`)return;let n=t.label.trim();this.searchValue=n}onAccessGrantRoleChange(e,t){let n=t.detail.option.value,r=typeof n==`string`?a.ACCESS_ROLES.find(e=>e===n):void 0;if(!r)return;let i={id:e,role:r};this.dispatchEvent(new CustomEvent(`access-grant-role-changed`,{detail:i,bubbles:!0,composed:!0}))}onAccessGrantScopeChange(e,t){let n=t.detail.option.value;(n===`folder+contents`||n===`folder`||n===`contents`)&&this.dispatchEvent(new CustomEvent(`access-grant-scope-changed`,{detail:{id:e,scope:n},bubbles:!0,composed:!0}))}getFilteredAccessGrants(){let e=this.searchValue.trim().toLowerCase();return this.accessGrantViewModels.filter(({subjectLabel:t,subjects:n})=>n.length?!e||t.toLowerCase().includes(e):!1)}renderAccessGrant(e){let t=e.authorizations?.some(e=>e.condition?.length)??!1;return(0,r.html)`
      <li>
        ${this.renderAuthorizationBadge(e.authorization,e.subjectLabel)}
        <h3>${e.subjectLabel}</h3>
        ${this.showContainerScope?(0,r.html)`
            <div class="access-scope-control">
              <solid-ui-combobox
                class="access-scope-select access-scope-select--compact"
                label="Applies To"
                .srOnlyLabel=${!0}
                .disabled=${this.disabled||e.role===`Mixed permissions`||t}
                .value=${e.scope??`folder+contents`}
                @change=${t=>this.onAccessGrantScopeChange(e.id,t)}
              >
                <solid-ui-combobox-option value="folder+contents">Folder And Contents</solid-ui-combobox-option>
                <solid-ui-combobox-option value="folder">Folder Only</solid-ui-combobox-option>
                <solid-ui-combobox-option value="contents">Contents Only</solid-ui-combobox-option>
              </solid-ui-combobox>
            </div>
          `:r.nothing}
        ${this.renderAuthorizationRole(e)}
      </li>
    `}renderAuthorizationBadge(e,t){let n=this.getAuthorizationBadge(e,t);return(0,r.html)`
      <div class="access-grants-image access-grants-image--${n.kind}">
        ${n.image?(0,r.html)`<img src=${n.image} alt="" aria-hidden="true" />`:n.kind===`origin`?(0,r.html)`<icon-lucide-globe aria-hidden="true"></icon-lucide-globe>`:(0,r.html)`<span aria-hidden="true">${n.text}</span>`}
      </div>
    `}getAuthorizationBadge(t,n){let r=t.agent[0];if(r){let t=e.findImage((0,o.sym)(r));return{kind:`agent`,image:t,text:t?``:this.getInitials(n,2)}}if(t.agentGroup[0])return{kind:`agentGroup`,text:this.getInitials(n,1)};let i=t.agentClass[0];if(i){let t=e.findImage((0,o.sym)(i));return{kind:`agentClass`,image:t,text:t?``:this.getInitials(n,2)}}return t.origin[0]?{kind:`origin`,text:`O`,image:``}:{kind:`unknown`,text:`?`}}getInitials(e,t=2){return(e.split(/\s+/).filter(Boolean).slice(0,t).map(e=>e[0]).join(``)||e.slice(0,t)).toUpperCase()}renderAuthorizationRole(e){let t=e.authorizations?.some(e=>e.condition?.length)??!1;if(e.role===`Mixed permissions`||t){let t=c.getMixedPermissionsMessage(e.authorizations);return(0,r.html)`
        <span
          class="access-role-readonly"
          role="status"
          title=${t}
        >
          Mixed permissions
          <span class="sr-only">${t}</span>
        </span>
      `}return(0,r.html)`
      <solid-ui-combobox
        class="access-role-select access-role-select--compact access-grants-role access-grants-role--editable ${e.role===`Owner`?`access-grants-role--owner`:``}"
        label="Access role for ${e.subjectLabel}"
        .srOnlyLabel=${!0}
        .disabled=${this.disabled}
        .value=${e.role}
        @change=${t=>this.onAccessGrantRoleChange(e.id,t)}
      >
        ${this.renderGrantRoleOptions()}
      </solid-ui-combobox>
    `}renderGrantRoleOptions(){return a.ACCESS_ROLES.map(e=>(0,r.html)`
      <solid-ui-combobox-option value=${e}>${e}</solid-ui-combobox-option>
    `)}render(){let e=this.getFilteredAccessGrants();return(0,r.html)`
      <section aria-labelledby="access-grants-heading">
        <div class="access-grants-header">
          <h2 id="access-grants-heading">Shared with</h2>
          <solid-ui-combobox
            class="access-grants-search-input"
            label="Search access grants"
            .srOnlyLabel=${!0}
            .value=${this.searchValue}
            placeholder="Search"
            @input=${this.onSearchInput}
            @change=${this.onSearchSelect}
          >
            ${this.accessGrantViewModels.filter(({subjects:e})=>e.length>0).map(({subjectLabel:e})=>(0,r.html)`
                <solid-ui-combobox-option .value=${e}>
                  ${e}
                </solid-ui-combobox-option>
              `)}
          </solid-ui-combobox>
        </div>
        <div class="access-grants-list">
          <ul>
            ${e.length>0?e.map(e=>this.renderAccessGrant(e)):(0,r.html)`<li>No access grants</li>`}
          </ul>
        </div>
      </section>
    `}},{e:[S,w,E,O,A,M,v],c:[K,y]}=function(e,t,n,r,i,a){function o(e,t,n){return function(r,i){return n&&n(r),e[t].call(r,i)}}function s(e,t){for(var n=0;n<e.length;n++)e[n].call(t);return t}function c(e,t,n,r){if(typeof e!=`function`&&(r||e!==void 0))throw TypeError(t+` must `+(n||`be`)+` a function`+(r?``:` or undefined`));return e}function l(e,t,n,r,i,a,s,l,u,d,f,p,m){function h(e){if(!m(e))throw TypeError(`Attempted to access private element on non-instance`)}var g,_=t[0],v=t[3],y=!l;if(!y){n||Array.isArray(_)||(_=[_]);var b={},x=[],S=i===3?`get`:i===4||p?`set`:`value`;d?(f||p?b={get:U(function(){return v(this)},r,`get`),set:function(e){t[4](this,e)}}:b[S]=v,f||U(b[S],r,i===2?``:S)):f||(b=Object.getOwnPropertyDescriptor(e,r))}for(var C=e,w=_.length-1;w>=0;w-=n?2:1){var T=_[w],E=n?_[w-1]:void 0,D={},O={kind:[`field`,`accessor`,`method`,`getter`,`setter`,`class`][i],name:r,metadata:a,addInitializer:function(e,t){if(e.v)throw Error(`attempted to call addInitializer after decoration was finished`);c(t,`An initializer`,`be`,!0),s.push(t)}.bind(null,D)};try{if(y)(g=c(T.call(E,C,O),`class decorators`,`return`))&&(C=g);else{var k,A;O.static=u,O.private=d,d?i===2?k=function(e){return h(e),b.value}:(i<4&&(k=o(b,`get`,h)),i!==3&&(A=o(b,`set`,h))):(k=function(e){return e[r]},(i<2||i===4)&&(A=function(e,t){e[r]=t}));var j=O.access={has:d?m.bind():function(e){return r in e}};if(k&&(j.get=k),A&&(j.set=A),C=T.call(E,p?{get:b.get,set:b.set}:b[S],O),p){if(typeof C==`object`&&C)(g=c(C.get,`accessor.get`))&&(b.get=g),(g=c(C.set,`accessor.set`))&&(b.set=g),(g=c(C.init,`accessor.init`))&&x.push(g);else if(C!==void 0)throw TypeError(`accessor decorators must return an object with get, set, or init properties or void 0`)}else c(C,(f?`field`:`method`)+` decorators`,`return`)&&(f?x.push(C):b[S]=C)}}finally{D.v=!0}}return(f||p)&&l.push(function(e,t){for(var n=x.length-1;n>=0;n--)t=x[n].call(e,t);return t}),f||y||(d?p?l.push(o(b,`get`),o(b,`set`)):l.push(i===2?b[S]:o.call.bind(b[S])):Object.defineProperty(e,r,b)),C}function u(e,t){return Object.defineProperty(e,Symbol.metadata||Symbol.for(`Symbol.metadata`),{configurable:!0,enumerable:!0,value:t})}if(arguments.length>=6)var d=a[Symbol.metadata||Symbol.for(`Symbol.metadata`)];var f=Object.create(d??null),p=function(e,t,n,r){var i,a,o=[],c=function(t){return W(t)===e},u=new Map;function d(e){e&&o.push(s.bind(null,e))}for(var f=0;f<t.length;f++){var p=t[f];if(Array.isArray(p)){var m=p[1],h=p[2],g=p.length>3,_=16&m,v=!!(8&m),y=(m&=7)==0,b=h+`/`+v;if(!y&&!g){var x=u.get(b);if(!0===x||x===3&&m!==4||x===4&&m!==3)throw Error(`Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: `+h);u.set(b,!(m>2)||m)}l(v?e:e.prototype,p,_,g?`#`+h:V(h),m,r,v?a||=[]:i||=[],o,v,g,y,m===1,v&&g?c:n)}}return d(i),d(a),o}(e,t,i,f);return n.length||u(e,f),{e:p,get c(){var t=[];return n.length&&[u(l(e,[n],r,e.name,5,f,t),f),s.bind(null,t,e)]}}}(d,[[x,1,`layout`],[C,1,`accessGrantViewModels`],[T,1,`disabled`],[D,1,`showContainerScope`],[k,1,`advancedSharingOpen`],[j,1,`searchValue`]],b,0,void 0,l),d),u=class extends G{constructor(){super(K),B(this,`styles`,s),y()}},B(u,N,void 0),u),module.exports=K;
//# sourceMappingURL=AccessControlSharedAccess.cjs.js.map