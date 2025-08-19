"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FiniteStateMachine = void 0;
class FiniteStateMachine {
    constructor(config) {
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
    reset() {
        this.currentState = this.initialState;
    }
    setState(state) {
        if (!this.states.has(state)) {
            throw new Error('State is not part of this machine');
        }
        this.currentState = state;
    }
    getState() {
        return this.currentState;
    }
    isAccepting() {
        return this.acceptingStates.has(this.currentState);
    }
    step(symbol) {
        if (!this.alphabet.has(symbol)) {
            throw new Error('Symbol not in alphabet');
        }
        const next = this.transitions[this.currentState][symbol];
        if (!next) {
            throw new Error('No transition defined for the given state and symbol');
        }
        this.currentState = next;
        return this.currentState;
    }
    run(input) {
        for (const symbol of input) {
            this.step(symbol);
        }
        return this.currentState;
    }
}
exports.FiniteStateMachine = FiniteStateMachine;
