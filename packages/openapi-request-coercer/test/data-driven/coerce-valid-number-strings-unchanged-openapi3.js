module.exports = {
  args: {
    parameters: [
      {
        in: 'query',
        name: 'integer_zero',
        schema: {
          type: 'integer',
        },
      },
      {
        in: 'query',
        name: 'integer_neg',
        schema: {
          type: 'integer',
        },
      },
      {
        in: 'query',
        name: 'integer_pos',
        schema: {
          type: 'integer',
        },
      },
      {
        in: 'query',
        name: 'integer_dec',
        schema: {
          type: 'integer',
        },
      },
      {
        in: 'query',
        name: 'integer_negdec',
        schema: {
          type: 'integer',
        },
      },
      {
        in: 'query',
        name: 'integer_exp',
        schema: {
          type: 'integer',
        },
      },
      {
        in: 'query',
        name: 'integer_negexp',
        schema: {
          type: 'integer',
        },
      },
      {
        in: 'query',
        name: 'integer_plus',
        schema: {
          type: 'integer',
        },
      },
      {
        in: 'query',
        name: 'integer_padded',
        schema: {
          type: 'integer',
        },
      },
      {
        in: 'query',
        name: 'integer_hex',
        schema: {
          type: 'integer',
        },
      },
      {
        in: 'query',
        name: 'integer_tiny',
        schema: {
          type: 'integer',
        },
      },
      {
        in: 'query',
        name: 'number_zero',
        schema: {
          type: 'number',
        },
      },
      {
        in: 'query',
        name: 'number_neg',
        schema: {
          type: 'number',
        },
      },
      {
        in: 'query',
        name: 'number_pos',
        schema: {
          type: 'number',
        },
      },
      {
        in: 'query',
        name: 'number_dec',
        schema: {
          type: 'number',
        },
      },
      {
        in: 'query',
        name: 'number_negdec',
        schema: {
          type: 'number',
        },
      },
      {
        in: 'query',
        name: 'number_exp',
        schema: {
          type: 'number',
        },
      },
      {
        in: 'query',
        name: 'number_negexp',
        schema: {
          type: 'number',
        },
      },
      {
        in: 'query',
        name: 'number_plus',
        schema: {
          type: 'number',
        },
      },
      {
        in: 'query',
        name: 'number_padded',
        schema: {
          type: 'number',
        },
      },
      {
        in: 'query',
        name: 'number_hex',
        schema: {
          type: 'number',
        },
      },
      {
        in: 'query',
        name: 'number_tiny',
        schema: {
          type: 'number',
        },
      },
    ],
  },
  request: {
    headers: null,
    query: {
      integer_zero: '0',
      integer_neg: '-1',
      integer_pos: '7',
      integer_dec: '1.5',
      integer_negdec: '-2.5',
      integer_exp: '1e3',
      integer_negexp: '-1.5e-2',
      integer_plus: '+5',
      integer_padded: ' 5 ',
      integer_hex: '0x10',
      integer_tiny: '0.0',
      number_zero: '0',
      number_neg: '-1',
      number_pos: '7',
      number_dec: '1.5',
      number_negdec: '-2.5',
      number_exp: '1e3',
      number_negexp: '-1.5e-2',
      number_plus: '+5',
      number_padded: ' 5 ',
      number_hex: '0x10',
      number_tiny: '0.0',
    },
  },
  headers: null,
  query: {
    integer_zero: 0,
    integer_neg: -1,
    integer_pos: 7,
    integer_dec: '1.5',
    integer_negdec: '-2.5',
    integer_exp: 1000,
    integer_negexp: '-1.5e-2',
    integer_plus: 5,
    integer_padded: 5,
    integer_hex: 16,
    integer_tiny: 0,
    number_zero: 0,
    number_neg: -1,
    number_pos: 7,
    number_dec: 1.5,
    number_negdec: -2.5,
    number_exp: 1000,
    number_negexp: -0.015,
    number_plus: 5,
    number_padded: 5,
    number_hex: 16,
    number_tiny: 0,
  },
};
