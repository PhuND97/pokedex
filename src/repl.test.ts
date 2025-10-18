import { cleanInput } from './repl';
import { describe, test, expect } from 'vitest';

describe.each([
	{
		input: 'hello world',
		expected: ['hello', 'world'],
	},
])('cleanInput($input)', ({ input, expected }) => {
	test(`should return ${expected}`, () => {
		const actual = cleanInput(input);
		expect(actual).toEqual(expected);
		for (const i in expected) {
			expect(actual[i]).toBe(expected[i]);
		}
	});
});
