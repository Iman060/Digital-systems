**Digital System Design**

**Ultimate Midterm Preparation Guide**

*Covers: Definitions · Truth Tables · Gate Diagrams · Baby Verilog Code*

Study method for every block: Truth Table → Boolean Expression → Gate
Diagram → Verilog

1 · One-Sentence Definitions

**MUX (Multiplexer) ---** Selects one of several inputs and routes it to
a single output, based on select lines.

**DEC (Decoder) ---** Converts an n-bit binary input into activating
exactly one of 2\^n outputs.

**ENC (Encoder) ---** Converts one active line out of 2\^n inputs into
an n-bit binary code (opposite of a decoder).

**ALU (Arithmetic Logic Unit) ---** Performs arithmetic and logic
operations on binary numbers, chosen by a control/opcode signal.

**MAC (Multiply-Accumulate) ---** Multiplies two numbers and adds the
result to a running accumulated sum: acc = acc + (a \* b).

**HA (Half Adder) ---** Adds two single bits, producing Sum and Carry,
with no incoming carry.

**FA (Full Adder) ---** Adds two bits plus an incoming carry bit,
producing Sum and Carry-out.

**MUL (Multiplier) ---** Computes the product of two binary numbers.

**DIV (Divider) ---** Computes the quotient (and remainder) of dividing
one binary number by another.

**Register ---** A group of DFFs sharing a clock that stores a multi-bit
value, updated on each clock edge.

**DFF (D Flip-Flop) ---** A single-bit memory element that copies D to Q
on a clock edge.

**FPGA ---** A reconfigurable chip of programmable logic blocks and
interconnect used to implement custom digital circuits.

2 · Truth Tables, Boolean Expressions & Gate Diagrams

2.1 Half Adder (HA)

Adds two bits A and B. No incoming carry.

  ----------------- ----------------- ----------------- -----------------
  **A**             **B**             **Sum**           **Carry**

  0                 0                 0                 0

  0                 1                 1                 0

  1                 0                 1                 0

  1                 1                 0                 1
  ----------------- ----------------- ----------------- -----------------

**Boolean expressions:** Sum = A XOR B Carry = A AND B

**Gate diagram:** One XOR gate -\> Sum. One AND gate -\> Carry. That is
the entire Half Adder.

2.2 Full Adder (FA)

Adds three bits: A, B, and incoming carry Cin. Key trick: FA = 2 Half
Adders + 1 OR gate.

  -------------- -------------- -------------- -------------- --------------
  **A**          **B**          **Cin**        **Sum**        **Cout**

  0              0              0              0              0

  0              0              1              1              0

  0              1              0              1              0

  0              1              1              0              1

  1              0              0              1              0

  1              0              1              0              1

  1              1              0              0              1

  1              1              1              1              1
  -------------- -------------- -------------- -------------- --------------

**Boolean expressions:** Sum = A XOR B XOR Cin Cout = (A AND B) OR (Cin
AND (A XOR B))

**Gate diagram:** XOR(A,B) -\> XOR with Cin -\> Sum. AND(A,B) OR
AND(Cin, A XOR B) -\> Cout.

2.3 MUX --- 2-to-1 (base case)

Inputs I0, I1; select S; output Y.

  ----------------------------------- -----------------------------------
  **S**                               **Y**

  0                                   I0

  1                                   I1
  ----------------------------------- -----------------------------------

**Boolean expression:** Y = (S\' . I0) + (S . I1)

**Gate diagram:** AND(S\', I0), AND(S, I1), then OR the two AND outputs
together -\> Y.

2.4 MUX --- 4-to-1 (2-bit select, scaling pattern)

  ----------------------- ----------------------- -----------------------
  **S1**                  **S0**                  **Y**

  0                       0                       I0

  0                       1                       I1

  1                       0                       I2

  1                       1                       I3
  ----------------------- ----------------------- -----------------------

**Boolean expression:** Y = S1\'S0\'.I0 + S1\'S0.I1 + S1S0\'.I2 +
S1S0.I3

General n-to-1 MUX rule: needs n = log2(inputs) select lines; one AND
gate per input (n+1 inputs each) feeding one big OR gate.

2.5 Decoder --- 2-to-4

Inputs A1 A0. Outputs Y0..Y3 (only one HIGH at a time).

  ----------- ----------- ----------- ----------- ----------- -----------
  **A1**      **A0**      **Y3**      **Y2**      **Y1**      **Y0**

  0           0           0           0           0           1

  0           1           0           0           1           0

  1           0           0           1           0           0

  1           1           1           0           0           0
  ----------- ----------- ----------- ----------- ----------- -----------

**Boolean expressions:** Y0=A1\'A0\' Y1=A1\'A0 Y2=A1A0\' Y3=A1A0

General n-to-2\^n decoder: each output is a single AND gate of the
matching input literals (n-input AND gates), plus n NOT gates for
complements.

2.6 Encoder --- 4-to-2 (opposite of decoder)

Only one input line Y0..Y3 is active (=1) at a time; output is its
binary code A1 A0.

  ----------- ----------- ----------- ----------- ----------- -----------
  **Y3**      **Y2**      **Y1**      **Y0**      **A1**      **A0**

  0           0           0           1           0           0

  0           0           1           0           0           1

  0           1           0           0           1           0

  1           0           0           0           1           1
  ----------- ----------- ----------- ----------- ----------- -----------

**Boolean expressions:** A1 = Y2 + Y3 A0 = Y1 + Y3

2.7 D Flip-Flop (DFF)

Sequential (clocked), not combinational --- no static truth table, but a
characteristic table:

  ----------------------- ----------------------- -----------------------
  **Clock edge**          **D**                   **Q(next)**

  rising                  0                       0

  rising                  1                       1

  no edge                 x                       Q (holds previous
                                                  value)
  ----------------------- ----------------------- -----------------------

**Rule:** Q takes the value of D exactly at the rising edge of clock;
otherwise Q holds its value (memory).

3 · Baby Verilog Code (hand-writable versions)

Keep it simple: use assign for combinational logic, always @(\*) with
case for muxes/ALUs, always @(posedge clk) for sequential logic. Use reg
only when assigned inside an always block.

3.1 Half Adder

module half_adder(

input a, b,

output sum, carry

);

assign sum = a \^ b;

assign carry = a & b;

endmodule

3.2 Full Adder

module full_adder(

input a, b, cin,

output sum, cout

);

assign sum = a \^ b \^ cin;

assign cout = (a & b) \| (cin & (a \^ b));

endmodule

3.3 x-to-y Decoder (example: 2-to-4)

module decoder2to4(

input \[1:0\] a,

output reg \[3:0\] y

);

always @(\*) begin

case (a)

2\'b00: y = 4\'b0001;

2\'b01: y = 4\'b0010;

2\'b10: y = 4\'b0100;

2\'b11: y = 4\'b1000;

default: y = 4\'b0000;

endcase

end

endmodule

3.4 n-bit Adder (ripple carry, built from Full Adders)

One-bit case is just the Full Adder above. For n bits, chain n Full
Adders, passing carry out to carry in of the next stage.

module adder_nbit #(parameter N = 4) (

input \[N-1:0\] a, b,

input cin,

output \[N-1:0\] sum,

output cout

);

assign {cout, sum} = a + b + cin;

endmodule

// Structural (gate-level) version using Full Adders chained:

module adder_nbit_structural #(parameter N = 4) (

input \[N-1:0\] a, b,

input cin,

output \[N-1:0\] sum,

output cout

);

