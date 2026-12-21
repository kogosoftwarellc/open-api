module.exports = {
  args: {
    parameters: [
      {
        in: 'formData',
        name: 'i',
        type: 'integer',
      },
      {
        in: 'formData',
        name: 'n',
        type: 'number',
      },
      {
        in: 'formData',
        name: 'ok',
        type: 'integer',
      },
    ],
  },
  request: {
    headers: null,
    body: {
      i: '',
      n: ' ',
      ok: '3',
    },
  },
  headers: null,
  body: {
    i: '',
    n: ' ',
    ok: 3,
  },
};
