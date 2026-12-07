import { test } from 'node:test';
import assert from 'node:assert/strict';
import { esGestora, requerirGestora } from '../lib/negoci/sessio.js';

const albert = { id: 'u-albert', rol: 'admin' };
const leo = { id: 'u-leo', rol: 'admin' };
const marta = { id: 'u-marta', rol: 'usuari' };
const canMas = { id: 2, gestor_id: 'u-albert' };

test('només la persona gestora (admin) pot gestionar la seva instal·lació', () => {
  assert.equal(esGestora(albert, canMas), true);
  assert.equal(esGestora(leo, canMas), false); // admin d'un altre club
  assert.equal(esGestora(marta, { id: 3, gestor_id: 'u-marta' }), false); // no és admin
  assert.equal(esGestora(albert, null), false);
});

test('requerirGestora llança un error 403 si no és la gestora', () => {
  assert.doesNotThrow(() => requerirGestora(albert, canMas));
  assert.throws(() => requerirGestora(leo, canMas), (e) => e.status === 403);
});
