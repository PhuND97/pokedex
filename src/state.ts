import { createInterface, type Interface } from 'readline';
import { getCommands } from './commands.js';
import { PokeAPI } from './pokeapi.js';
import type { Pokemon } from './pokeapi.js';

export type State = {
	readline: Interface;
	commands: Record<string, CLICommand>;
	pokeAPI: PokeAPI;
	nextLocationsURL: string;
	prevLocationsURL: string;
	caughtPokemon: Record<string, Pokemon>;
};

export type CLICommand = {
	name: string;
	description: string;
	callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(): State {
	const commands = getCommands();

	const readline = createInterface({
		input: process.stdin,
		output: process.stdout,
		prompt: 'pokedex > ',
	});

	return {
		readline,
		commands,
		pokeAPI: new PokeAPI(),
		nextLocationsURL: '',
		prevLocationsURL: '',
		caughtPokemon: {},
	};
}
