(()=>{'use strict';
const box=document.querySelector('[data-tool]');
if (!box) return;
const en=document.documentElement.lang==='en', tr=(a,b)=>en?b:a;
const fmt=x=>x.toLocaleString(en?'en-US':'zh-CN',{maximumFractionDigits:6});
const fields=[...box.querySelectorAll('input')], out=box.querySelector('output');
function run(){
  const a=fields.map(e=>e.valueAsNumber),[x,y,z]=a, tool=box.dataset.tool;
  let msg=tr('请按各栏要求输入有效数字。','Check each input and its limits.');
  if(fields.every(e=>e.checkValidity())&&a.every(Number.isFinite)){
    if(tool==='btc'){
      if(x>0&&y<=x)msg=tr('回撤幅度 ','Drawdown ')+fmt(100*(x-y)/x)+'%  ·  '+tr('恢复所需涨幅 ','Recovery gain ')+(y>0?fmt(100*(x-y)/y)+'%':tr('无有限解','no finite gain'));
      else msg=tr('前高必须大于零，低点不能高于前高。','Peak must be positive and at least as high as the low.');
    }
    if(tool==='eth')msg=tr('策略减持有 ','Strategy minus holding ')+fmt(x-y)+tr(' 个百分点',' percentage points');
    if(tool==='bnb')msg=tr('总手续费 ','Total fees ')+fmt((x+y)*z/100)+tr(' 个计价单位',' quote units');
    if(tool==='doge')msg=y>=x?tr('首根有效 K 线晚于统计下界 ','Time from boundary to first eligible candle ')+fmt((y-x)/60000)+tr(' 分钟',' min'):tr('有效时间不能早于统计下界。','Eligibility cannot precede the scoring boundary.');
  }
  out.textContent=msg;
}
fields.forEach(e=>e.addEventListener('input',run));run();
})();
