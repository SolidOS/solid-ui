import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{B as t,L as n,P as r}from"./components-JDerc0VS.js";import{t as i}from"./ErrorState-DgKtu-0O.js";var a,o,s,c,l;function u(){return(u=e((()=>{r(),i(),a={title:`Basic UI/Error State`,args:{title:`Something went wrong`,message:`We could not load this content. Please try again.`,details:``,linkText:``,linkHref:``},argTypes:{title:{control:`text`},message:{control:`text`},details:{control:`text`},linkText:{control:`text`},linkHref:{control:`text`}},render({title:e,message:r,details:i,linkText:a,linkHref:o}){return t`
      <solid-ui-error-state
        .title=${e}
        .message=${r}
      >
        ${i?t`<p>${i}</p>`:n}
        ${a&&o?t`
            <solid-ui-button
              variant="secondary"
              @click=${()=>{window.location.href=o}}
            >
              ${a}
            </solid-ui-button>
          `:n}
      </solid-ui-error-state>
    `}},o={},s={args:{title:`Some people could not be added`,message:`Your existing sharing settings were not changed. Review these WebIDs, then try saving again.`,details:`The profile could not be found or is not publicly readable.`}},c={args:{title:`This page is unavailable`,message:`The requested resource could not be loaded.`,linkText:`Open help`,linkHref:`https://solidproject.org/`}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Some people could not be added',
    message: 'Your existing sharing settings were not changed. Review these WebIDs, then try saving again.',
    details: 'The profile could not be found or is not publicly readable.'
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'This page is unavailable',
    message: 'The requested resource could not be loaded.',
    linkText: 'Open help',
    linkHref: 'https://solidproject.org/'
  }
}`,...c.parameters?.docs?.source}}},l=[`Primary`,`Detailed`,`WithRecoveryLink`]})))()}u();export{s as Detailed,o as Primary,c as WithRecoveryLink,l as __namedExportsOrder,a as default};