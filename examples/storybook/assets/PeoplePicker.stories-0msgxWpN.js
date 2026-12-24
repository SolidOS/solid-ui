import{n}from"./rolldown-runtime-DUjHZjTj.js";import{B as a,P as e}from"./components-Y1dj86rC.js";import{n as r,o}from"./index.esm-Cznh93Xa.js";import{t}from"./PeoplePicker-DiJtxrTx.js";var i,s,c,l,u,d,f;function p(){return(p=n((()=>{r(),e(),t(),i=[{kind:`person`,uri:`https://pod.example/profile/card#alice`,label:`Alice Example`,relationshipLabel:`Friend`,subjectType:`agent`,sources:[`friends`]},{kind:`person`,uri:`https://pod.example/profile/card#bob`,label:`Bob Example`,relationshipLabel:`Contact`,subjectType:`agent`,sources:[`contacts`]},{kind:`group`,uri:`https://pod.example/groups/team`,label:`Example Team`,relationshipLabel:`Group`,subjectType:`agentGroup`,sources:[`groups`]},{kind:`person`,uri:`https://catalog.example/people/carol`,label:`Carol Example`,relationshipLabel:`People`,subjectType:`agent`,sources:[`catalog`]}],s={title:`Components/People Picker`,component:`solid-ui-people-picker`,parameters:{docs:{description:{component:`
Searches configured Solid directory sources. By default, the picker emits
\`person-selected\` but takes no action; handle the event to use the selection.

\`\`\`html
<solid-ui-people-picker id="people" label="Find people" placeholder="Search people"></solid-ui-people-picker>
<script type="module">
  import 'solid-ui/components/people-picker'

  const picker = document.querySelector('#people')
  picker.directorySources = ['friends', 'contacts', 'groups']
  picker.addEventListener('person-selected', (event) => {
    const { option, metadata } = event.detail
    // Add the consuming application's action here.
  })
<\/script>
\`\`\`

Directory results include \`metadata.relationshipLabel\`, \`metadata.sources\`
and \`metadata.subjectType\`; metadata is undefined for pasted URLs. The event
bubbles and crosses shadow boundaries. TypeScript consumers can import
\`PeoplePickerSelectedEvent\` from \`solid-ui/components/people-picker\`.

When the \`friends\` source is enabled, \`max-friend-distance\` controls how far
the picker follows \`foaf:knows\` relationships. It defaults to \`3\`; contacts,
groups, and catalog results are not affected.

Alternatively, set \`selection-action="open-profile"\` to open the selected
HTTP(S) URL in a new tab. This applies to **all** selected URLs, including
groups and websites, not only verified WebIDs. The event is still emitted, so
leave the action as \`none\` if a custom handler should replace navigation.
Browser popup settings may prevent the tab from opening.
`}}},argTypes:{directorySources:{control:`check`,options:[`contacts`,`friends`,`groups`,`catalog`],description:`Directory sources searched by the picker.`},disabled:{control:`boolean`},label:{control:`text`},maxFriendDistance:{control:{type:`number`,min:0,step:1},description:`Maximum FOAF friend distance searched when the friends source is enabled.`},placeholder:{control:`text`},selectionAction:{control:`select`,options:[`none`,`open-profile`],description:`Optionally open any selected HTTP(S) URL in a new tab; person-selected is still emitted.`}},args:{directorySources:[`friends`,`contacts`,`groups`,`catalog`],disabled:!1,label:`Search for people`,maxFriendDistance:3,placeholder:`Search people`,selectionAction:`none`},render:n=>(o.directory.search=async n=>{let a=n?.query?.trim().toLowerCase()??``,e=n?.sources??[];return i.filter(n=>n.sources.some(n=>e.includes(n))&&(a.length===0||n.label.toLowerCase().includes(a)||n.uri.toLowerCase().includes(a)))},a`
      <solid-ui-people-picker
        .directorySources=${n.directorySources}
        .disabled=${n.disabled}
        .maxFriendDistance=${n.maxFriendDistance}
        label=${n.label}
        placeholder=${n.placeholder}
        selection-action=${n.selectionAction}
      ></solid-ui-people-picker>
    `)},c={},l={args:{directorySources:[`friends`]}},u={args:{directorySources:[`contacts`,`groups`]}},d={args:{disabled:!0}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    directorySources: ['friends']
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    directorySources: ['contacts', 'groups']
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...d.parameters?.docs?.source}}},f=[`AllDirectorySources`,`FriendsOnly`,`ContactsAndGroups`,`Disabled`]})))()}p();export{c as AllDirectorySources,u as ContactsAndGroups,d as Disabled,l as FriendsOnly,f as __namedExportsOrder,s as default};