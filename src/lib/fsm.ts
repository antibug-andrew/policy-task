export type StateId = string;

export type InputSymbol = string | number;

export type TransitionMap<State extends StateId, SymbolType extends InputSymbol> = Record<
	State,
	Record<SymbolType, State>
>;

export interface FiniteStateMachineConfig<State extends StateId, SymbolType extends InputSymbol> {
  states: readonly State[];
  alphabet: readonly SymbolType[];
  initialState: State;
  acceptingStates?: readonly State[];
  transitions: TransitionMap<State, SymbolType>;
}

export class FiniteStateMachine<State extends StateId, SymbolType extends InputSymbol> {
  private readonly states: Set<State>;
  private readonly alphabet: Set<SymbolType>;
  private readonly acceptingStates: Set<State>;
  private currentState: State;
  private readonly initialState: State;
  private readonly transitions: TransitionMap<State, SymbolType>;

  constructor(config: FiniteStateMachineConfig<State, SymbolType>) {
    this.states = new Set(config.states);
    this.alphabet = new Set(config.alphabet);
    this.currentState = config.initialState;
    this.initialState = config.initialState;
    this.acceptingStates = new Set(config.acceptingStates ?? []);
    this.transitions = config.transitions;

    if (!this.states.has(this.currentState)) {
      throw new Error('Initial state must be in states set');
    }
  }

  public reset(): void {
    this.currentState = this.initialState;
  }

  public setState(state: State): void {
    if (!this.states.has(state)) {
      throw new Error('State is not part of this machine');
    }
    this.currentState = state;
  }

  public getState(): State {
    return this.currentState;
  }

  public isAccepting(): boolean {
    return this.acceptingStates.has(this.currentState);
  }

  public step(symbol: SymbolType): State {
    if (!this.alphabet.has(symbol)) {
      throw new Error('Symbol not in alphabet');
    }
    const next = this.transitions[this.currentState][symbol] as State | undefined;
    if (!next) {
      throw new Error('No transition defined for the given state and symbol');
    }
    this.currentState = next;
    return this.currentState;
  }

  public run(input: Iterable<SymbolType>): State {
    for (const symbol of input) {
      this.step(symbol);
    }
    return this.currentState;
  }
}

