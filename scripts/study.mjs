// Optional refresh: node scripts/study.mjs /path/to/lsp-vs-grep-token-study
// Only aggregate the public numerical results. Never execute upstream code.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { join } from 'node:path';
const root = process.argv[2];
const commit = '2ec96435445bff7a83ac590b31dca6fb4c342f00';
assert.equal(execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8'}).trim(),commit);
const dir = 'lsp-vs-grep-token-study/harness/runs';
const models = ['Sonnet 4.6','Opus 4.8','Haiku 4.5'];
const groups = [
  ['Locate files','requests',['sweep_sonnet','v1_all_arms','sweep_haiku']],
  ['Find callers','requests',['ref_sonnet','ref_opus','ref_haiku']],
  ['Find callers','remeda',[null,'ref_ts_opus']],
  ['Find callers','hono',[null,'ref_ts_hono_opus']]
];
let table = '';
let count = 0;
for (const [task,repo,files] of groups) {
  files.forEach((file,i)=>{
    if (!file) return;
    const path = dir+'/'+file+'.jsonl';
    const rows = execFileSync('git',['-C',root,'show',commit+':'+path],{encoding:'utf8'}).trim().split('\n').map(line=>JSON.parse(line));
    const reference = task === 'Find callers';
    const arms = ['A_grep','B_lsp'].map(arm=>{
      const trials = rows.filter(r=>r.arm===arm);
      count += trials.length;
      const sample = trials.filter(r=>reference || r.success);
      const mean = key => sample.reduce((sum,r)=>sum+r[key],0)/sample.length;
      const quality = reference ? mean('f1').toFixed(3) : sample.length+'/'+trials.length;
      return {tokens:mean('tokens_total'),quality,n:trials.length};
    });
    const [a,b] = arms;
    assert.equal(a.n,b.n);
    const delta = Math.round(100*(b.tokens/a.tokens-1));
    const cells = [repo,models[i],...arms.map(r=>Math.round(r.tokens).toLocaleString('en-US')),(delta>0?'+':'')+delta+'%',a.quality,b.quality];
    const link = 'https://github.com/agentconnect-md/lsp-vs-grep-token-study/blob/'+commit+'/'+path;
    table+='          <tr data-n="'+a.n+'"><th scope="row">'+task+'</th>'+cells.map(v=>'<td>'+v+'</td>').join('')+'<td><a href="'+link+'">JSONL</a></td></tr>\n';
  });
}
assert.equal(count,264);
const page=readFileSync('research.html','utf8');
assert(page.includes('<tbody>'));
writeFileSync('research.html',page.replace(/<tbody>[^]*?<\/tbody>/,'<tbody>\n'+table+'        </tbody>'));
