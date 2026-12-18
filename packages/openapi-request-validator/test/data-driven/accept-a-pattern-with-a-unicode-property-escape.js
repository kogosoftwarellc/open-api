module.exports = {
  validateArgs: {
    parameters: [
      {
        in: 'query',
        name: 'name',
        type: 'string',
        pattern: '^\\p{Lu}+$',
        required: true,
      },
    ],
    schemas: null,
  },
  request: {
    path: '?name=%C3%89COLE',
    query: {
      name: 'ÉCOLE',
    },
  },
};
