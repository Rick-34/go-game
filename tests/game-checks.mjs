export default async function checks({page,fail}) {
  const issue=await page.evaluate(()=>{
    const el=id=>document.getElementById(id);
    el('sOpp').value='human';
    el('bNew').click();
    el('inspect').click();
    const svg=el('sv');
    const point=new DOMPoint(320,320).matrixTransform(svg.getScreenCTM());
    const move=()=>svg.dispatchEvent(new MouseEvent('click',{clientX:point.x,clientY:point.y}));
    move();
    if(!el('analysis').textContent.includes('4 氣') || el('stones').children.length)return '分析改變棋盤或氣數錯誤';
    el('inspect').click(); move();
    const stones=el('stones').innerHTML;
    if(!stones)return '退出分析後無法落子';
    el('lifeOpen').click();
    for(let i=0;i<6;i++){
      el('clue').click();
      el('mini').querySelector('.target').click();
      if(!el('feedback').textContent.includes('正解'))return '死活題失敗';
      el('advance').click();
    }
    el('lifeClose').click();
    if(el('stones').innerHTML!==stones)return '練習影響對局';
    if(el('strength').options.length!==3)return '難度選項錯誤';
  });
  if(issue) fail(issue);
}
