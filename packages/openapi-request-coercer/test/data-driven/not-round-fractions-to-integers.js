module.exports = {
  args: {
    parameters: [
      {
        in: 'query',
        name: 'fraction',
        type: 'integer',
      },
      {
        in: 'query',
        name: 'negativeFraction',
        type: 'integer',
      },
      {
        in: 'query',
        name: 'whole',
        type: 'integer',
      },
      {
        in: 'query',
        name: 'wholeWithZeroFraction',
        type: 'integer',
      },
      {
        in: 'query',
        name: 'decimal',
        type: 'number',
      },
      {
        in: 'query',
        name: 'items',
        type: 'array',
        items: {
          type: 'integer',
        },
      },
    ],
  },
  request: {
    headers: null,
    query: {
      fraction: '1.5',
      negativeFraction: '-1.5',
      whole: '2',
      wholeWithZeroFraction: '3.0',
      decimal: '1.5',
      items: '1,2.5,3',
    },
  },
  headers: null,
  query: {
    fraction: '1.5',
    negativeFraction: '-1.5',
    whole: 2,
    wholeWithZeroFraction: 3,
    decimal: 1.5,
    items: [1, '2.5', 3],
  },
};
