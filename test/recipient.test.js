import {test} from 'node:test';import assert from 'node:assert/strict';import {readRecipient} from '../src/recipient.js';
test('destinatario siempre de K',()=>assert.equal(readRecipient({getCell:n=>({text:n===11?' Ministerio de Defensa ': 'Otro'})}),'Ministerio de Defensa'));
test('K vacía no inventa destinatario',()=>assert.equal(readRecipient({getCell:()=>({text:''})}),''));
