// Execute com Node.js: node --test test_cnpj.cjs. Não chama APIs externas.
const {readFileSync}=require('node:fs');
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {normalizarCNPJ,validarCNPJNumerico}=new Function(readFileSync(require('node:path').join(__dirname,'Codigo.gs'),'utf8')+'\nreturn {normalizarCNPJ,validarCNPJNumerico};')();
const cases=[
  [
    "11.222.333/0001-81",
    true
  ],
  [
    "11222333000181",
    true
  ],
  [
    " 11222333000181 ",
    true
  ],
  [
    "11222333000180",
    false
  ],
  [
    "00000000000000",
    false
  ],
  [
    "11111111111111",
    false
  ],
  [
    "A11222333000181",
    false
  ],
  [
    "11.222.333/0001-8X",
    false
  ],
  [
    "1122233300018",
    false
  ],
  [
    "",
    false
  ],
  [
    "04252011000110",
    true
  ]
];
for(const [input,expected] of cases) test('formato e DV: '+JSON.stringify(input),()=>assert.equal(validarCNPJNumerico(normalizarCNPJ(input)),expected));
