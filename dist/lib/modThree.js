"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.modThreeFromBits = modThreeFromBits;
exports.modThree = modThree;
const fsm_1 = require("./fsm");
const states = ['S0', 'S1', 'S2'];
const alphabet = [0, 1];
const transitions = {
    S0: { 0: 'S0', 1: 'S1' },
    S1: { 0: 'S2', 1: 'S0' },
    S2: { 0: 'S1', 1: 'S2' }
};
function modThreeFromBits(bits) {
    const fsm = new fsm_1.FiniteStateMachine({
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
function modThree(binaryString) {
    if (!/^([01])*$/.test(binaryString)) {
        throw new Error('Input must be a string of 0s and 1s');
    }
    const bits = Array.from(binaryString, (ch) => (ch === '1' ? 1 : 0));
    return modThreeFromBits(bits);
}
