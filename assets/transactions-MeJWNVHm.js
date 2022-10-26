import{ar as c,as as f,au as m}from"./app-DNAU4UsY.js";import{c as p}from"./if-defined-DrOqhL64.js";import"./index-CLEY459Z.js";import"./index-N852z2IB.js";import"./index-Dh4o1pp-.js";import"./index-DAND9A67.js";import"./index-Br5Eb5bk.js";import"./index-XXHiW6oX.js";const u=c`
  :host > wui-flex:first-child {
    height: 500px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
  }

  :host > wui-flex:first-child::-webkit-scrollbar {
    display: none;
  }
`;var d=function(o,t,i,r){var n=arguments.length,e=n<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,i):r,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(o,t,i,r);else for(var s=o.length-1;s>=0;s--)(l=o[s])&&(e=(n<3?l(e):n>3?l(t,i,e):l(t,i))||e);return n>3&&e&&Object.defineProperty(t,i,e),e};let a=class extends f{render(){return m`
      <wui-flex flexDirection="column" .padding=${["0","m","m","m"]} gap="s">
        <w3m-activity-list page="activity"></w3m-activity-list>
      </wui-flex>
    `}};a.styles=u;a=d([p("w3m-transactions-view")],a);export{a as W3mTransactionsView};
