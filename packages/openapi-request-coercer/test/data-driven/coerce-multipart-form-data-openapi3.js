module.exports = {
  args: {
    parameters: [],
    requestBody: {
      required: true,
      content: {
        'multipart/form-data': {
          schema: {
            type: 'object',
            properties: {
              intField: {
                type: 'integer',
              },
              boolField: {
                type: 'boolean',
              },
            },
          },
        },
      },
    },
  },

  request: {
    method: 'post',
    path: '/',
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    body: {
      intField: '100',
      boolField: 'false',
    },
  },

  headers: null,

  params: null,

  query: null,

  body: {
    intField: 100,
    boolField: false,
  },
};
