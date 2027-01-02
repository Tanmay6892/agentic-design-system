// The only generator. Source: tokens/tokens.json. Never edit dist/ by hand.
import fs from 'node:fs';
const t=JSON.parse(fs.readFileSync('tokens/tokens.json'));
const isRef=v=>typeof v==='string'&&v.startsWith('{');
const at=r=>{const n=r.slice(1,-1).split('.').reduce((o,k)=>o?.[k],t);if(!n)throw Error('broken reference '+r);return n};
const res=v=>isRef(v)?res(at(v).$value):v;
const entries=o=>Object.entries(o).filter(([k])=>k[0]!=='$');
const leaves=(o,path=[],type)=>entries(o).flatMap(([k,v])=>{const ty=v.$type??o.$type??type;return '$value' in v?[{path:[...path,k],node:v,type:ty}]:leaves(v,[...path,k],ty)});
const all=leaves(t);
const missing=all.filter(x=>!x.node.$description);
if(missing.length) throw Error('missing $description: '+missing.map(x=>x.path.join('.')).join(', '));

// colour helpers
const oklch=v=>`oklch(${v.components.join(' ')})`;
const linear=({components:[L,C,H]})=>{const h=H*Math.PI/180,a=C*Math.cos(h),b=C*Math.sin(h);
 const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;
 return [4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s].map(x=>Math.min(1,Math.max(0,x)))};
const lum=v=>{const[r,g,b]=linear(v);return .2126*r+.7152*g+.0722*b};
const ratio=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return (x+.05)/(y+.05)};
const names=entries(t.semantic.light).map(([k])=>k);
const val=(m,k)=>res(t.semantic[m][k].$value);

// a control's content must fit the smallest control height
const need=res('{text.sm}').value*res('{leading.normal}')+2*res(t.semantic.space['control-y'].$value).value+2*res('{border.default}').value;
if(need>res('{size.control-sm}').value) throw Error(`control content ${need}px exceeds control-sm`);
console.log(`button content ${need}px fits control-sm`);
// contrast
let fail=0,count=0;
for(const m of ['light','dark']){
 const check=(f,b,min)=>{count++;const r=ratio(val(m,f),val(m,b));if(r<min){fail++;console.log('FAIL',m,f,'on',b,r.toFixed(2))}};
 check('foreground','background',4.5);
 for(const k of names) if(k.endsWith('-foreground')&&names.includes(k.slice(0,-11))) check(k,k.slice(0,-11),4.5);
 for(const k of ['muted-foreground','destructive','success','warning','info','agent']) for(const b of ['background','card']) check(k,b,4.5);
 check('primary-foreground','primary-hover',4.5);check('destructive-foreground','destructive-hover',4.5);
 check('secondary-foreground','secondary-hover',4.5);for(const b of ['background','card','muted']) check('link',b,4.5);
 for(let i=1;i<6;i++){for(const b of ['background','card']) check('chart-'+i,b,3);for(let j=i+1;j<6;j++) check('chart-'+i,'chart-'+j,1.3)}
 check('input','background',3);check('input','card',3);check('ring','background',3);
}
console.log(`contrast: ${count-fail}/${count} pass`); if(fail) process.exitCode=1;

// CSS: aliases stay as var() chains
const num=v=>v.value+v.unit, q=f=>f.includes(' ')?`"${f}"`:f;
const fmt={dimension:num,duration:num,number:String,fontWeight:String,fontFamily:v=>v.map(q).join(', '),cubicBezier:v=>`cubic-bezier(${v.join(', ')})`,color:oklch,
 shadow:v=>`${v.offsetX.value}px ${v.offsetY.value}px ${v.blur.value}px ${v.spread.value}px rgb(0 0 0 / ${v.color.alpha})`};
