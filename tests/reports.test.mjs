import test from 'node:test';
import assert from 'node:assert/strict';
import { findSourceLocations } from '../tools/reports.mjs';

test('starter meaning and sentence share their source tuple', async () => {
  const locations = await findSourceLocations('starter-1', 'answer');
  assert.equal(locations.meaning.file, 'js/spelling/words.js');
  assert.equal(locations.sentence.file, locations.meaning.file);
  assert.equal(locations.sentence.line, locations.meaning.line);
  assert.ok(locations.meaning.line > 0);
});

test('School Study List fields point to their separate maps', async () => {
  for (const [list, word] of [
    ['woc24-one-study', 'sky'],
    ['woc24-two-study', 'bronze'],
    ['woc24-three-study', 'tripe'],
  ]) {
    const locations = await findSourceLocations(list, word);
    assert.equal(locations.meaning.file, 'js/spelling/wocMeanings.js');
    assert.equal(locations.sentence.file, 'js/spelling/wocSentences.js');
    assert.ok(locations.meaning.line > 0 && locations.sentence.line > 0);
  }
});

test('Champions fields point to the selected list files', async () => {
  for (const [list, word, meaning, sentence] of [
    ['woc24-one-champions', 'abaft', 'champOne.js', 'champOneSentences.js'],
    ['woc24-two-champions', 'aardvark', 'champTwo.js', 'champTwoSentences.js'],
    ['woc24-three-champions', 'à fond', 'champThree.js', 'champThreeSentences.js'],
  ]) {
    const locations = await findSourceLocations(list, word);
    assert.equal(locations.meaning.file, `js/spelling/${meaning}`);
    assert.equal(locations.sentence.file, `js/spelling/${sentence}`);
    assert.ok(locations.meaning.line > 0 && locations.sentence.line > 0);
  }
});

test('unknown words have no local source locations', async () => {
  assert.deepEqual(await findSourceLocations('starter-1', 'missingword'), {
    meaning: null,
    sentence: null,
  });
});
