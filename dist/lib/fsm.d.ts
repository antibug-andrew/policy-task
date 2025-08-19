export type StateId = string;
export type InputSymbol = string | number;
export type TransitionMap<State extends StateId, SymbolType extends InputSymbol> = Record<State, Record<SymbolType, State>>;
export interface FiniteStateMachineConfig<State extends StateId, SymbolType extends InputSymbol> {
    states: readonly State[];
    alphabet: readonly SymbolType[];
    initialState: State;
    acceptingStates?: readonly State[];
    transitions: TransitionMap<State, SymbolType>;
}
export declare class FiniteStateMachine<State extends StateId, SymbolType extends InputSymbol> {
    private readonly states;
    private readonly alphabet;
    private readonly acceptingStates;
    private currentState;
    private readonly initialState;
    private readonly transitions;
    constructor(config: FiniteStateMachineConfig<State, SymbolType>);
    reset(): void;
    setState(state: State): void;
    getState(): State;
    isAccepting(): boolean;
    step(symbol: SymbolType): State;
    run(input: Iterable<SymbolType>): State;
}
