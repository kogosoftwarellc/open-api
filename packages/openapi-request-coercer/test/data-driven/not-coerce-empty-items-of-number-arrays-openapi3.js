module.exports = {
  args: {
    parameters: [
      {
        in: 'query',
        name: 'ints',
        schema: {
          type: 'array',
          items: {
            type: 'integer',
          },
        },
      },
      {
        in: 'query',
        name: 'nums',
        schema: {
          type: 'array',
          items: {
            type: 'number',
          },
        },
      },
      {
        in: 'query',
        name: 'multi',
        schema: {
          type: 'array',
          items: {
            type: 'integer',
          },
        },
        style: 'form',
      },
      {
        in: 'query',
        name: 'pipes',
        schema: {
          type: 'array',
          items: {
            type: 'number',
          },
        },
        style: 'pipeDelimited',
      },
    ],
  },
  request: {
    headers: null,
    query: {
      ints: '1,,2, ,3',
      nums: '1.5,,',
      multi: ['4', '', ' ', '5'],
      pipes: '|2.5| |',
    },
  },
  headers: null,
  query: {
    ints: [1, '', 2, ' ', 3],
    nums: [1.5, '', ''],
    multi: [4, '', ' ', 5],
    pipes: ['', 2.5, ' ', ''],
  },
};
