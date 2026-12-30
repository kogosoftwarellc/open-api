module.exports = {
  args: {
    parameters: [
      {
        in: 'query',
        name: 'fraction',
        schema: { type: 'integer' },
      },
      {
        in: 'query',
        name: 'negativeFraction',
        schema: { type: 'integer' },
      },
      {
        in: 'query',
        name: 'whole',
        schema: { type: 'integer' },
      },
      {
        in: 'query',
        name: 'wholeWithZeroFraction',
        schema: { type: 'integer' },
      },
      {
        in: 'query',
        name: 'decimal',
        schema: { type: 'number' },
      },
      {
        in: 'query',
        name: 'items',
        schema: { type: 'array', items: { type: 'integer' } },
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
