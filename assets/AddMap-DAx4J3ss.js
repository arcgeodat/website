import{c as Y,j as e,C,A as P}from"./index-B9ZjrZ6h.js";import{u as A,r as a}from"./react-vendor-PQRU0Mx0.js";import{A as z}from"./arrow-left-BZMz4Sse.js";import{B as M}from"./book-C4e8JHlh.js";import{A as u}from"./index-VgbVxhoe.js";import{m}from"./proxy-C8zQfJew.js";/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=Y("Circle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]),$=()=>{const i=A(),[n,p]=a.useState(!1),[s,h]=a.useState({title:"",author:"",genre:"",description:"",publishedYear:"",itemType:""}),[x,E]=a.useState(""),[b,l]=a.useState(!1),[c,f]=a.useState(!1),r=a.useRef(null),[y,L]=a.useState(""),[g,I]=a.useState(!1),[d,R]=a.useState(!1),j=["Fiction","Non-Fiction","Science Fiction","Fantasy","Mystery","Romance","Thriller","Biography","History","Self-Help","Poetry","Drama"],w=["Book","Magazine","DVD"],o=t=>{const{name:S,value:F}=t.target;h(T=>({...T,[S]:F}))},v=()=>{r.current&&(clearTimeout(r.current),r.current=null)},N=()=>{r.current=setTimeout(()=>{f(!1),setTimeout(()=>l(!1),350)},5e3)},k=async t=>{t.preventDefault(),p(!0),s.title,s.author,s.publishedYear,s.itemType};return e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center space-x-4",children:[e.jsx("button",{onClick:()=>i(-1),className:"p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors",children:e.jsx(z,{className:"h-5 w-5"})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-2xl font-bold text-gray-900",children:"Add New Item"}),e.jsx("p",{className:"text-gray-600",children:"Add a new item to the library collection."})]})]}),e.jsx("div",{className:"bg-white rounded-lg shadow-sm border border-gray-200",children:e.jsxs("form",{onSubmit:k,className:"p-6 space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("label",{htmlFor:"title",className:"block text-sm font-medium text-gray-700",children:"Title *"}),e.jsx("input",{type:"text",id:"title",name:"title",required:!0,value:s.title,onChange:o,className:"mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"author",className:"block text-sm font-medium text-gray-700",children:"Author *"}),e.jsx("input",{type:"text",id:"author",name:"author",required:!0,value:s.author,onChange:o,className:"mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"genre",className:"block text-sm font-medium text-gray-700",children:"Genre"}),e.jsxs("select",{id:"genre",name:"genre",value:s.genre,onChange:o,className:"mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500",children:[e.jsx("option",{value:"",children:"Select a genre"}),j.map(t=>e.jsx("option",{value:t,children:t},t))]})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"itemType",className:"block text-sm font-medium text-gray-700",children:"Item Type *"}),e.jsxs("select",{id:"itemType",name:"itemType",required:!0,value:s.itemType,onChange:o,className:"mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500",children:[e.jsx("option",{value:"",children:"Select an item type"}),w.map(t=>e.jsx("option",{value:t,children:t},t))]})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"publishedYear",className:"block text-sm font-medium text-gray-700",children:"Published Year *"}),e.jsx("input",{type:"number",id:"publishedYear",name:"publishedYear",required:!0,min:"1",max:new Date().getFullYear(),value:s.publishedYear,onChange:o,className:"mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"})]})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"description",className:"block text-sm font-medium text-gray-700",children:"Description"}),e.jsx("textarea",{id:"description",name:"description",rows:4,value:s.description,onChange:o,className:"mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500",placeholder:"Enter item description..."})]}),e.jsx("div",{className:"flex justify-end space-x-4 pt-4",children:e.jsxs("button",{type:"submit",disabled:n,className:"w-30 px-2 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold shadow hover:from-blue-600 hover:to-purple-600 transition-all flex items-center justify-center space-x-2 text-sm",children:[e.jsx(M,{className:"h-4 w-4"}),e.jsx("span",{children:n?"Adding...":"Add Item"})]})})]})}),e.jsx(u,{children:b&&e.jsxs(m.div,{className:"fixed z-50 bottom-6 right-6 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3",style:{minWidth:220,fontWeight:600,fontSize:"1rem",opacity:c?1:0,pointerEvents:c?"auto":"none",transition:"opacity 0.35s cubic-bezier(0.4,0,0.2,1)",background:"linear-gradient(to right,rgb(192, 75, 202), #3b82f6)"},initial:{opacity:0,y:30,scale:.97},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:30,scale:.97},onMouseEnter:v,onMouseLeave:N,children:[e.jsx(C,{className:"h-5 w-5 text-white"}),e.jsx("span",{children:x}),e.jsxs("button",{className:`ml-auto flex items-center px-4 py-1 rounded-md bg-white text-blue-600 font-semibold shadow-md
                hover:bg-blue-200 hover:text-blue-800 hover:shadow-lg transition duration-300 ease-in-out
                transform  group`,onClick:()=>{const t=s.title.split(" ").join("+");i(`/items?search=${t}`),l(!1)},children:["See item",e.jsx(P,{className:"inline h-4 w-4 ml-2 transition-transform duration-300 ease-in-out group-hover:translate-x-1"})]}),e.jsx("style",{children:`
                .popup-fadein {
                  animation: fadeinpop 0.3s cubic-bezier(0.4,0,0.2,1);
                }
                .popup-fadeout {
                  animation: fadeoutpop 0.35s cubic-bezier(0.4,0,0.2,1);
                }
                @keyframes fadeinpop {
                  from { opacity: 0; transform: translateY(30px) scale(0.97);}
                  to { opacity: 1; transform: translateY(0) scale(1);}
                }
                @keyframes fadeoutpop {
                  from { opacity: 1; transform: translateY(0) scale(1);}
                  to { opacity: 0; transform: translateY(30px) scale(0.97);}
                }
                @media (max-width: 600px) {
                  .fixed.bottom-6.right-6 { right: 1rem; bottom: 1rem; }
                }
              `})]})}),e.jsx(u,{children:g&&e.jsxs(m.div,{className:"fixed z-50 bottom-6 right-6 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3",style:{minWidth:220,fontWeight:600,fontSize:"1rem",opacity:d?1:0,pointerEvents:d?"auto":"none",transition:"opacity 0.35s cubic-bezier(0.4,0,0.2,1)",background:"linear-gradient(to right, rgb(221, 72, 72), rgb(216, 153, 153))"},initial:{opacity:0,y:30,scale:.97},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:30,scale:.97},children:[e.jsx(D,{className:"h-5 w-5 text-white"}),e.jsx("span",{children:y}),e.jsx("style",{children:`
                .popup-fadein {
                  animation: fadeinpop 0.3s cubic-bezier(0.4,0,0.2,1);
                }
                .popup-fadeout {
                  animation: fadeoutpop 0.35s cubic-bezier(0.4,0,0.2,1);
                }
                @keyframes fadeinpop {
                  from { opacity: 0; transform: translateY(30px) scale(0.97);}
                  to { opacity: 1; transform: translateY(0) scale(1);}
                }
                @keyframes fadeoutpop {
                  from { opacity: 1; transform: translateY(0) scale(1);}
                  to { opacity: 0; transform: translateY(30px) scale(0.97);}
                }
                @media (max-width: 600px) {
                  .fixed.bottom-6.right-6 { right: 1rem; bottom: 1rem; }
                }
              `})]})})]})};export{$ as default};
