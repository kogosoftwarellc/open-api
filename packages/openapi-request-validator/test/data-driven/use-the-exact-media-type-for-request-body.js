module.exports = {
  validateArgs: {
    parameters: [],
    requestBody: {
      content: {
        'application/json-patch+json': {
          schema: {
            type: 'array',
          },
        },
        'application/json': {
          schema: {
            type: 'object',
            properties: {
              name: {
                type: 'string',
              },
            },
            required: ['name'],
          },
        },
      },
    },
  },
  request: {
    headers: {
      'content-type': 'application/json',
    },
    body: {
      name: 'pluto',
    },
  },
};
