const species = [
  ['04-F1','青帶鳳蝶','Graphium sarpedon','在山區溪谷和林緣找找看，兩側翅膀上的青色斑紋連成一條帶。'],
  ['12-F1','黃裳鳳蝶','Troides aeacus','看看深色前翅下方的金黃色後翅。遊戲裡可以到南部的低海拔森林尋找牠。'],
  ['24-T1','小紅蛺蝶','Vanessa cardui','橘色翅面點綴著黑白斑紋。在草地和開闊的花叢附近留意牠的身影。'],
  ['28-T2','端紫斑蝶','Euploea mulciber','轉動翅膀時，深色的翅面會泛出藍紫光澤。遊戲裡冬季可以到茂林探索。']
];
const list=document.querySelector('.specimens'), note=document.querySelector('#entry');
function select(index) {
  const [,name,latin,text]=species[index];
  [...list.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  note.replaceChildren(...[["h3",name],["i",latin],["p",text]].map(([tag,value])=>{
    const el=document.createElement(tag);el.textContent=value;return el;
  }));
}
species.forEach(([file,name],i)=>{
  const button=document.createElement('button'), img=new Image();
  img.alt='';img.src='assets/'+file+'.png';img.loading='lazy';
  button.append(img,name);button.onclick=()=>select(i);list.append(button);
});
select(0);
