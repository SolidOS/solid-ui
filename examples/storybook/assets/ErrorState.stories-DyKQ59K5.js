import{n}from"./rolldown-runtime-DUjHZjTj.js";import{B as i,L as e,P as r}from"./components-Ckn2xeDZ.js";import{t}from"./ErrorState-Drf8QjS3.js";var a,o,s,c,l;function u(){return(u=n((()=>{r(),t(),a={title:`Basic UI/Error State`,args:{title:`Something went wrong`,message:`We could not load this content. Please try again.`,details:``,linkText:``,linkHref:``},argTypes:{title:{control:`text`},message:{control:`text`},details:{control:`text`},linkText:{control:`text`},linkHref:{control:`text`}},render({title:n,message:r,details:t,linkText:a,linkHref:o}){return i`
      <solid-ui-error-state
        .title=${n}
        .message=${r}
      >
        ${t?i`<p>${t}</p>`:e}
        ${a&&o?i`
            <solid-ui-button
              variant="secondary"
              @click=${()=>{window.location.href=o}}
            >
              ${a}
            </solid-ui-button>
          `:e}
      </solid-ui-error-state>
    `}},o={},s={args:{title:`Some people could not be added`,message:`Your existing sharing settings were not changed. Review these WebIDs, then try saving again.`,details:`The profile could not be found or is not publicly readable.`}},c={args:{title:`This page is unavailable`,message:`The requested resource could not be loaded.`,linkText:`Open help`,linkHref:`https://solidproject.org/`}},l=[`Primary`,`Detailed`,`WithRecoveryLink`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}}})))()}u();export{s as Detailed,o as Primary,c as WithRecoveryLink,l as __namedExportsOrder,a as default};