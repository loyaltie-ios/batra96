export default function TextEditor({config,update,nodes,index,setIndex,dragMode,setDragMode}){
 const entry=config.textBlocks[index]||{x:0,y:0};
 const move=patch=>update({textBlocks:{...config.textBlocks,[index]:{...entry,...patch}}});
 return <details open><summary>Текст и отступы</summary>
 <label>Текстовый блок<select value={index} onChange={e=>setIndex(Number(e.target.value))}>{nodes.map((node,i)=><option key={i} value={i}>{node.textContent.trim().slice(0,65)}</option>)}</select></label>
 <button aria-pressed={dragMode==='text'} disabled={!nodes.length} onClick={()=>setDragMode(dragMode==='text'?'off':'text')}>↔ Двигать текст</button>
 <p className="studio-hint">Включите режим и тяните текст мышью или пальцем. Сдвиг задаётся в пикселях; отступы меняют внутреннее пространство всей плашки.</p>
 <div className="studio-text-fields">{[['x','Сдвиг текста по X'],['y','Сдвиг текста по Y']].map(([key,label])=><label key={key}>{label}<input aria-label={label} type="number" min="-2000" max="2000" step="1" value={entry[key]} onChange={e=>move({[key]:Number(e.target.value)})}/></label>)}</div>
 <button onClick={()=>move({x:0,y:0})}>Вернуть текст на место</button>
 <div className="studio-text-fields">{[['Top','Отступ сверху'],['Right','Отступ справа'],['Bottom','Отступ снизу'],['Left','Отступ слева']].map(([key,label])=><label key={key}>{label}<input aria-label={label} type="number" min="0" max="600" placeholder="Как в макете" value={config['padding'+key]<0?'':config['padding'+key]} onChange={e=>update({['padding'+key]:e.target.value===''?-1:Number(e.target.value)})}/></label>)}</div>
 <button onClick={()=>update({paddingTop:-1,paddingRight:-1,paddingBottom:-1,paddingLeft:-1,textBlocks:{}})}>Сбросить текст и отступы</button>
 </details>;
}
