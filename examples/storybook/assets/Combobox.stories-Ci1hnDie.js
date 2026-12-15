import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{B as t,P as n}from"./components-BZkm6qaK.js";import{n as r,r as i,t as a}from"./combobox-option-Cnto5U9W.js";import{t as o}from"./user-round-CUi1KhhI.js";var s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i(),a(),o(),s=r(async e=>{let{data:t}=await(await fetch(`https://beta.pokeapi.co/graphql/v1beta`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({query:`
        query searchPokemon($search: String!) {
          pokemon_v2_pokemon(where: {name: {_ilike: $search}}, limit: 20) {
            id
            name
          }
        }
      `,variables:{search:`%${e}%`}})})).json();return t.pokemon_v2_pokemon.map(e=>({value:e.id.toString(),label:e.name.charAt(0).toUpperCase()+e.name.slice(1)}))}),c={title:`Basic UI/Combobox`,args:{label:`What is the best food?`,options:`Pizza, Ramen, Tacos`,asyncJSOptions:!1,asyncHtmlOptions:!1,srOnlyLabel:!1},argTypes:{label:{control:`text`},options:{control:`text`},asyncJSOptions:{control:`boolean`},asyncHtmlOptions:{control:`boolean`},srOnlyLabel:{control:`boolean`}},render({label:e,options:n,asyncJSOptions:r,asyncHtmlOptions:i,srOnlyLabel:a}){if(r)return t`<solid-ui-combobox label="${e}" .srOnlyLabel=${a} .asyncOptionsProvider=${s}></solid-ui-combobox>`;if(i)return t`
        <solid-ui-combobox
          label=${e}
          .srOnlyLabel=${a}
          async-options-url="https://api.disneyapi.dev/character?name=%search%"
          async-options-results-field="data"
          async-options-label-field="name"
          async-options-value-field="_id"
        ></solid-ui-combobox>
      `;let o=n.split(`,`).map(e=>e.trim());return t`
      <solid-ui-combobox label="${e}" .srOnlyLabel=${a}>
        ${o.map((e,n)=>t`${n===0?``:`        `}<solid-ui-combobox-option value="${e}">${e}</solid-ui-combobox-option>\n`)}
      </solid-ui-combobox>
    `}},l={},u={args:{label:`Who is the best Pokemon?`,asyncJSOptions:!0}},d={args:{label:`Who is the best Disney character?`,asyncHtmlOptions:!0}},f={render:()=>t`
    <solid-ui-combobox
      label="Choose a person"
      .asyncOptionsProvider=${r(async()=>[{value:`alice`,label:`Alice`,icon:t`<icon-lucide-user-round></icon-lucide-user-round>`},{value:`bob`,label:`Bob`}])}
    ></solid-ui-combobox>
  `},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Who is the best Pokemon?',
    asyncJSOptions: true
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Who is the best Disney character?',
    asyncHtmlOptions: true
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <solid-ui-combobox
      label="Choose a person"
      .asyncOptionsProvider=\${defineAsyncComboboxOptionsProvider(async () => [{
    value: 'alice',
    label: 'Alice',
    icon: html\`<icon-lucide-user-round></icon-lucide-user-round>\`
  }, {
    value: 'bob',
    label: 'Bob'
  }])}
    ></solid-ui-combobox>
  \`
}`,...f.parameters?.docs?.source}}},p=[`Primary`,`AsyncWithJS`,`AsyncWithHtml`,`WithOptionIcons`]})))()}m();export{d as AsyncWithHtml,u as AsyncWithJS,l as Primary,f as WithOptionIcons,p as __namedExportsOrder,c as default};