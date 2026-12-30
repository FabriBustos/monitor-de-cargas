const {test} = require('node:test');
const assert = require('node:assert/strict');
const {lectorExclusivo, crearMonitor} = require('./monitor');

test('el umbral exacto no dispara una alerta',()=>{
  assert.equal(crearMonitor(40).registrar(40).nueva,false);
});
test('no duplicar una alarma hasta que se acepte',()=>{
  const m=crearMonitor(40);
  assert.equal(m.registrar(41).nueva,true);
  assert.equal(m.registrar(42).total,1);
  assert.equal(m.registrar(36).pendiente,true);
  m.aceptar();
  assert.equal(m.registrar(43).total,2);
});
test('ignorar ciclos mientras una lectura está pendiente', async()=>{
  let terminar;
  const leer=lectorExclusivo(()=>new Promise(resolve=>{terminar=resolve}),()=>{});
  const primera=leer();
  assert.equal(await leer(),false);
  terminar(1);
  assert.equal(await primera,true);
});
test('un error no bloquea las lecturas posteriores',async()=>{
  let falla=true;
  const leer=lectorExclusivo(async()=>{if(falla) throw Error('sin datos');return 1},()=>{});
  await assert.rejects(leer,/sin datos/);
  falla=false;
  assert.equal(await leer(),true);
});
