module.exports = {
  args: {
    parameters: [
      {
        in: 'query',
        name: 'ints',
        type: 'array',
        items: {
          type: 'integer',
        },
      },
      {
        in: 'query',
        name: 'nums',
        type: 'array',
        items: {
          type: 'number',
        },
      },
      {
        in: 'query',
        name: 'multi',
        type: 'array',
        items: {
          type: 'integer',
        },
        collectionFormat: 'multi',
      },
      {
        in: 'query',
        name: 'pipes',
        type: 'array',
        items: {
          type: 'number',
        },
        collectionFormat: 'pipes',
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
