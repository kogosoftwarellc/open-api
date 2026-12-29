import fsRoutes from '../';
const assert = require('assert');
const path = require('path');
const testDir = path.resolve(__dirname, '..', 'test-dir');

function assertRoutes(routes) {
  const output = [
    {
      path: testDir + '/home.js',
      route: '/home',
    },
    {
      path: testDir + '/myindex.js',
      route: '/myindex',
    },
    {
      path: testDir + '/users/index.js',
      route: '/users/',
    },
    {
      path: testDir + '/users/query.js',
      route: '/users/query',
    },
    {
      path: testDir + '/users/{id}.js',
      route: '/users/{id}',
    },
    {
      path: testDir + '/users/:id.js',
      route: '/users/:id',
    },
  ];

  assert.deepEqual(routes, output);
}

describe('fs-routes', () => {
  describe('when run against a directory for the first time', () => {
    it('should work', () => {
      assertRoutes(fsRoutes('test-dir'));
    });
  });

  describe('when run against a directory twice', () => {
    it('should workd', () => {
      assertRoutes(fsRoutes('test-dir')); // caching
      assertRoutes(fsRoutes('test-dir')); // caching
    });
  });

  describe('when run again with a different indexFileRegExp', () => {
    it('should not return the routes cached for the default pattern', () => {
      const routes = fsRoutes('test-dir', {
        indexFileRegExp: /(?:query)?\.js$/,
      });
      assert.deepEqual(
        routes.map((route) => route.route),
        [
          '/home',
          '/myindex',
          '/users/index',
          '/users/',
          '/users/{id}',
          '/users/:id',
        ]
      );
    });
  });

  describe('when run with a file match pattern', () => {
    it('should work', () => {
      assert.deepEqual(
        fsRoutes('test-dir', {
          glob: '**/*.ts',
          indexFileRegExp: /(?:query)?\.ts$/,
        }),
        [
          {
            path: testDir + '/hom.a.ts',
            route: '/hom.a',
          },
          {
            path: testDir + '/home.ts',
            route: '/home',
          },
          {
            path: testDir + '/users/query.ts',
            route: '/users/',
          },
        ]
      );
    });
  });
});
