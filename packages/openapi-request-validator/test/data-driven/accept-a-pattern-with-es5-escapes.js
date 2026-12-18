module.exports = {
  validateArgs: {
    parameters: [
      {
        in: 'query',
        name: 'email',
        type: 'string',
        pattern: '^[\\w\\-\\.]+\\@[\\w\\-]+\\.\\w+$',
        required: true,
      },
    ],
    schemas: null,
  },
  request: {
    path: '?email=john.doe@example.com',
    query: {
      email: 'john.doe@example.com',
    },
  },
};
