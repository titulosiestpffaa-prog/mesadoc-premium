import {test} from 'node:test';import assert from 'node:assert/strict';import {readRecipient} from '../src/recipient.js';
test('destinatario siempre de K',()=>assert.equal(readRecipient({getCell:n=>({text:n===11?' Ministerio de Defensa ': 'Otro'})}),'Ministerio de Defensa'));
test('K vacía no inventa destinatario',()=>assert.equal(readRecipient({getCell:()=>({text:''})}),''));
test('K enriquecida',()=>assert.equal(readRecipient({getCell:()=>({value:{richText:[{text:'Oficina '},{text:'Legal'}]}})}),'Oficina Legal'));
test('K fórmula',()=>assert.equal(readRecipient({getCell:()=>({value:{formula:'A1',result:'Oficina Legal'}})}),'Oficina Legal'));
test('K fórmula sin resultado',()=>assert.equal(readRecipient({getCell:()=>({value:{formula:'A1'},text:'[object Object]'})}),''));
test('K combinada',()=>assert.equal(readRecipient({getCell:()=>({isMerged:true,master:{text:'Mesa de partes'}})}),'Mesa de partes'));
