const fs = require('fs');
const vm = require('vm');
const context = {};
vm.createContext(context);
vm.runInContext(fs.readFileSync('questions.js','utf8') + '\nthis.__Q=QUESTION_BANK; this.__A=AXIS_META;', context);
const q=context.__Q; const axes=context.__A;
if(q.length!==200) throw new Error(`Expected 200 questions, got ${q.length}`);
if(new Set(q.map(x=>x.id)).size!==200) throw new Error('Duplicate IDs');
if(new Set(q.map(x=>x.text)).size!==200) throw new Error('Duplicate text');
for(const axis of Object.keys(axes)){
  for(const mode of ['core','balance']){
    const n=q.filter(x=>x.axis===axis&&x.mode===mode).length;
    if(n!==10) throw new Error(`${axis}/${mode}: ${n}`);
  }
}
console.log('OK: 200 unique questions; 10 axes x (10 core + 10 balance).');
