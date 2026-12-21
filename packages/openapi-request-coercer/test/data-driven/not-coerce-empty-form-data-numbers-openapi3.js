module.exports = {
  args: {
    parameters: [],
    requestBody: {
      required: true,
      content: {
        'application/x-www-form-urlencoded': {
          schema: {
            type: 'object',
            properties: {
              i: {
                type: 'integer',
              },
              n: {
                type: 'number',
              },
              ok: {
                type: 'integer',
              },
            },
          },
        },
        'multipart/form-data': {
          schema: {
            type: 'object',
            properties: {
              m: {
                type: 'number',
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
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: {
      i: '',
      n: ' ',
      ok: '3',
      m: '',
    },
  },
  headers: null,
  params: null,
  query: null,
  body: {
    i: '',
    n: ' ',
    ok: 3,
    m: '',
  },
};
