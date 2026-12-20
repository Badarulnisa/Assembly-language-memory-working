# Assembly Language Memory Working

An 8086 assembly simulator that shows memory and the stack, and how everything works, in a less confusing way than the emulator.

Built for CSCS3543 Computer Organization and Assembly Language at UCP. It runs a program one instruction at a time and shows exactly what each instruction changed.

## Run it

Open `index.html` in any browser. There is nothing to install and no build step.

## How to use it

1. Pick a program from the list at the top. Programs are grouped as Basics, Lab 7 and Lab 9.
2. Press **Step**. The focus card on the right shows the instruction about to run and what it does.
3. After each step, the card also lists what changed, for example `SP FFF2→FFF0, wrote memory 2FFF0`.
4. Open the **Registers**, **Memory**, **Stack** or **History** tab to see the details. An amber dot on a tab means the last step changed something there.
5. **Back** undoes a step. **Play** steps automatically. **Run to end** finishes the program. **Edit program** lets you type or paste your own code.

Programs that read the keyboard (Lab 9 Tasks 1 and 3) have a "Type … for me" button. You can also type into the keyboard box under the console.

## What is included

Every program and task from the two lab manuals.

| Lab | Contents |
| --- | --- |
| Lab 7: Stack and Procedures | Programs 1 to 5 (main procedure, parameters in registers, parameters on the stack, array by reference, local variables). Task 1: `SUM` adds arrays A and B into C. Task 2: palindrome check, result in DL. |
| Lab 9: Interrupts | Print a string, read a digit, divide error hook (INT 0), overflow hook (INT 4). Task 1: read a 16-bit hex number. Task 2: print a number in hex. Task 3: add two hex numbers. Task 4: hook INT 65h with add, multiply and divide services. |
| Basics | Add two numbers, sum an array with a loop, swap with the stack, print a string, print 1 to 5, largest in an array. |

The Lab 7 Program 5 handout writes both local variables to `[bp-2]`, so the second overwrites the first. The simulator version uses `[bp-4]` for the second.

## What the simulator understands

- Data movement and arithmetic: `MOV`, `XCHG`, `LEA`, `ADD`, `SUB`, `ADC`, `SBB`, `INC`, `DEC`, `NEG`, `CMP`, `MUL`, `DIV`
- Logic, shifts and rotates: `AND`, `OR`, `XOR`, `NOT`, `TEST`, `SHL`, `SHR`, `ROL`, `ROR`
- Control flow: `JMP`, `LOOP`, `JCXZ` and the conditional jumps (`JE`, `JNE`, `JG`, `JGE`, `JL`, `JLE`, `JA`, `JAE`, `JB`, `JBE`, `JC`, `JNC`, `JS`, `JNS`)
- Stack and procedures: `PUSH`, `POP`, `PUSHF`, `POPF`, `CALL`, `RET`, `PROC` / `ENDP`
- Interrupts: `INT`, `INTO`, `IRET`, segment overrides such as `es:[0]`, and hooking by writing to the interrupt vector table
- Built-in services: INT 21h functions 1, 2, 7, 9 and 4Ch, and INT 10h function 9
- Data: `DB`, `DW`, `DUP`, `EQU`, `offset`, `byte ptr` and `word ptr`

## Limits

This is a teaching tool, not a full emulator. It does not simulate cursor position or screen colours (INT 10h function 2 and the attribute byte of function 9 are accepted and ignored), file or disk services, or hardware interrupts. The data segment view shows the first 128 bytes.

## Tests

```
npm install
npm test
```

The test runner loads the page, runs every lab program and task with real input, and checks the results. For example, Task 3 with the input `12AB` and `00FF` must print `13AA`, and the INT 65h hook must return 17, 60, and a quotient of 14 with remainder 2.

## Files

- `index.html`: the whole simulator, in one file
- `tests/run.mjs`: the test runner
- `package.json`: test script and the `jsdom` dependency
