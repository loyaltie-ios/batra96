import {createRoot} from 'react-dom/client';
import './mobileScale.js';
import App from './App.jsx';
const query=new URLSearchParams(window.location.search);
const studio=query.get('studio')==='patterns';
const rootEl=document.getElementById('root');
const heroTarget=rootEl?.dataset.heroTarget;
const projectType=rootEl?.dataset.projectType;
const root=createRoot(rootEl);
if(studio&&!query.has('embedded')){
 import('./studio/DevicePreview.jsx').then(({default:DevicePreview})=>root.render(<DevicePreview/>));
}else root.render(<App heroTarget={heroTarget} projectType={projectType} />);
// The editor is an explicit draft mode. Visitors do not load its components or
// read its local settings. Publication remains a separate reviewed deployment.
if(studio&&query.has('embedded')){
  import('./studio/PatternStudio.jsx').then(({default:PatternStudio})=>{
    const mount=document.createElement('div');mount.id='pattern-studio-root';document.body.appendChild(mount);
    createRoot(mount).render(<PatternStudio />);
  });
}
