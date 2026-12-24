import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{B as t,M as n,P as r,i,p,t as o,u}from"./components-Y1dj86rC.js";import{a,n as l,r as d,s,t as f}from"./dialog-footer-C99lsms9.js";import{t as c}from"./button-CdEwWQQv.js";function m(e,t,n){if(typeof e==`function`?e===t:e.has(t))return arguments.length<3?t:n;throw TypeError(`Private element is not present on this object`)}function h(e){var t=g(e,`string`);return typeof t==`symbol`?t:t+``}function g(e,t){if(typeof e!=`object`&&typeof e!=`function`||!e)return e;for(var n,r,i=g.call,p=typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!=null,o=p?1:2;o--;)if((p||typeof(n=t===`string`==!o?e.valueOf:e.toString)==`function`)&&(typeof(r=p?i.call(n,e,t||`default`):i.call(n,e))!=`object`&&typeof r!=`function`||!r))return r;throw TypeError(p?`@@toPrimitive must return a primitive value.`:`Cannot convert object to primitive value`)}function _(e,t,n){typeof t==`symbol`&&(t=(t=t.description)===void 0?``:`[`+t+`]`);try{Object.defineProperty(e,"name",{configurable:!0,value:n?n+` `+t:t})}catch{}return e}var v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{o(),r(),i(),c(),d(),l(),f(),S=[n(`solid-ui-sample-modal`)],D=new WeakMap,T=(C=u({type:String}),`message`),O=class extends (v=p){constructor(...e){super(...e),function(e,t,n){(function(e,t){if(t.has(e))throw TypeError(`Cannot initialize the same private elements twice on an object`)})(e,t),t.set(e,n)}(this,D,(b(this),w(this,``)))}get[T](){return function(e,t){return e.get(m(e,t))}(D,this)}set message(e){{let t=D,n=this;t.set(m(t,n),e)}}render(){return t`
        <solid-ui-dialog title="Sample Modal">
            <solid-ui-dialog-content>
                ${this.message}
            </solid-ui-dialog-content>
            <solid-ui-dialog-footer>
                <solid-ui-button @click=${()=>this.close(`red`)}>Red</solid-ui-button>
                <solid-ui-button @click=${()=>this.close(`green`)}>Green</solid-ui-button>
                <solid-ui-button @click=${()=>this.close(`blue`)}>Blue</solid-ui-button>
            </solid-ui-dialog-footer>
        </solid-ui-dialog>
    `}},y=O,{e:[w,b],c:[E,x]}=function(e,t,n,r,i,p){function o(e,t,n){return function(r,i){return n&&n(r),e[t].call(r,i)}}function u(e,t){for(var n=0;n<e.length;n++)e[n].call(t);return t}function a(e,t,n,r){if(typeof e!=`function`&&(r||e!==void 0))throw TypeError(t+` must `+(n||`be`)+` a function`+(r?``:` or undefined`));return e}function l(e,t,n,r,i,p,u,l,d,s,f,c,m){function h(e){if(!m(e))throw TypeError(`Attempted to access private element on non-instance`)}var g,v=t[0],y=t[3],b=!l;if(!b){n||Array.isArray(v)||(v=[v]);var x={},S=[],C=i===3?`get`:i===4||c?`set`:`value`;s?(f||c?x={get:_(function(){return y(this)},r,`get`),set:function(e){t[4](this,e)}}:x[C]=y,f||_(x[C],r,i===2?``:C)):f||(x=Object.getOwnPropertyDescriptor(e,r))}for(var w=e,T=v.length-1;T>=0;T-=n?2:1){var E=v[T],D=n?v[T-1]:void 0,O={},k={kind:[`field`,`accessor`,`method`,`getter`,`setter`,`class`][i],name:r,metadata:p,addInitializer:function(e,t){if(e.v)throw Error(`attempted to call addInitializer after decoration was finished`);a(t,`An initializer`,`be`,!0),u.push(t)}.bind(null,O)};try{if(b)(g=a(E.call(D,w,k),`class decorators`,`return`))&&(w=g);else{var A,j;k.static=d,k.private=s,s?i===2?A=function(e){return h(e),x.value}:(i<4&&(A=o(x,`get`,h)),i!==3&&(j=o(x,`set`,h))):(A=function(e){return e[r]},(i<2||i===4)&&(j=function(e,t){e[r]=t}));var M=k.access={has:s?m.bind():function(e){return r in e}};if(A&&(M.get=A),j&&(M.set=j),w=E.call(D,c?{get:x.get,set:x.set}:x[C],k),c){if(typeof w==`object`&&w)(g=a(w.get,`accessor.get`))&&(x.get=g),(g=a(w.set,`accessor.set`))&&(x.set=g),(g=a(w.init,`accessor.init`))&&S.push(g);else if(w!==void 0)throw TypeError(`accessor decorators must return an object with get, set, or init properties or void 0`)}else a(w,(f?`field`:`method`)+` decorators`,`return`)&&(f?S.push(w):x[C]=w)}}finally{O.v=!0}}return(f||c)&&l.push(function(e,t){for(var n=S.length-1;n>=0;n--)t=S[n].call(e,t);return t}),f||b||(s?c?l.push(o(x,`get`),o(x,`set`)):l.push(i===2?x[C]:o.call.bind(x[C])):Object.defineProperty(e,r,x)),w}function d(e,t){return Object.defineProperty(e,Symbol.metadata||Symbol.for(`Symbol.metadata`),{configurable:!0,enumerable:!0,value:t})}if(arguments.length>=6)var s=p[Symbol.metadata||Symbol.for(`Symbol.metadata`)];var f=Object.create(s??null),c=function(e,t,n,r){var i,p,o=[],a=function(t){return function(e){if(Object(e)!==e)throw TypeError(`right-hand side of 'in' should be an object, got `+(e===null?`null`:typeof e));return e}(t)===e},d=new Map;function s(e){e&&o.push(u.bind(null,e))}for(var f=0;f<t.length;f++){var c=t[f];if(Array.isArray(c)){var m=c[1],g=c[2],_=c.length>3,v=16&m,y=!!(8&m),b=(m&=7)==0,x=g+`/`+y;if(!b&&!_){var S=d.get(x);if(!0===S||S===3&&m!==4||S===4&&m!==3)throw Error(`Attempted to decorate a public method/accessor that has the same name as a previously decorated public method/accessor. This is not currently supported by the decorators plugin. Property name was: `+g);d.set(x,!(m>2)||m)}l(y?e:e.prototype,c,v,_?`#`+g:h(g),m,r,y?p||=[]:i||=[],o,y,_,b,m===1,y&&_?a:n)}}return s(i),s(p),o}(e,t,i,f);return n.length||d(e,f),{e:c,get c(){var t=[];return n.length&&[d(l(e,[n],r,e.name,5,f,t),f),u.bind(null,t,e)]}}}(y,[[C,1,`message`]],S,0,void 0,v),x()})))()}var A;function j(){return(j=e((()=>{k(),A=E})))()}var M,N,P;function F(){return(F=e((()=>{r(),a(),c(),j(),M={title:`Advanced/Dialogs`,parameters:{docs:{source:{language:`ts`,code:`
            import { customElement, DialogComponent, showDialog } from 'solid-ui'
            import { html } from 'lit'
            import { property } from 'lit/decorators.js'

            import 'solid-ui/components/button'
            import 'solid-ui/components/dialog'
            import 'solid-ui/components/dialog-content'
            import 'solid-ui/components/dialog-footer'

            @customElement('solid-ui-sample-modal')
            export class SampleModal extends DialogComponent<'red' | 'green' | 'blue'> {
                @property({ type: String })
                accessor message: string = ''

                protected render () {
                    return html\`
                        <solid-ui-dialog title=\${this.title}>
                            <solid-ui-dialog-content>
                                \${this.message}
                            </solid-ui-dialog-content>
                            <solid-ui-dialog-footer>
                                <solid-ui-button @click=\${() => this.close('red')}>Red</solid-ui-button>
                                <solid-ui-button @click=\${() => this.close('green')}>Green</solid-ui-button>
                                <solid-ui-button @click=\${() => this.close('blue')}>Blue</solid-ui-button>
                            </solid-ui-dialog-footer>
                        </solid-ui-dialog>
                    \`
                }
            }

            await showDialog(SampleModal, {
                props: {
                    message: 'Choose your favorite color:',
                },
                onClose: (result) => alert(\`You chose \${result || 'none'}!\`),
            });
        `},description:{component:`Solid UI implements a Dialog System that allows to render dialogs dynamically, instead of declaring them inline.

This works using \`<solid-ui-dialogs-root>\` to orchestrate the opening and closing of dialogs under the hood. If
you're using \`<solid-ui-provider>\`, it comes configured out of the box.

Give each dialog a title; it is also used as the native dialog's accessible name.`}}}},N={render:()=>t`
    <solid-ui-button @click=${()=>s(A,{props:{message:`Choose your favorite color:`},onClose:e=>alert(`You chose ${e||`none`}!`)})}>Open Modal</solid-ui-button>
  `},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <solid-ui-button @click=\${() => showDialog(SampleModal, {
    props: {
      message: 'Choose your favorite color:'
    },
    onClose: result => alert(\`You chose \${result || 'none'}!\`)
  })}>Open Modal</solid-ui-button>
  \`
}`,...N.parameters?.docs?.source}}},P=[`Primary`]})))()}F();export{N as Primary,P as __namedExportsOrder,M as default};