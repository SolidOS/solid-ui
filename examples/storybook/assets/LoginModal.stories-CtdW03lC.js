import{n}from"./rolldown-runtime-DUjHZjTj.js";import{B as o,P as e}from"./components-Y1dj86rC.js";import{t}from"./storybook-BQJ2-jPJ.js";import{n as i,r}from"./auth-e-pLIibE.js";import{a,s}from"./dialog-footer-C99lsms9.js";import{t as c}from"./button-CdEwWQQv.js";function l(n,o){return n}var u,d,f,p,m;function h(){return(h=n((()=>{e(),t(),a(),c(),r(),u={title:`Solid/Login Modal`,parameters:{docs:{source:{language:`ts`,code:`
            import { showDialog } from 'solid-ui';
            import LoginModal from 'solid-ui/components/login-modal';

            await showDialog<LoginModal>(html\`<solid-ui-login-modal></solid-ui-login-modal>\`);
        `}}}},d={render:()=>o`
    <solid-ui-button @click=${()=>s(i)}>Open</solid-ui-button>
  `},f={render:()=>o`
    <solid-ui-button @click=${async()=>{let n=l(s(i),[`submitting`]);n.submitting=!0}}>Open</solid-ui-button>
  `},p={render:()=>o`
    <solid-ui-button @click=${async()=>{let n=l(s(i),[`failed`]);n.failed=!0}}>Open</solid-ui-button>
  `},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <solid-ui-button @click=\${() => showDialog(LoginModal)}>Open</solid-ui-button>
  \`
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <solid-ui-button @click=\${async () => {
    const dialog = showDialog(LoginModal);
    const dialogInternals = internals(dialog, ['submitting']);
    dialogInternals.submitting = true;
  }}>Open</solid-ui-button>
  \`
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <solid-ui-button @click=\${async () => {
    const dialog = showDialog(LoginModal);
    const dialogInternals = internals(dialog, ['failed']);
    dialogInternals.failed = true;
  }}>Open</solid-ui-button>
  \`
}`,...p.parameters?.docs?.source}}},m=[`Primary`,`Loading`,`Failed`]})))()}h();export{p as Failed,f as Loading,d as Primary,m as __namedExportsOrder,u as default};