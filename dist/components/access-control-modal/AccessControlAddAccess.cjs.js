const e=require("../../lib/components/decorators.cjs.js"),l=require("../../lib/components/web-component/WebComponent.cjs.js");require("../../lib/components/index.cjs.js");let c=require("lit"),t=require("lit/decorators.js"),i=require("solid-logic");require("../../_virtual/~icons/lucide/circle-x.cjs.js"),require("../../_virtual/~icons/lucide/globe.cjs.js"),require("../button/index.cjs.js"),require("../combobox/index.cjs.js"),require("../combobox-option/index.cjs.js"),require("../people-picker/index.cjs.js");const a=require("./AccessControlAddAccess.styles.css.cjs.js"),o=require("./accessTargetResolver.cjs.js");var s,n,r,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(e,t,n){ee(e,t),t.set(e,n)}function ee(e,t){if(t.has(e))throw TypeError(`Cannot initialize the same private elements twice on an object`)}function K(e,t,n){return e.set(J(e,t),n),n}function q(e,t){return e.get(J(e,t))}function J(e,t,n){if(typeof e==`function`?e===t:e.has(t))return arguments.length<3?t:n;throw TypeError(`Private element is not present on this object`)}function Y(e,t,n){return(t=X(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function X(e){var t=Z(e,`string`);return typeof t==`symbol`?t:t+``}function Z(e,t){if(typeof e!=`object`&&typeof e!=`function`||!e)return e;for(var n,r,i=Z.call,a=typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!=null,o=a?1:2;o--;)if((a||typeof(n=t===`string`==!o?e.valueOf:e.toString)==`function`)&&(typeof(r=a?i.call(n,e,t||`default`):i.call(n,e))!=`object`&&typeof r!=`function`||!r))return r;throw TypeError(a?`@@toPrimitive must return a primitive value.`:`Cannot convert object to primitive value`)}function Q(e,t,n){typeof t==`symbol`&&(t=(t=t.description)===void 0?``:`[`+t+`]`);try{Object.defineProperty(e,"name",{configurable:!0,value:n?n+` `+t:t})}catch{}return e}function te(e){if(Object(e)!==e)throw TypeError(`right-hand side of 'in' should be an object, got `+(e===null?`null`:typeof e));return e}function ne(e){return e}S=[e.customElement(`solid-ui-access-control-add-access`)];var $;new(U=(u=new WeakMap,d=new WeakMap,f=new WeakMap,p=new WeakMap,m=new WeakMap,h=new WeakMap,g=new WeakMap,_=new WeakMap,v=new WeakMap,y=new WeakMap,W=(C=(0,t.property)({reflect:!0}),T=(0,t.property)({attribute:!1}),D=(0,t.property)({attribute:!1}),k=(0,t.property)({attribute:!1}),j=(0,t.property)({attribute:!1}),N=(0,t.property)({type:Boolean}),F=(0,t.property)({attribute:!1}),L=(0,t.property)({type:Boolean}),z=(0,t.property)({type:Boolean}),V=(0,t.query)(`.access-role-select--top`),`layout`),r=class extends (s=l){constructor(...e){super(...e),G(this,u,(b(this),w(this,`desktop`))),G(this,d,E(this,``)),G(this,f,O(this,`No Access`)),G(this,p,A(this,[])),G(this,m,M(this,``)),G(this,h,P(this,!1)),G(this,g,I(this,[])),G(this,_,R(this,!1)),G(this,v,B(this,!1)),G(this,y,H(this,null))}get[W](){return q(u,this)}set layout(e){K(u,this,e)}get principalInputValue(){return q(d,this)}set principalInputValue(e){K(d,this,e)}get addAccessRoleValue(){return q(f,this)}set addAccessRoleValue(e){K(f,this,e)}get pendingAccessGrants(){return q(p,this)}set pendingAccessGrants(e){K(p,this,e)}get inputError(){return q(m,this)}set inputError(e){K(m,this,e)}get disabled(){return q(h,this)}set disabled(e){K(h,this,e)}get directorySources(){return q(g,this)}set directorySources(e){K(g,this,e)}get showAdvancedToggle(){return q(_,this)}set showAdvancedToggle(e){K(_,this,e)}get advancedSharingOpen(){return q(v,this)}set advancedSharingOpen(e){K(v,this,e)}get roleCombobox(){return q(y,this)}set roleCombobox(e){K(y,this,e)}focusAdvancedToggle(){this.renderRoot.querySelector(`.access-control-advanced-toggle`)?.focus()}updated(e){super.updated(e);let t=this.roleCombobox;e.has(`addAccessRoleValue`)&&t&&t.value!==this.addAccessRoleValue&&(t.value=this.addAccessRoleValue)}onAdvancedSharingToggle(){this.dispatchEvent(new CustomEvent(`advanced-sharing-changed`,{detail:{open:!this.advancedSharingOpen},bubbles:!0,composed:!0}))}onPeopleInput(e){this.dispatchEvent(new CustomEvent(`target-input`,{detail:e.detail,bubbles:!0,composed:!0}))}onPersonSelected(e){let t=e.detail.option;typeof t.value==`string`&&this.dispatchEvent(new CustomEvent(`target-selected`,{detail:{value:t.value,label:t.label,subjectType:t.metadata?.subjectType,targetKind:t.targetKind},bubbles:!0,composed:!0}))}onRoleChange(e){let t=e.detail.option.value,n=typeof t==`string`?i.ACCESS_ROLES.find(e=>e===t):void 0;if(n&&(this.dispatchEvent(new CustomEvent(`role-changed`,{detail:{role:n},bubbles:!0,composed:!0})),this.roleCombobox)){this.roleCombobox.value=`No Access`;let e=this.roleCombobox.shadowRoot?.querySelector(`input`);e&&(e.value=`No Access`)}}render(){return(0,c.html)`
      <section class="access-grants-form" aria-label="Add access">
        <div class="access-grants-form-heading">
          <p>Add person, group or software agent URL.</p>
          ${this.showAdvancedToggle?(0,c.html)`
              <button
                type="button"
                class="access-control-advanced-toggle"
                role="switch"
                aria-checked=${this.advancedSharingOpen?`true`:`false`}
                @click=${this.onAdvancedSharingToggle}
              >
                <span class="access-control-switch-track" aria-hidden="true">
                  <span class="access-control-switch-thumb"></span>
                </span>
                <span>Advanced</span>
              </button>
            `:c.nothing}
        </div>
        <div class="access-grants-form-main">
          <div class="access-grants-input">
            <solid-ui-people-picker
              .disabled=${this.disabled}
              label="Add person, group or software agent URL."
              placeholder="Paste a link or enter a name"
              .value=${this.principalInputValue}
              .directorySources=${this.directorySources}
              .maxFriendDistance=${0}
              .optionsProvider=${o.accessPrincipalOptionsProvider}
              @people-input=${this.onPeopleInput}
              @person-selected=${this.onPersonSelected}
            ></solid-ui-people-picker>
            ${this.inputError?(0,c.html)`<p class="access-principal-error" role="alert">${this.inputError}</p>`:c.nothing}
            ${this.renderPendingAccessGrants()}
          </div>
          <solid-ui-combobox
            class="access-role-select access-role-select--top"
            label="Access role for added people"
            .srOnlyLabel=${!0}
            .disabled=${this.disabled||!this.pendingAccessGrants.length}
            .value=${this.addAccessRoleValue}
            @change=${this.onRoleChange}
          >
            ${i.ACCESS_ROLES.map(e=>(0,c.html)`
                <solid-ui-combobox-option value=${e}>${e}</solid-ui-combobox-option>
              `)}
          </solid-ui-combobox>
        </div>
      </section>
    `}onPendingGrantRemove(e){this.dispatchEvent(new CustomEvent(`pending-grant-removed`,{detail:{index:e},bubbles:!0,composed:!0}))}renderPendingAccessGrants(){return this.pendingAccessGrants.length?(0,c.html)`
      <div class="access-grants-pending">
        ${this.pendingAccessGrants.map((e,t)=>(0,c.html)`
          <div class="access-grants-pending-item">
            <span class="access-grants-pending-item-label">
              ${e.targetKind===`trustedApp`?(0,c.html)`<icon-lucide-globe style="width: 13px; height: 13px; vertical-align: -2px;"></icon-lucide-globe>`:c.nothing}
              ${e.label}
            </span>
            <solid-ui-button
              type="button"
              variant="ghost"
              class="access-grants-pending-item-remove"
              ?disabled=${this.disabled}
              @click=${()=>this.onPendingGrantRemove(t)}
            >
              <span class="sr-only">Remove ${e.label}</span>
              <icon-lucide-circle-x slot="icon"></icon-lucide-circle-x>
            </solid-ui-button>
          </div>
        `)}
      </div>
    `:c.nothing}},{e:[w,E,O,A,M,P,I,R,B,H,b],c:[$,x]}=function(e,t,n,r,i,a){function o(e,t,n){return function(r,i){return n&&n(r),e[t].call(r,i)}}function s(e,t){for(var n=0;n<e.length;n++)e[n].call(t);return t}function c(e,t,n,r){if(typeof e!=`function`&&(r||e!==void 0))throw TypeError(t+` must `+(n||`be`)+` a function`+(r?``:` or undefined`));return e}function l(e,t,n,r,i,a,s,l,u,d,f,p,m){function h(e){if(!m(e))throw TypeError(`Attempted to access private element on non-instance`)}var g,_=t[0],v=t[3],y=!l;if(!y){n||Array.isArray(_)||(_=[_]);var b={},x=[],S=i===3?`get`:i===4||p?`set`:`value`;d?(f||p?b={get:Q(function(){return v(this)},r,`get`),set:function(e){t[4](this,e)}}:b[S]=v,f||Q(b[S],r,i===2?``:S)):f||(b=Object.getOwnPropertyDescriptor(e,r))}for(var C=e,w=_.length-1;w>=0;w-=n?2:1){var T=_[w],E=n?_[w-1]:void 0,D={},O={kind:[`field`,`accessor`,`method`,`getter`,`setter`,`class`][i],name:r,metadata:a,addInitializer:function(e,t){if(e.v)throw Error(`attempted to call addInitializer after decoration was finished`);c(t,`An initializer`,`be`,!0),s.push(t)}.bind(null,D)};try{if(y)(g=c(T.call(E,C,O),`class decorators`,`return`))&&(C=g);else{var k,A;O.static=u,O.private=d,d?i===2?k=function(e){return h(e),b.value}:(i<4&&(k=o(b,`get`,h)),i!==3&&(A=o(b,`set`,h))):(k=function(e){return e[r]},(i<2||i===4)&&(A=function(e,t){e[r]=t}));var j=O.access={has:d?m.bind():function(e){return r in e}};if(k&&(j.get=k),A&&(j.set=A),C=T.call(E,p?{get:b.get,set:b.set}:b[S],O),p){if(typeof C==`object`&&C)(g=c(C.get,`accessor.get`))&&(b.get=g),(g=c(C.set,`accessor.set`))&&(b.set=g),(g=c(C.init,`accessor.init`))&&x.push(g);else if(C!==void 0)throw TypeError(`accessor decorators must return an object with get, set, or init properties or void 0`)}else c(C,(f?`field`:`method`)+` decorators`,`return`)&&(f?x.push(C):b[S]=C)}}finally{D.v=!0}}return(f||p)&&l.push(function(e,t){for(var n=x.length-1;n>=0;n--)t=x[n].call(e,t);return t}),f||y||(d?p?l.push(o(b,`get`),o(b,`set`)):l.push(i===2?b[S]:o.call.bind(b[S])):Object.defineProperty(e,r,b)),C}function u(e,t){return Object.defineProperty(e,Symbol.metadata||Symbol.for(`Symbol.metadata`),{configurable:!0,enumerable:!0,value:t})}if(arguments.length>=6)var d=a[Symbol.metadata||Symbol.for(`Symbol.metadata`)];var f=Object.create(d??null),p=function(e,t,n,r){var i,a,o=[],c=function(t){return te(t)===e},u=new Map;function d(e){e&&o.push(s.bind(null,e))}for(var f=0;f<t.length;f++){var p=t[f];if(Array.isArray(p)){var m=p[1],h=p[2],g=p.length>3,_=16&m,v=!!(8&m),y=(m&=7)==0,b=h+`/`+v;if(!y&&!g){var x=u.get(b);if(!0===x||x===3&&m!==4||x===4&&m!==3)throw Error(`Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: `+h);u.set(b,!(m>2)||m)}l(v?e:e.prototype,p,_,g?`#`+h:X(h),m,r,v?a||=[]:i||=[],o,v,g,y,m===1,v&&g?c:n)}}return d(i),d(a),o}(e,t,i,f);return n.length||u(e,f),{e:p,get c(){var t=[];return n.length&&[u(l(e,[n],r,e.name,5,f,t),f),s.bind(null,t,e)]}}}(r,[[C,1,`layout`],[T,1,`principalInputValue`],[D,1,`addAccessRoleValue`],[k,1,`pendingAccessGrants`],[j,1,`inputError`],[N,1,`disabled`],[F,1,`directorySources`],[L,1,`showAdvancedToggle`],[z,1,`advancedSharingOpen`],[V,1,`roleCombobox`]],S,0,void 0,s),r),n=class extends ne{constructor(){super($),Y(this,`styles`,a),x()}},Y(n,U,void 0),n),module.exports=$;
//# sourceMappingURL=AccessControlAddAccess.cjs.js.map