const prefix={color:'palette',radius:'radius-step',space:'space',text:'text',duration:'duration',font:'font',leading:'leading',tracking:'tracking',border:'border-width',breakpoint:'breakpoint',z:'z',opacity:'opacity',size:'size',ease:'ease',shadow:'shadow'};
const cssName=p=>p[0]==='semantic'?(p[1]==='light'||p[1]==='dark'?p[2]:`${p[1]}-${p[2]}`):p[0]==='component'?p.slice(1).join('-'):p[0]==='font'?(p[1]==='family'?'font-'+p[2]:'font-weight-'+p[2]):[prefix[p[0]],...p.slice(1)].join('-');
const ref=v=>`var(--${cssName(v.slice(1,-1).split('.'))})`;
const line=(k,v)=>`  --${k}: ${v};`;
const decl=x=>{const v=x.node.$value,n=cssName(x.path);
 if(x.type==='typography'){return [['family','fontFamily'],['size','fontSize'],['weight','fontWeight'],['tracking','letterSpacing'],['leading','lineHeight']].map(([s,key])=>line(`${n}-${s}`,ref(v[key])))}
 if(x.type==='transition') return [line(n,`${ref(v.duration)} ${ref(v.timingFunction)}`)];
 return [line(n,isRef(v)?ref(v):x.path[0]==='text'||(x.path[0]==='size'&&/^(control|icon|switch|textarea|listbox|tile|chip-min|narrow|avatar|sidebar)/.test(x.path[1]))?v.value/16+'rem':fmt[x.type](v))]};
const prims=all.filter(x=>!['semantic','component'].includes(x.path[0]));
const upper=all.filter(x=>x.path[0]==='component'||(x.path[0]==='semantic'&&!['light','dark'].includes(x.path[1])));
const mode=m=>all.filter(x=>x.path[0]==='semantic'&&x.path[1]===m);
const radiusBase=line('radius',ref('{radius.lg}'));
const isTw=x=>['font','text','leading','tracking','shadow','ease','breakpoint'].includes(x.path[0]);
let css=`@theme static {\n${prims.filter(isTw).flatMap(decl).join('\n')}\n}\n\n:root {\n${[...prims.filter(x=>!isTw(x)),...upper,...mode('light')].flatMap(decl).concat(radiusBase).join('\n')}\n}\n\n.dark {\n${mode('dark').flatMap(decl).join('\n')}\n}\n`;
// Class-based dark mode, so `dark:` utilities (used by shadcn components) follow .dark.
css=`@custom-variant dark (&:is(.dark *));\n`+css;
css+=`\n@theme inline {\n${names.map(k=>line('color-'+k,`var(--${k})`)).join('\n')}\n${entries(t.radius).filter(([k])=>k!=='base').map(([k])=>line('radius-'+k,`var(--radius-step-${k})`)).join('\n')}\n}\n`;
css+=`\n@media (prefers-reduced-motion: reduce) {\n  :root { --duration-fast: 0ms; --duration-base: 0ms; --duration-slow: 0ms; }\n}\n`;
// semantic space, radius and type as Tailwind utilities (px-control-x, rounded-control, type-body)
const semOf=g=>entries(t.semantic[g]);
css+=`\n@theme inline {\n${[...semOf('space').map(([k])=>line('spacing-'+k,`var(--space-${k})`)),...semOf('radius').map(([k,v])=>line('radius-'+k,ref(v.$value)))].join('\n')}\n}\n`;
// utilities for tokens Tailwind has no namespace for
const U={};
for(const[k]of semOf('typography')) U['type-'+k]=Object.fromEntries([['font-family','family'],['font-size','size'],['font-weight','weight'],['letter-spacing','tracking'],['line-height','leading']].map(([prop,s])=>[prop,`var(--typography-${k}-${s})`]));
for(const k of ['sm','md','lg']) U['h-control-'+k]={height:`var(--size-control-${k})`};
U['size-icon']={width:'var(--size-icon)',height:'var(--size-icon)'};
for(const[k]of entries(t.duration)) U['duration-'+k]={'--tw-duration':`var(--duration-${k})`,'transition-duration':`var(--duration-${k})`};
for(const[k]of entries(t.z)) U['z-'+k]={'z-index':`var(--z-${k})`};
U['opacity-disabled']={opacity:'var(--opacity-disabled)'};
for(const[k,v]of semOf('motion')) U['transition-'+k]={'transition-property':'color, background-color, border-color, opacity, transform','transition-duration':ref(v.$value.duration),'transition-timing-function':ref(v.$value.timingFunction)};
css+='\n'+Object.entries(U).map(([k,d])=>`@utility ${k} {\n${Object.entries(d).map(([p,v])=>`  ${p}: ${v};`).join('\n')}\n}`).join('\n')+'\n';
// one switch for sharp corners: <html data-shape="sharp">
const sharp=Object.fromEntries([...['sm','md','lg','xl'].map(k=>'radius-step-'+k),...semOf('radius').map(([k])=>'radius-'+k),'radius','radius-xs','radius-sm','radius-md','radius-lg','radius-xl','radius-2xl','radius-3xl','radius-4xl',...upper.filter(x=>x.path[0]==='component'&&x.path.at(-1)==='radius').map(x=>cssName(x.path))].map(k=>['--'+k,'0px']));
const sharpCss=`\n[data-shape="sharp"] {\n${Object.entries(sharp).map(([k,v])=>`  ${k}: ${v};`).join('\n')}\n}\n`;
css+=sharpCss;
const focus=`\n:focus-visible {\n  outline: var(--border-width-focus) solid var(--ring);\n  outline-offset: var(--border-width-focus-offset);\n}\n`;
css+=focus;
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist/figma',{recursive:true});
fs.writeFileSync('dist/theme.css',css);
// plain CSS, no Tailwind needed
fs.writeFileSync('dist/tokens.css',`:root {\n${[...prims,...upper,...mode('light')].flatMap(decl).concat(radiusBase).join('\n')}\n}\n\n.dark {\n${mode('dark').flatMap(decl).join('\n')}\n}\n\n@media (prefers-reduced-motion: reduce) {\n  :root { --duration-fast: 0ms; --duration-base: 0ms; --duration-slow: 0ms; }\n}\n`+sharpCss+focus);
const flat=m=>Object.fromEntries(names.map(k=>[k,oklch(val(m,k))]));


