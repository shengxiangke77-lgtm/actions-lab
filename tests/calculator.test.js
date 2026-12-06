import test from 'node:test';
import assert from 'node:assert/strict';
import { add, subtract, multiply, divide } from '../src/calculator.js';

test('adds positive numbers', () => {
  assert.equal(add(2, 3), 5);
});

test('subtracts numbers', () => {
  assert.equal(subtract(5, 3), 2);
});

test('multiplies numbers', () => {
  assert.equal(multiply(4, 3), 12);
  assert.equal(multiply(-4, 3), -12);
});

test('divides numbers', () => {
  assert.equal(divide(10, 2), 5);
  assert.equal(divide(-9, 3), -3);
});

test('adds negative numbers', () => {
  assert.equal(add(-2, 1), -1);
  assert.equal(add(-2, -3), -5);
});

test('subtracts negative numbers', () => {
  assert.equal(subtract(-5, 3), -8);
  assert.equal(subtract(-5, -3), -2);
  assert.equal(subtract(2, -3), 5);
});

test('throws when dividing by zero', () => {
  assert.throws(() => divide(10, 0), /Division by zero/);
});
