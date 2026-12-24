import{n}from"./rolldown-runtime-DUjHZjTj.js";import{B as r,P as e}from"./components-Y1dj86rC.js";import{t}from"./button-CdEwWQQv.js";import{n as i,t as a}from"./Menu-DmGkixvw.js";function o(n,r){let e=n.target,t=e.parentElement.querySelectorAll(`solid-ui-menu-item`);for(let n of t)n.selected=!1;e.selected=!0,alert(r)}var s,c,l;function u(){return(u=n((()=>{e(),t(),i(),a(),s={title:`Basic UI/Menu`,render:()=>r`
        <solid-ui-menu>
            <solid-ui-button slot="trigger">
                Open Menu
            </solid-ui-button>

            <solid-ui-menu-item @solid-ui-select=${n=>o(n,`Selected One!`)}>One</solid-ui-menu-item>
            <solid-ui-menu-item @solid-ui-select=${n=>o(n,`Selected Two!`)}>Two</solid-ui-menu-item>
            <solid-ui-menu-item href="https://solidproject.org">External Link</solid-ui-menu-item>
        </solid-ui-menu>
    `},c={},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l=[`Primary`]})))()}u();export{c as Primary,l as __namedExportsOrder,s as default};