'use strict';
// Run from this directory: node verify-rules.js stable.json ../AtomService-Monitor
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),zlib=require('node:zlib'),assert=require('node:assert/strict');
const file=process.argv[2]||'stable.json',client=path.resolve(process.argv[3]||'../AtomService-Monitor'),mod={exports:{}};
vm.runInThisContext('(async function(module){'+fs.readFileSync(path.join(client,'AtomService-Monitor.js'),'utf8')+'\n})')(mod);
const M=mod.exports,rules=M.signedRules(fs.readFileSync(file,'utf8'));M.activateRules(rules);
const read=n=>zlib.gunzipSync(fs.readFileSync(path.join(client,'tests/fixtures/'+n+'-2026-12-11.html.gz'))).toString();
const now=M.epoch('2026-12-11',720),data={official:M.parseOfficial(read('official')),posts:M.parseTelegram(read('telegram')),checked:{official:now,telegram:now}};
for(const q of M.ALL_QUEUES){const m=M.build(data,q,'2026-12-11',now);assert(!m.segments.every(s=>s.state==='unknown'),'published plan erased for '+q);assert.equal(m.next,null,'fresh bulletin must disable countdown');}
const post=text=>({text,published:now,id:1});assert.equal(M.operation(post('ГПВ скасовано з 08:00')).kind,'cancel');assert.equal(M.operation(post('ГПВ відновлено з 11:00')).kind,'resume');assert(M.operation(post('ГПВ не скасовано з 08:00')).unknown);assert.equal(M.operation(post('Водопостачання відновлено')),null);
console.log('Signature, compatibility, control examples and 12 real plans passed; revision '+rules.revision+'.');
