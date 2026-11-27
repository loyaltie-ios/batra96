import {lazy,Suspense,Component} from 'react';
export {options,defaults,targets,validate} from './config.js';
const Surface=lazy(()=>import('./SurfaceShader.jsx'));
const Waves=lazy(()=>import('../components/PatternWaves.jsx'));
const Dither=lazy(()=>import('../patterns/Dither.jsx'));
const Dots=lazy(()=>import('../patterns/DotGrid.jsx'));
const Grid=lazy(()=>import('../patterns/ShapeGrid.jsx'));
const ASCII=lazy(()=>import('../patterns/GradientASCII.jsx'));
const Shapes=lazy(()=>import('../patterns/ShapeWaves.jsx'));
const Pixels=lazy(()=>import('../patterns/PixelBlast.jsx'));
const Animated=lazy(()=>import('../patterns/AnimatedGridPattern.tsx').then(m=>({default:m.AnimatedGridPattern})));
class SafePattern extends Component{state={failed:false};static getDerivedStateFromError(){return {failed:true};}componentDidCatch(){this.props.onError?.('Этот эффект недоступен в вашем браузере. Попробуйте другой.');}render(){return this.state.failed?null:this.props.children;}}
const rgb=hex=>[1,3,5].map(i=>Number.parseInt(hex.slice(i,i+2),16)/255);
export function Pattern({config:c,onError}){
 const reduced=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
 const speed=reduced?0:c.speed,interactive=!reduced&&c.interactive;
 let node=null;
 switch(c.effect){
 case 'gradient':case 'glass':case 'studioDither':node=<Surface config={c} onError={onError}/>;break;
 case 'waves':node=<Waves preset="silk" color={c.color} backgroundColor="transparent" fade="none" cursorSize={25} cursorStrength={.4} depth={1} light={-56} shine={.3} contrast={1} speed={speed} scale={c.scale} direction={c.angle} interactive={interactive} intro={false}/>;break;
 case 'dither':node=<Dither
  backgroundColor={rgb(c.color)}
  waveColor={[1,1,1]}
  palette={c.ditherPalette?[c.color,c.color3,c.color2]:undefined}
  dpr={c.ditherPalette?1:undefined}
  waveSpeed={speed*.1}
  scale={c.scale}
  pixelSize={Math.max(1,c.spacing/10)}
  enableMouseInteraction={interactive}
  disableAnimation={reduced||!speed}
  intro={false}
 />;break;
 case 'dots':node=<Dots baseColor={c.color} activeColor={c.color} gap={c.spacing} dotSize={3} glow={.25} swell={.4} strength={.5} bounce={.3} returnDuration={1.4} stretch={.2} fade={.5} mouseInteraction={interactive} clickShock={interactive} paused={reduced} intro={false}/>;break;
 case 'markers':case 'horizon':node=<Grid fade={0} shape={c.effect==='markers'?'cross':'square'} cellSize={c.spacing} radius={c.effect==='markers'?3:2} lineColor={c.color} hoverColor={c.color} trail={c.effect==='markers'?1.2:.9} glow={c.effect==='markers'?.2:.45} direction={c.effect==='markers'?'none':'down'} speed={speed} tiltX={c.effect==='horizon'?58:0} clickCascade={interactive} paused={reduced} intro={false}/>;break;
 case 'ascii':node=<ASCII colors={c.asciiOverlay?[c.color,c.color2,c.color3]:[c.color,'#85adff','#ffffff']} gradientOpacity={c.asciiOverlay?0:undefined} cellSize={c.spacing} scale={c.scale} speed={speed} lightMode mouseInteraction={interactive} intro={false}/>;break;
 case 'shapes':node=<Shapes color={c.color} hoverColor={c.color} backgroundColor="transparent" fade={0} cellSize={c.spacing} scale={c.scale} speed={speed} interactive={interactive} paused={reduced} intro={false} onError={()=>onError?.('Shape Waves требует поддержки WebGPU. Выберите другой паттерн, если фон не появился.')}/>;break;
 case 'pixels':node=<Pixels edgeFade={0} color={c.color} lightMode transparent speed={speed} patternScale={c.scale} pixelSize={c.spacing/8} enableRipples={interactive} intro={false}/>;break;
 case 'animated':node=<Animated className="studio-animated-grid" width={c.spacing} height={c.spacing} numSquares={reduced?0:30} maxOpacity={.3} duration={speed?3/speed:99999} style={{color:c.color,fill:c.color,stroke:c.color,strokeOpacity:.18}}/>;break;
 }
 return <SafePattern key={c.effect} onError={onError}><Suspense fallback={null}>{node}</Suspense></SafePattern>;
}
