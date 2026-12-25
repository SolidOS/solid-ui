import{n}from"./rolldown-runtime-DUjHZjTj.js";import{B as i,P as e}from"./components-Ckn2xeDZ.js";import{n as r,t}from"./Combobox-QhCqEFRD.js";import{t as a}from"./combobox-option-DJxuPwKL.js";import{t as o}from"./user-round-BJytfk3k.js";var s,c,l,u,d,f,p;function m(){return(m=n((()=>{e(),r(),a(),o(),s=t(async n=>{let{data:i}=await(await fetch(`https://beta.pokeapi.co/graphql/v1beta`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({query:`
        query searchPokemon($search: String!) {
          pokemon_v2_pokemon(where: {name: {_ilike: $search}}, limit: 20) {
            id
            name
          }
        }
      `,variables:{search:`%${n}%`}})})).json();return i.pokemon_v2_pokemon.map(n=>({value:n.id.toString(),label:n.name.charAt(0).toUpperCase()+n.name.slice(1)}))}),c={title:`Basic UI/Combobox`,args:{label:`What is the best food?`,options:`Pizza, Ramen, Tacos`,asyncJSOptions:!1,asyncHtmlOptions:!1,srOnlyLabel:!1},argTypes:{label:{control:`text`},options:{control:`text`},asyncJSOptions:{control:`boolean`},asyncHtmlOptions:{control:`boolean`},srOnlyLabel:{control:`boolean`}},render({label:n,options:e,asyncJSOptions:r,asyncHtmlOptions:t,srOnlyLabel:a}){if(r)return i`<solid-ui-combobox label="${n}" .srOnlyLabel=${a} .asyncOptionsProvider=${s}></solid-ui-combobox>`;if(t)return i`
        <solid-ui-combobox
          label=${n}
          .srOnlyLabel=${a}
          async-options-url="https://api.disneyapi.dev/character?name=%search%"
          async-options-results-field="data"
          async-options-label-field="name"
          async-options-value-field="_id"
        ></solid-ui-combobox>
      `;let o=e.split(`,`).map(n=>n.trim());return i`
      <solid-ui-combobox label="${n}" .srOnlyLabel=${a}>
        ${o.map((n,e)=>i`${e===0?``:`        `}<solid-ui-combobox-option value="${n}">${n}</solid-ui-combobox-option>\n`)}
      </solid-ui-combobox>
    `}},l={},u={args:{label:`Who is the best Pokemon?`,asyncJSOptions:!0}},d={args:{label:`Who is the best Disney character?`,asyncHtmlOptions:!0}},f={render:()=>i`
    <solid-ui-combobox
      label="Choose a person"
      .asyncOptionsProvider=${t(async()=>[{value:`alice`,label:`Alice`,icon:i`<icon-lucide-user-round></icon-lucide-user-round>`},{value:`bob`,label:`Bob`}])}
    ></solid-ui-combobox>
  `},p=[`Primary`,`AsyncWithJS`,`AsyncWithHtml`,`WithOptionIcons`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}}})))()}m();export{d as AsyncWithHtml,u as AsyncWithJS,l as Primary,f as WithOptionIcons,p as __namedExportsOrder,c as default};