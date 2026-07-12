export interface BlockData {
  slug: string;
  name: string;
  abbr: string;
  definition: string;
  truthTable: {
    headers: string[];
    rows: string[][];
  };
  diagramSvg?: string; // Inline SVG markup
  verilog: string;
}

export const blocks: BlockData[] = [
  {
    slug: "mux",
    name: "Multiplexer",
    abbr: "MUX",
    definition: "Selects one of several inputs and routes it to a single output, based on select lines.",
    truthTable: {
      headers: ["S", "Y"],
      rows: [
        ["0", "I0"],
        ["1", "I1"]
      ]
    },
    diagramSvg: `<svg viewBox="0 0 160 120" class="w-full max-w-[240px] h-auto stroke-current fill-none text-blue-600 dark:text-blue-400" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- Multiplexer Trapezoid -->
  <polygon points="40,20 120,40 120,80 40,100" class="fill-blue-50 dark:fill-blue-950/30 stroke-blue-500 dark:stroke-blue-400" stroke-width="2" />
  <!-- Inputs -->
  <line x1="15" y1="40" x2="40" y2="40" />
  <text x="25" y="35" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">I0</text>
  <line x1="15" y1="80" x2="40" y2="80" />
  <text x="25" y="75" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">I1</text>
  <!-- Select Line -->
  <line x1="80" y1="110" x2="80" y2="70" />
  <text x="80" y="118" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">S</text>
  <!-- Output -->
  <line x1="120" y1="60" x2="145" y2="60" />
  <text x="135" y="55" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">Y</text>
  <!-- Text Label inside MUX -->
  <text x="75" y="64" class="text-xs font-sans fill-blue-600 dark:fill-blue-400 font-bold" text-anchor="middle">MUX</text>
</svg>`,
    verilog: `module mux2to1(
    input i0, i1, sel,
    output y
);

    assign y = sel ? i1 : i0;

endmodule`
  },
  {
    slug: "dec",
    name: "Decoder",
    abbr: "DEC",
    definition: "Converts an n-bit binary input into activating exactly one of 2^n outputs.",
    truthTable: {
      headers: ["A1", "A0", "Y3", "Y2", "Y1", "Y0"],
      rows: [
        ["0", "0", "0", "0", "0", "1"],
        ["0", "1", "0", "0", "1", "0"],
        ["1", "0", "0", "1", "0", "0"],
        ["1", "1", "1", "0", "0", "0"]
      ]
    },
    diagramSvg: `<svg viewBox="0 0 160 120" class="w-full max-w-[240px] h-auto stroke-current fill-none text-indigo-600 dark:text-indigo-400" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- Decoder Block -->
  <rect x="40" y="20" width="80" height="80" rx="6" class="fill-indigo-50 dark:fill-indigo-950/30 stroke-indigo-500 dark:stroke-indigo-400" stroke-width="2" />
  <!-- Inputs -->
  <line x1="15" y1="45" x2="40" y2="45" />
  <text x="25" y="40" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">A1</text>
  <line x1="15" y1="75" x2="40" y2="75" />
  <text x="25" y="70" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">A0</text>
  <!-- Outputs -->
  <line x1="120" y1="30" x2="145" y2="30" />
  <text x="135" y="25" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">Y3</text>
  <line x1="120" y1="50" x2="145" y2="50" />
  <text x="135" y="45" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">Y2</text>
  <line x1="120" y1="70" x2="145" y2="70" />
  <text x="135" y="65" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">Y1</text>
  <line x1="120" y1="90" x2="145" y2="90" />
  <text x="135" y="85" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">Y0</text>
  <!-- Label -->
  <text x="80" y="64" class="text-xs font-sans fill-indigo-600 dark:fill-indigo-400 font-bold" text-anchor="middle">DEC 2:4</text>
</svg>`,
    verilog: `module decoder2to4(
    input [1:0] a,
    output reg [3:0] y
);

    always @(*) begin
        case (a)
            2'b00: y = 4'b0001;
            2'b01: y = 4'b0010;
            2'b10: y = 4'b0100;
            2'b11: y = 4'b1000;
            default: y = 4'b0000;
        endcase
    end

endmodule`
  },
  {
    slug: "enc",
    name: "Encoder",
    abbr: "ENC",
    definition: "Converts one active line out of 2^n inputs into an n-bit binary code (opposite of a decoder).",
    truthTable: {
      headers: ["Y3", "Y2", "Y1", "Y0", "A1", "A0"],
      rows: [
        ["0", "0", "0", "1", "0", "0"],
        ["0", "0", "1", "0", "0", "1"],
        ["0", "1", "0", "0", "1", "0"],
        ["1", "0", "0", "0", "1", "1"]
      ]
    },
    diagramSvg: `<svg viewBox="0 0 160 120" class="w-full max-w-[240px] h-auto stroke-current fill-none text-emerald-600 dark:text-emerald-400" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- Encoder Block -->
  <rect x="40" y="20" width="80" height="80" rx="6" class="fill-emerald-50 dark:fill-emerald-950/30 stroke-emerald-500 dark:stroke-emerald-400" stroke-width="2" />
  <!-- Inputs -->
  <line x1="15" y1="30" x2="40" y2="30" />
  <text x="25" y="25" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">Y3</text>
  <line x1="15" y1="50" x2="40" y2="50" />
  <text x="25" y="45" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">Y2</text>
  <line x1="15" y1="70" x2="40" y2="70" />
  <text x="25" y="65" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">Y1</text>
  <line x1="15" y1="90" x2="40" y2="90" />
  <text x="25" y="85" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">Y0</text>
  <!-- Outputs -->
  <line x1="120" y1="45" x2="145" y2="45" />
  <text x="135" y="40" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">A1</text>
  <line x1="120" y1="75" x2="145" y2="75" />
  <text x="135" y="70" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">A0</text>
  <!-- Label -->
  <text x="80" y="64" class="text-xs font-sans fill-emerald-600 dark:fill-emerald-400 font-bold" text-anchor="middle">ENC 4:2</text>
</svg>`,
    verilog: `module encoder4to2(
    input [3:0] y,
    output reg [1:0] a
);

    always @(*) begin
        case (y)
            4'b0001: a = 2'b00;
            4'b0010: a = 2'b01;
            4'b0100: a = 2'b10;
            4'b1000: a = 2'b11;
            default: a = 2'b00;
        endcase
    end

endmodule`
  },
  {
    slug: "alu",
    name: "Arithmetic Logic Unit",
    abbr: "ALU",
    definition: "Performs arithmetic and logic operations on binary numbers, chosen by a control/opcode signal.",
    truthTable: {
      headers: ["Opcode", "Operation", "Result (Y)"],
      rows: [
        ["3'b000", "Add", "A + B"],
        ["3'b001", "Subtract", "A - B"],
        ["3'b010", "AND", "A & B"],
        ["3'b011", "OR", "A | B"],
        ["3'b100", "XOR", "A ^ B"],
        ["3'b101", "NOT", "~A"]
      ]
    },
    diagramSvg: `<svg viewBox="0 0 160 120" class="w-full max-w-[240px] h-auto stroke-current fill-none text-purple-600 dark:text-purple-400" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- ALU V-shape Block -->
  <polygon points="40,20 70,20 80,40 90,20 120,20 110,90 50,90" class="fill-purple-50 dark:fill-purple-950/30 stroke-purple-500 dark:stroke-purple-400" stroke-width="2" />
  <!-- Inputs -->
  <line x1="15" y1="35" x2="45" y2="35" />
  <text x="20" y="30" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">A</text>
  <line x1="145" y1="35" x2="115" y2="35" />
  <text x="140" y="30" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">B</text>
  <!-- Opcode / Select -->
  <line x1="80" y1="110" x2="80" y2="90" />
  <text x="80" y="118" class="text-[9px] font-mono fill-current font-semibold" text-anchor="middle">Op [2:0]</text>
  <!-- Output -->
  <line x1="80" y1="90" x2="80" y2="105" />
  <text x="95" y="100" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">Out</text>
  <!-- Label -->
  <text x="80" y="55" class="text-xs font-sans fill-purple-600 dark:fill-purple-400 font-bold" text-anchor="middle">ALU</text>
</svg>`,
    verilog: `module alu_nbit #(parameter N = 4) (
    input [N-1:0] a, b,
    input [2:0] opcode,
    output reg [N-1:0] result
);

    always @(*) begin
        case (opcode)
            3'b000: result = a + b;  // ADD
            3'b001: result = a - b;  // SUB
            3'b010: result = a & b;  // AND
            3'b011: result = a | b;  // OR
            3'b100: result = a ^ b;  // XOR
            3'b101: result = ~a;     // NOT
            default: result = {N{1'b0}};
        endcase
    end

endmodule`
  },
  {
    slug: "mac",
    name: "Multiply-Accumulate",
    abbr: "MAC",
    definition: "Multiplies two numbers and adds the result to a running accumulated sum: acc = acc + (a * b).",
    truthTable: {
      headers: ["CLK", "RST", "Operation", "Next acc"],
      rows: [
        ["↑", "1", "Clear accumulator", "0"],
        ["↑", "0", "Multiply & accumulate", "acc + (A * B)"]
      ]
    },
    diagramSvg: `<svg viewBox="0 0 160 120" class="w-full max-w-[240px] h-auto stroke-current fill-none text-amber-600 dark:text-amber-400" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- Multiplier Box -->
  <rect x="30" y="20" width="40" height="30" rx="4" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-500 dark:stroke-amber-400" stroke-width="2" />
  <text x="50" y="38" class="text-xs font-sans fill-amber-600 dark:fill-amber-400 font-bold" text-anchor="middle">MUL</text>
  <!-- Adder Box -->
  <rect x="90" y="35" width="40" height="30" rx="4" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-500 dark:stroke-amber-400" stroke-width="2" />
  <text x="110" y="53" class="text-xs font-sans fill-amber-600 dark:fill-amber-400 font-bold" text-anchor="middle">ADD</text>
  <!-- Register Box -->
  <rect x="90" y="80" width="40" height="30" rx="4" class="fill-amber-50 dark:fill-amber-950/30 stroke-amber-500 dark:stroke-amber-400" stroke-width="2" />
  <text x="110" y="98" class="text-xs font-sans fill-amber-600 dark:fill-amber-400 font-bold" text-anchor="middle">REG</text>
  
  <!-- Inputs to MUL -->
  <line x1="10" y1="28" x2="30" y2="28" />
  <text x="18" y="23" class="text-[9px] font-mono fill-current font-semibold" text-anchor="middle">A</text>
  <line x1="10" y1="42" x2="30" y2="42" />
  <text x="18" y="37" class="text-[9px] font-mono fill-current font-semibold" text-anchor="middle">B</text>
  
  <!-- MUL to ADD -->
  <path d="M 70,35 L 90,35" />
  
  <!-- Register Clock -->
  <path d="M 90,95 L 96,98 L 90,101" />
  <line x1="75" y1="98" x2="90" y2="98" />
  <text x="68" y="101" class="text-[9px] font-mono fill-current font-semibold" text-anchor="middle">CLK</text>

  <!-- ADD to REG -->
  <line x1="110" y1="65" x2="110" y2="80" />

  <!-- Feedback: REG to ADD -->
  <path d="M 130,95 L 145,95 L 145,50 L 130,50" />
  <circle cx="138" cy="95" r="1.5" class="fill-current" />

  <!-- Output -->
  <line x1="130" y1="95" x2="155" y2="95" />
  <text x="150" y="90" class="text-[9px] font-mono fill-current font-semibold" text-anchor="middle">acc</text>
</svg>`,
    verilog: `module mac #(parameter N = 4) (
    input clk, rst,
    input [N-1:0] a, b,
    output reg [2*N:0] acc
);

    always @(posedge clk or posedge rst) begin
        if (rst) begin
            acc <= 0;
        end else begin
            acc <= acc + (a * b);
        end
    end

endmodule`
  },
  {
    slug: "ha",
    name: "Half Adder",
    abbr: "HA",
    definition: "Adds two single bits, producing Sum and Carry, with no incoming carry.",
    truthTable: {
      headers: ["A", "B", "Sum", "Carry"],
      rows: [
        ["0", "0", "0", "0"],
        ["0", "1", "1", "0"],
        ["1", "0", "1", "0"],
        ["1", "1", "0", "1"]
      ]
    },
    diagramSvg: `<svg viewBox="0 0 160 120" class="w-full max-w-[240px] h-auto stroke-current fill-none text-rose-600 dark:text-rose-400" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- XOR Gate -->
  <path d="M 40,20 C 50,20 55,25 60,35 C 55,45 50,50 40,50 C 45,40 45,30 40,20 Z" class="fill-rose-50 dark:fill-rose-950/30 stroke-rose-500 dark:stroke-rose-400" />
  <path d="M 37,20 C 42,30 42,40 37,50" />
  <!-- AND Gate -->
  <path d="M 40,70 L 55,70 C 65,70 65,100 55,100 L 40,100 Z" class="fill-rose-50 dark:fill-rose-950/30 stroke-rose-500 dark:stroke-rose-400" />
  <!-- Signal Connections -->
  <!-- A Input -->
  <line x1="15" y1="28" x2="40" y2="28" />
  <circle cx="25" cy="28" r="2" class="fill-current" />
  <path d="M 25,28 L 25,78 L 40,78" />
  <text x="10" y="31" class="text-[10px] font-mono fill-current font-semibold">A</text>
  <!-- B Input -->
  <line x1="15" y1="42" x2="38" y2="42" />
  <circle cx="30" cy="42" r="2" class="fill-current" />
  <path d="M 30,42 L 30,92 L 40,92" />
  <text x="10" y="45" class="text-[10px] font-mono fill-current font-semibold">B</text>
  <!-- Outputs -->
  <line x1="60" y1="35" x2="140" y2="35" />
  <text x="145" y="38" class="text-[10px] font-mono fill-current font-semibold">Sum</text>
  <line x1="60" y1="85" x2="140" y2="85" />
  <text x="145" y="88" class="text-[10px] font-mono fill-current font-semibold">Carry</text>
</svg>`,
    verilog: `module half_adder(
    input a, b,
    output sum, carry
);

    assign sum = a ^ b;
    assign carry = a & b;

endmodule`
  },
  {
    slug: "fa",
    name: "Full Adder",
    abbr: "FA",
    definition: "Adds two bits plus an incoming carry bit, producing Sum and Carry-out.",
    truthTable: {
      headers: ["A", "B", "Cin", "Sum", "Cout"],
      rows: [
        ["0", "0", "0", "0", "0"],
        ["0", "0", "1", "1", "0"],
        ["0", "1", "0", "1", "0"],
        ["0", "1", "1", "0", "1"],
        ["1", "0", "0", "1", "0"],
        ["1", "0", "1", "0", "1"],
        ["1", "1", "0", "0", "1"],
        ["1", "1", "1", "1", "1"]
      ]
    },
    diagramSvg: `<svg viewBox="0 0 160 120" class="w-full max-w-[240px] h-auto stroke-current fill-none text-rose-600 dark:text-rose-400" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- HA1 Block -->
  <rect x="25" y="20" width="35" height="40" rx="4" class="fill-rose-50 dark:fill-rose-950/30 stroke-rose-500 dark:stroke-rose-400" stroke-width="2" />
  <text x="42.5" y="44" class="text-[10px] font-sans fill-rose-600 dark:fill-rose-400 font-bold" text-anchor="middle">HA1</text>
  
  <!-- HA2 Block -->
  <rect x="85" y="35" width="35" height="40" rx="4" class="fill-rose-50 dark:fill-rose-950/30 stroke-rose-500 dark:stroke-rose-400" stroke-width="2" />
  <text x="102.5" y="59" class="text-[10px] font-sans fill-rose-600 dark:fill-rose-400 font-bold" text-anchor="middle">HA2</text>

  <!-- OR Gate -->
  <path d="M 135,80 C 138,80 142,83 145,88 C 142,93 138,95 135,95 C 137,88 137,87 135,80 Z" class="fill-rose-50 dark:fill-rose-950/30 stroke-rose-500 dark:stroke-rose-400" />

  <!-- Inputs to HA1 -->
  <line x1="10" y1="30" x2="25" y2="30" />
  <text x="16" y="25" class="text-[9px] font-mono fill-current font-semibold" text-anchor="middle">A</text>
  <line x1="10" y1="50" x2="25" y2="50" />
  <text x="16" y="45" class="text-[9px] font-mono fill-current font-semibold" text-anchor="middle">B</text>

  <!-- HA1 sum to HA2 input -->
  <line x1="60" y1="30" x2="70" y2="30" />
  <path d="M 70,30 L 70,45 L 85,45" />
  <text x="68" y="25" class="text-[8px] font-mono fill-current" text-anchor="middle">S1</text>

  <!-- Cin to HA2 input -->
  <line x1="70" y1="65" x2="85" y2="65" />
  <text x="62" y="62" class="text-[9px] font-mono fill-current font-semibold" text-anchor="middle">Cin</text>

  <!-- HA2 sum to output (Sum) -->
  <line x1="120" y1="45" x2="150" y2="45" />
  <text x="145" y="40" class="text-[9px] font-mono fill-current font-semibold" text-anchor="middle">Sum</text>

  <!-- HA1 carry to OR input -->
  <path d="M 60,50 L 75,50 L 75,85 L 135,85" />
  <text x="70" y="80" class="text-[8px] font-mono fill-current" text-anchor="middle">C1</text>

  <!-- HA2 carry to OR input -->
  <path d="M 120,65 L 128,65 L 128,91 L 135,91" />
  <text x="124" y="60" class="text-[8px] font-mono fill-current" text-anchor="middle">C2</text>

  <!-- OR Output (Cout) -->
  <line x1="145" y1="88" x2="155" y2="88" />
  <text x="151" y="100" class="text-[9px] font-mono fill-current font-semibold" text-anchor="middle">Cout</text>
</svg>`,
    verilog: `module full_adder(
    input a, b, cin,
    output sum, cout
);

    assign sum = a ^ b ^ cin;
    assign cout = (a & b) | (cin & (a ^ b));

endmodule`
  },
  {
    slug: "mul",
    name: "Multiplier",
    abbr: "MUL",
    definition: "Computes the product of two binary numbers.",
    truthTable: {
      headers: ["A", "B", "Product (Y = A * B)"],
      rows: [
        ["00", "00", "0000"],
        ["01", "10", "0010"],
        ["10", "10", "0100"],
        ["11", "11", "1001"]
      ]
    },
    diagramSvg: `<svg viewBox="0 0 160 120" class="w-full max-w-[240px] h-auto stroke-current fill-none text-orange-600 dark:text-orange-400" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- Multiplier Block -->
  <rect x="40" y="20" width="80" height="80" rx="6" class="fill-orange-50 dark:fill-orange-950/30 stroke-orange-500 dark:stroke-orange-400" stroke-width="2" />
  <!-- Inputs -->
  <line x1="15" y1="45" x2="40" y2="45" />
  <text x="25" y="40" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">A [1:0]</text>
  <!-- Bus slash on A -->
  <line x1="28" y1="48" x2="32" y2="42" />

  <line x1="15" y1="75" x2="40" y2="75" />
  <text x="25" y="70" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">B [1:0]</text>
  <!-- Bus slash on B -->
  <line x1="28" y1="78" x2="32" y2="72" />

  <!-- Output -->
  <line x1="120" y1="60" x2="145" y2="60" />
  <text x="135" y="55" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">Y [3:0]</text>
  <!-- Bus slash on output -->
  <line x1="130" y1="63" x2="134" y2="57" />

  <!-- Label -->
  <text x="80" y="64" class="text-xs font-sans fill-orange-600 dark:fill-orange-400 font-bold" text-anchor="middle">MULT 2x2</text>
</svg>`,
    verilog: `module multiplier_nbit #(parameter N = 4) (
    input [N-1:0] a, b,
    output [2*N-1:0] product
);

    assign product = a * b;

endmodule`
  },
  {
    slug: "div",
    name: "Divider",
    abbr: "DIV",
    definition: "Computes the quotient (and remainder) of dividing one binary number by another.",
    truthTable: {
      headers: ["Dividend (A)", "Divisor (B)", "Quotient (Q)", "Remainder (R)"],
      rows: [
        ["A", "B", "A / B", "A % B"]
      ]
    },
    diagramSvg: `<svg viewBox="0 0 160 120" class="w-full max-w-[240px] h-auto stroke-current fill-none text-fuchsia-600 dark:text-fuchsia-400" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- Divider Block -->
  <rect x="40" y="20" width="80" height="80" rx="6" class="fill-fuchsia-50 dark:fill-fuchsia-950/30 stroke-fuchsia-500 dark:stroke-fuchsia-400" stroke-width="2" />
  <!-- Inputs -->
  <line x1="15" y1="45" x2="40" y2="45" />
  <text x="25" y="40" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">A [3:0]</text>
  <line x1="28" y1="48" x2="32" y2="42" />

  <line x1="15" y1="75" x2="40" y2="75" />
  <text x="25" y="70" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">B [3:0]</text>
  <line x1="28" y1="78" x2="32" y2="72" />

  <!-- Outputs -->
  <line x1="120" y1="45" x2="145" y2="45" />
  <text x="135" y="40" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">Q [3:0]</text>
  <line x1="130" y1="48" x2="134" y2="42" />

  <line x1="120" y1="75" x2="145" y2="75" />
  <text x="135" y="70" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">R [3:0]</text>
  <line x1="130" y1="78" x2="134" y2="72" />

  <!-- Label -->
  <text x="80" y="64" class="text-xs font-sans fill-fuchsia-600 dark:fill-fuchsia-400 font-bold" text-anchor="middle">DIV 4/4</text>
</svg>`,
    verilog: `module divider_nbit #(parameter N = 4) (
    input [N-1:0] a, b,
    output [N-1:0] quotient,
    output [N-1:0] remainder
);

    assign quotient = a / b;
    assign remainder = a % b;

endmodule`
  },
  {
    slug: "register",
    name: "Register",
    abbr: "Register",
    definition: "A group of DFFs sharing a clock that stores a multi-bit value, updated on each clock edge.",
    truthTable: {
      headers: ["CLK", "RST", "D [N-1:0]", "Q [N-1:0]"],
      rows: [
        ["↑", "1", "x", "0"],
        ["↑", "0", "Data", "Data"],
        ["No Edge", "0", "x", "Q (hold)"]
      ]
    },
    diagramSvg: `<svg viewBox="0 0 160 120" class="w-full max-w-[240px] h-auto stroke-current fill-none text-cyan-600 dark:text-cyan-400" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- Register Block -->
  <rect x="40" y="20" width="80" height="80" rx="6" class="fill-cyan-50 dark:fill-cyan-950/30 stroke-cyan-500 dark:stroke-cyan-400" stroke-width="2" />
  
  <!-- Inputs -->
  <line x1="15" y1="40" x2="40" y2="40" />
  <text x="25" y="35" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">D [3:0]</text>
  <line x1="28" y1="43" x2="32" y2="37" />

  <!-- Triangle for Clock -->
  <path d="M 40,75 L 50,80 L 40,85" />
  <line x1="15" y1="80" x2="40" y2="80" />
  <text x="25" y="75" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">CLK</text>

  <!-- Reset line from bottom -->
  <line x1="80" y1="110" x2="80" y2="100" />
  <text x="80" y="118" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">RST</text>

  <!-- Output -->
  <line x1="120" y1="50" x2="145" y2="50" />
  <text x="135" y="45" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">Q [3:0]</text>
  <line x1="130" y1="53" x2="134" y2="47" />

  <!-- Label -->
  <text x="80" y="64" class="text-xs font-sans fill-cyan-600 dark:fill-cyan-400 font-bold" text-anchor="middle">REG 4-bit</text>
</svg>`,
    verilog: `module register_nbit #(parameter N = 4) (
    input clk, rst,
    input [N-1:0] d,
    output reg [N-1:0] q
);

    always @(posedge clk or posedge rst) begin
        if (rst) begin
            q <= {N{1'b0}};
        end else begin
            q <= d;
        end
    end

endmodule`
  },
  {
    slug: "dff",
    name: "D Flip-Flop",
    abbr: "DFF",
    definition: "A single-bit memory element that copies D to Q on a clock edge.",
    truthTable: {
      headers: ["Clock edge", "D", "Q (next)"],
      rows: [
        ["rising (↑)", "0", "0"],
        ["rising (↑)", "1", "1"],
        ["no edge", "x", "Q (holds value)"]
      ]
    },
    diagramSvg: `<svg viewBox="0 0 160 120" class="w-full max-w-[240px] h-auto stroke-current fill-none text-sky-600 dark:text-sky-400" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- DFF Box -->
  <rect x="40" y="20" width="80" height="80" rx="6" class="fill-sky-50 dark:fill-sky-950/30 stroke-sky-500 dark:stroke-sky-400" stroke-width="2" />
  <!-- Triangle Clock Input -->
  <path d="M 40,75 L 50,80 L 40,85" />
  <!-- Inputs -->
  <line x1="15" y1="40" x2="40" y2="40" />
  <text x="25" y="35" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">D</text>
  <line x1="15" y1="80" x2="40" y2="80" />
  <text x="25" y="75" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">CLK</text>
  <!-- Outputs -->
  <line x1="120" y1="40" x2="145" y2="40" />
  <text x="135" y="35" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">Q</text>
  <line x1="120" y1="80" x2="145" y2="80" />
  <text x="135" y="75" class="text-[10px] font-mono fill-current font-semibold" text-anchor="middle">Q'</text>
  <!-- Label -->
  <text x="80" y="64" class="text-xs font-sans fill-sky-600 dark:fill-sky-400 font-bold" text-anchor="middle">DFF</text>
</svg>`,
    verilog: `module dff(
    input clk, d,
    output reg q
);

    always @(posedge clk) begin
        q <= d;
    end

endmodule`
  },
  {
    slug: "fpga",
    name: "Field Programmable Gate Array",
    abbr: "FPGA",
    definition: "A reconfigurable chip of programmable logic blocks and interconnect used to implement custom digital circuits.",
    truthTable: {
      headers: ["SRAM Bits", "A, B, C, D (Inputs)", "F(A,B,C,D) (Output)"],
      rows: [
        ["Configuration", "Select vectors", "Selected SRAM cell value"]
      ]
    },
    diagramSvg: `<svg viewBox="0 0 160 120" class="w-full max-w-[240px] h-auto stroke-current fill-none text-violet-600 dark:text-violet-400" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- LUT4 Box -->
  <rect x="35" y="25" width="35" height="45" rx="4" class="fill-violet-50 dark:fill-violet-950/30 stroke-violet-500 dark:stroke-violet-400" stroke-width="2" />
  <text x="52.5" y="51" class="text-[10px] font-sans fill-violet-600 dark:fill-violet-400 font-bold" text-anchor="middle">LUT4</text>

  <!-- DFF Box -->
  <rect x="85" y="50" width="25" height="30" rx="2" class="fill-violet-50 dark:fill-violet-950/30 stroke-violet-500 dark:stroke-violet-400" stroke-width="2" />
  <text x="97.5" y="68" class="text-[8px] font-sans fill-violet-600 dark:fill-violet-400 font-bold" text-anchor="middle">DFF</text>
  <!-- Clock triangle on DFF -->
  <path d="M 85,70 L 90,72 L 85,74" />

  <!-- MUX Block -->
  <polygon points="120,35 135,40 135,65 120,70" class="fill-violet-50 dark:fill-violet-950/30 stroke-violet-500 dark:stroke-violet-400" stroke-width="2" />
  <text x="127.5" y="56" class="text-[8px] font-sans fill-violet-600 dark:fill-violet-400 font-bold" text-anchor="middle">M</text>

  <!-- LUT inputs -->
  <line x1="15" y1="32" x2="35" y2="32" />
  <line x1="15" y1="42" x2="35" y2="42" />
  <line x1="15" y1="52" x2="35" y2="52" />
  <line x1="15" y1="62" x2="35" y2="62" />
  <text x="25" y="28" class="text-[8px] font-mono fill-current" text-anchor="middle">Inputs</text>

  <!-- LUT output to MUX input 0 & DFF input D -->
  <path d="M 70,47 L 78,47 L 78,60 L 85,60" />
  <circle cx="78" cy="47" r="1.5" class="fill-current" />
  <path d="M 78,47 L 120,47" />

  <!-- DFF output Q to MUX input 1 -->
  <path d="M 110,65 L 120,65" />

  <!-- Output -->
  <line x1="135" y1="52" x2="155" y2="52" />
  <text x="150" y="47" class="text-[9px] font-mono fill-current font-semibold" text-anchor="middle">Out</text>
</svg>`,
    verilog: `// Abstract model of an FPGA Configurable Logic Block (CLB)
// implementing a 4-input Lookup Table (LUT4) using SRAM bits.
module clb_lut4(
    input [15:0] sram_config, // 16 SRAM cell configuration bits
    input [3:0] lut_inputs,   // 4 select inputs
    output lut_output
);

    // 16-to-1 MUX selects the configuration bit matching inputs
    assign lut_output = sram_config[lut_inputs];

endmodule`
  }
];

export function getBlocksList(): BlockData[] {
  return blocks;
}

export function getBlockBySlug(slug: string): BlockData | undefined {
  return blocks.find(b => b.slug.toLowerCase() === slug.toLowerCase());
}