const pairs=list=>Object.fromEntries(list.flatMap(decl).map(l=>{const m=l.match(/^\s*--([\w-]+): (.*);$/);return [m[1],m[2]]}));
const vars=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>['--'+k,v]));
const theme={...pairs(prims.filter(isTw)),...Object.fromEntries(semOf('space').map(([k])=>['spacing-'+k,`var(--space-${k})`])),...Object.fromEntries(semOf('radius').map(([k,v])=>['radius-'+k,ref(v.$value)])),...Object.fromEntries(entries(t.radius).filter(([k])=>k!=='base').map(([k])=>['radius-'+k,`var(--radius-step-${k})`])),radius:num(res('{radius.lg}'))};
const rootVars={...vars(pairs([...prims.filter(x=>!isTw(x)),...upper]))};
const still={'--duration-fast':'0ms','--duration-base':'0ms','--duration-slow':'0ms'};
fs.writeFileSync('dist/registry-theme.json',JSON.stringify({$schema:'https://ui.shadcn.com/schema/registry-item.json',name:'agentic-theme',type:'registry:theme',cssVars:{theme,light:flat('light'),dark:flat('dark')},
 css:{'@layer base':{':root':rootVars,'[data-shape="sharp"]':sharp,':focus-visible':{outline:'var(--border-width-focus) solid var(--ring)','outline-offset':'var(--border-width-focus-offset)'}},'@media (prefers-reduced-motion: reduce)':{':root':still},...Object.fromEntries(Object.entries(U).map(([k,d])=>['@utility '+k,d]))}},null,2));

// Figma: sRGB, px, seconds, single font name; cross-collection aliases via com.figma.aliasData
const gam=x=>x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055;
const srgb=v=>{const s=linear(v).map(x=>+gam(x).toFixed(4));return {colorSpace:'srgb',components:s,alpha:1,hex:'#'+s.map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('')}};
const figmaType={color:'color',dimension:'dimension',number:'number',fontWeight:'number',fontFamily:'fontFamily',duration:'duration'};
const figmaValue=(ty,v,p)=>p?.[0]==='opacity'?v*100:ty==='color'?srgb(v):ty==='fontFamily'?v[0]:ty==='duration'?{value:v.value/1000,unit:'s'}:v;
const set=(o,p,v)=>{p.slice(0,-1).reduce((c,k)=>c[k]??={},o)[p.at(-1)]=v};
const figma=(list,strip)=>{const out={};for(const x of list){if(!figmaType[x.type]||x.path[0]==='leading')continue;const v=x.node.$value;
 const node={$type:figmaType[x.type],$value:figmaValue(x.type,res(v),x.path),$description:x.node.$description};
 if(isRef(v)){const p=v.slice(1,-1).split('.');const inSem=p[0]==='semantic';node.$extensions={'com.figma.aliasData':{targetVariableSetName:inSem?'Semantic':'Primitives',targetVariableName:(inSem?p.slice(1):p).join('/')}}}
 set(out,x.path.slice(strip),node)}return out};
