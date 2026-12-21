module.exports = {
  path: '/',
  headers: null,

  constructorArgs: {
    securityDefinitions: {
      keyScheme: {
        type: 'apiKey',
        name: 'api_key',
        in: 'header',
      },
      keyScheme1: {
        type: 'apiKey',
        name: 'api_key1',
        in: 'header',
      },
    },

    securityHandlers: {
      keyScheme: function (req, scopes, securityDefinition) {
        req.user = { name: 'fred' };
        return Promise.resolve(false);
      },
      keyScheme1: function (req, scopes, securityDefinition) {
        req.user = { name: 'fred' };
        return Promise.resolve(false);
      },
    },

    operationSecurity: [{ keyScheme: ['write'], keyScheme1: ['write'] }, {}],
  },

  expectedError: void 0,
  expectedUser: { name: 'fred' },
};
