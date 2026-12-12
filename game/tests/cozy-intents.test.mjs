import test from 'node:test';
import assert from 'node:assert/strict';
import {FarmIntents} from '../client/cozy-intents.js';
import {createCozyState,dispatchCozy} from '../client/cozy-domain.js';

test('slow clock and write keep two distinct intents ordered and target the original plot', async()=>{
  const queue=new FarmIntents();
  const {promise,resolve}=Promise.withResolvers();
  let state=createCozyState(), selected=0;
  const results=[];
  function send(type,args){
    const cmd={type,...args};
    return queue.submit(JSON.stringify(cmd),()=>{
      const result=dispatchCozy(state,cmd);
      assert.ok(result.ok);
      state=result.state;
      results.push(type);
    });
  }
  const running=queue.submit('clock',()=>promise);
  const plant=send('plant',{crop:'lettuce',plot:selected});
  const water=send('water',{plot:selected});
  assert.equal(send('water',{plot:selected}),null);
  selected=1;
  assert.equal(queue.size,3);
  assert.equal(state.water,120);
  resolve();
  await Promise.all([running,plant,water]);
  assert.equal(queue.size,0);
  assert.deepEqual(results,['plant','water']);
  assert.equal(state.seeds.lettuce,2);
  assert.equal(state.water,90);
  assert.equal(state.plots[0].soilWaterMm,42);
  assert.equal(state.plots[1].soilWaterMm,12);
});

test('write failure is visible, does not block the queue or permanently consume an intent', async()=>{
  const queue=new FarmIntents();
  const failed=queue.submit('order',()=>{throw new Error('saveUnavailable')});
  const next=queue.submit('inspect',()=>true);
  await assert.rejects(failed,/saveUnavailable/);
  assert.equal(await next,true);
  assert.equal(await queue.submit('order',()=>42),42);
  assert.equal(queue.size,0);
});

test('a bounded queue rejects overflow before running it',async()=>{
  const queue=new FarmIntents();
  const commands=Array.from({length:12},(_,i)=>queue.submit(String(i),()=>i));
  assert.equal(queue.submit('extra',()=>assert.fail()),null);
  await Promise.all(commands);
  assert.equal(queue.size,0);
});