const write=(f,o)=>fs.writeFileSync(f,JSON.stringify(o,null,2));
const lineHeights={'line-height':Object.fromEntries(entries(t.semantic.typography).map(([k,n])=>[k,{$type:'dimension',$value:{value:Math.round(res(n.$value.fontSize).value*res(n.$value.lineHeight)),unit:'px'},$description:`Line height in px for the ${k} text style.`}]))};
write('dist/figma/1-primitives.tokens.json',figma(prims,0));
for(const m of ['light','dark']){const sem=upper.filter(x=>x.path[0]==='semantic');
 write(`dist/figma/2-semantic.${m}.tokens.json`,{...figma(mode(m),2),...figma(sem,1),...lineHeights});
}
write('dist/figma/3-component.tokens.json',figma(upper.filter(x=>x.path[0]==='component'),1));

// Design system preview, generated from the same source
const out='dist/design-system/project';fs.mkdirSync(out+'/components/Cover',{recursive:true});
const palette=leaves(t.color,['color'],'color').map(x=>({name:x.path.slice(1).join('-'),value:{light:oklch(x.node.$value),dark:oklch(x.node.$value)},usage:x.node.$description}));
const colours=names.map(k=>({name:k,value:{light:'{'+t.semantic.light[k].$value.slice(7,-1).replace('.','-')+'}',dark:'{'+t.semantic.dark[k].$value.slice(7,-1).replace('.','-')+'}'},usage:t.semantic.light[k].$description}));
const px=v=>v.value+'px';
const list=(items,prefix,f)=>({tokens:items.map(([k,n])=>({name:`${prefix}-${k}`,value:f(res(n.$value)),usage:n.$description}))});
const tstyle=([name,n])=>{const v=n.$value;return {name,fontSize:px(res(v.fontSize)),lineHeight:res(v.lineHeight),fontWeight:res(v.fontWeight),letterSpacing:px(res(v.letterSpacing)),family:v.fontFamily.includes('mono')?'mono':'sans',usage:n.$description,sample:'Review the plan before the agent runs it'}};
const fam=k=>res(`{font.family.${k}}`).map(q).join(', ');
write(out+'/tokens.json',{name:'Agentic design system',version:2,
 color:{themes:[{id:'light',name:'Light'},{id:'dark',name:'Dark'}],tokens:[...colours,...palette]},
 type:{fonts:[],families:{sans:fam('sans'),mono:fam('mono')},groups:[{name:'Semantic type',family:'sans',styles:entries(t.semantic.typography).map(tstyle)}]},
 spacing:{tokens:[...list(entries(t.semantic.space),'space',px).tokens,...list(entries(t.space),'space',px).tokens]},
 radius:{tokens:[...list(entries(t.semantic.radius),'radius',px).tokens,...list(entries(t.radius),'radius',px).tokens]},
 shadow:list(entries(t.shadow),'shadow',v=>`0px ${v.offsetY.value}px ${v.blur.value}px 0px rgba(0,0,0,${v.color.alpha})`),
 border:list(entries(t.border),'border',px),size:list(entries(t.size),'size',px),breakpoint:list(entries(t.breakpoint),'bp',px),zIndex:list(entries(t.z),'z',String),opacity:list(entries(t.opacity),'opacity',String),
 component:{tokens:upper.filter(x=>x.path[0]==='component').map(x=>({name:x.path.slice(1).join('-'),value:px(res(x.node.$value)),usage:x.node.$description}))}});
const motion=entries(t.semantic.motion).map(([k,n])=>`| ${k} | ${num(res(n.$value.duration))} | ${fmt.cubicBezier(res(n.$value.timingFunction))} | ${n.$description} |`).join('\n');
const roles=['approval-gate','run-status'].map(k=>`- **${k}**: ${t.component[k].$description}`).join('\n');
fs.writeFileSync(out+'/README.md',fs.readFileSync('docs/brand.md','utf8')+`\n## Motion\n| Token | Duration | Easing | Guidance |\n| --- | --- | --- | --- |\n${motion}\n\n## Component colour roles\n${roles}\n`);
fs.copyFileSync('docs/cover.html',out+'/components/Cover/preview.html');
console.log(`${all.length} tokens, ${missing.length} without description, ${all.filter(x=>isRef(x.node.$value)).length} direct aliases`);
await import('./registry.mjs');
