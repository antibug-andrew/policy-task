import { FiniteStateMachine } from './fsm';

type ModState = 'S0' | 'S1' | 'S2';
type Bit = 0 | 1;

const states: readonly ModState[] = ['S0', 'S1', 'S2'] as const;
const alphabet: readonly Bit[] = [0, 1] as const;

const transitions: Record<ModState, Record<Bit, ModState>> = {
  S0: { 0: 'S0', 1: 'S1' },
  S1: { 0: 'S2', 1: 'S0' },
  S2: { 0: 'S1', 1: 'S2' }
};

export function modThreeFromBits(bits: Iterable<Bit>): number {
  const fsm = new FiniteStateMachine<ModState, Bit>({
    states,
    alphabet,
    initialState: 'S0',
    transitions
  });

  const finalState = fsm.run(bits);
  switch (finalState) {
    case 'S0':
      return 0;
    case 'S1':
      return 1;
    case 'S2':
      return 2;
  }
}

export function modThree(binaryString: string): number {
  if (!/^([01])*$/.test(binaryString)) {
    throw new Error('Input must be a string of 0s and 1s');
  }
  const bits: Bit[] = Array.from(binaryString, (ch) => (ch === '1' ? 1 : 0)) as Bit[];
  return modThreeFromBits(bits);
}