wire \[N:0\] carry;

assign carry\[0\] = cin;

genvar i;

generate

for (i = 0; i \< N; i = i + 1) begin : fa_chain

full_adder FA(

.a(a\[i\]), .b(b\[i\]), .cin(carry\[i\]),

.sum(sum\[i\]), .cout(carry\[i+1\])

);

end

endgenerate

assign cout = carry\[N\];

endmodule

3.5 n-bit Subtractor

1-bit trick: A - B = A + (NOT B) + 1, same idea as two\'s complement
addition. For n bits, invert B and add with cin = 1.

module subtractor_nbit #(parameter N = 4) (

input \[N-1:0\] a, b,

output \[N-1:0\] diff,

output borrow_out

);

assign {borrow_out, diff} = a + (\~b) + 1\'b1;

endmodule

3.6 n-bit Multiplier

1-bit case: single AND gate (1x1 = 1). For n bits, Verilog\'s \*
operator does the job directly; that is the expected \'baby\' version.

module multiplier_nbit #(parameter N = 4) (

input \[N-1:0\] a, b,

output \[2\*N-1:0\] product

);

assign product = a \* b;

endmodule

3.7 n-bit ALU

Uses a case statement on an opcode to choose the operation, like a big
MUX selecting between arithmetic/logic results.

module alu_nbit #(parameter N = 4) (

input \[N-1:0\] a, b,

input \[2:0\] opcode,

output reg \[N-1:0\] result

);

always @(\*) begin

case (opcode)

3\'b000: result = a + b; // add

3\'b001: result = a - b; // subtract

3\'b010: result = a & b; // AND

3\'b011: result = a \| b; // OR

3\'b100: result = a \^ b; // XOR

3\'b101: result = \~a; // NOT

default: result = 0;

endcase

end

endmodule

3.8 D Flip-Flop

module dff(

input clk, d,

output reg q

);

always @(posedge clk) begin

q \<= d;

end

endmodule

3.9 n-bit Register

module register_nbit #(parameter N = 4) (

input clk, rst,

input \[N-1:0\] d,

output reg \[N-1:0\] q

);

always @(posedge clk or posedge rst) begin

if (rst)

q \<= 0;

else

q \<= d;

end

endmodule

3.10 4-to-1 MUX (Verilog, case-based)

module mux4to1(

input \[3:0\] i0, i1, i2, i3,

input \[1:0\] sel,

output reg \[3:0\] y

);

always @(\*) begin

case (sel)

2\'b00: y = i0;

2\'b01: y = i1;

2\'b10: y = i2;

2\'b11: y = i3;

default: y = 4\'b0000;

endcase

end

endmodule

4 · How to Study Each Block (repeat for every topic)

1.  Build the truth table first --- smallest case (1-bit / 2-input)
    before generalizing.

2.  Read the Boolean expression directly off the truth table (SOP form:
    OR of ANDed minterms).

3.  Draw the gate diagram from the Boolean expression (AND / OR / XOR /
    NOT only).

4.  Write the Verilog: assign for pure combinational one-liners, always
    @(\*) + case for muxes/decoders/ALUs, always @(posedge clk) for
    anything sequential (DFF, registers).

5.  Re-write each Verilog module by hand from memory, multiple times,
    without looking.

Quick Self-Check Before the Exam

-   Can I define all 12 blocks in one sentence each, cold?

-   Can I draw HA and FA from memory, and explain FA = 2×HA + OR?

-   Can I build a 4-to-1 MUX truth table and expression without looking?

-   Can I hand-write Full Adder, Decoder, n-bit ALU, Subtractor, and
    Multiplier in Verilog without notes?

-   Do I understand why subtraction = add + invert + 1 (two\'s
    complement)?
