# @open-api [![Coveralls Status][coveralls-image]][coveralls-url] [![Sponsor](https://img.shields.io/badge/Sponsor-EA4AAA?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/kogosoftwarellc)
> A Monorepo of various packages to power OpenAPI in node.

## Sponsorship

If you use these OpenAPI tools, help fund bug fixes, documentation, and ongoing maintenance.

<!-- sponsors -->
[Become our first sponsor](https://github.com/sponsors/kogosoftwarellc)
<!-- /sponsors -->

## Quick Start Express

* See [express-openapi](./packages/express-openapi)&nbsp;&nbsp;&nbsp;[![express-openapi Downloads][express-openapi-downloads-image]][express-openapi-npm-url]

## Quick Start Koa
* See [koa-openapi](./packages/koa-openapi)&nbsp;&nbsp;&nbsp;[![koa-openapi Downloads][koa-openapi-downloads-image]][koa-openapi-npm-url]

## Packages

Repository-wide test coverage [![Coveralls Status][coveralls-image]][coveralls-url]

| Package | Monthly npm downloads |
| --- | --- |
| [openapi-types](./packages/openapi-types) | [![openapi-types Downloads][openapi-types-downloads-image]][openapi-types-npm-url] |
| [openapi-schema-validator](./packages/openapi-schema-validator) | [![openapi-schema-validator Downloads][openapi-schema-validator-downloads-image]][openapi-schema-validator-npm-url] |
| [openapi-response-validator](./packages/openapi-response-validator) | [![openapi-response-validator Downloads][openapi-response-validator-downloads-image]][openapi-response-validator-npm-url] |
| [openapi-jsonschema-parameters](./packages/openapi-jsonschema-parameters) | [![openapi-jsonschema-parameters Downloads][openapi-jsonschema-parameters-downloads-image]][openapi-jsonschema-parameters-npm-url] |
| [openapi-request-validator](./packages/openapi-request-validator) | [![openapi-request-validator Downloads][openapi-request-validator-downloads-image]][openapi-request-validator-npm-url] |
| [openapi-request-coercer](./packages/openapi-request-coercer) | [![openapi-request-coercer Downloads][openapi-request-coercer-downloads-image]][openapi-request-coercer-npm-url] |
| [openapi-default-setter](./packages/openapi-default-setter) | [![openapi-default-setter Downloads][openapi-default-setter-downloads-image]][openapi-default-setter-npm-url] |
| [openapi-security-handler](./packages/openapi-security-handler) | [![openapi-security-handler Downloads][openapi-security-handler-downloads-image]][openapi-security-handler-npm-url] |
| [fs-routes](./packages/fs-routes) | [![fs-routes Downloads][fs-routes-downloads-image]][fs-routes-npm-url] |
| [openapi-framework](./packages/openapi-framework) | [![openapi-framework Downloads][openapi-framework-downloads-image]][openapi-framework-npm-url] |
| [express-openapi](./packages/express-openapi) | [![express-openapi Downloads][express-openapi-downloads-image]][express-openapi-npm-url] |
| [koa-openapi](./packages/koa-openapi) | [![koa-openapi Downloads][koa-openapi-downloads-image]][koa-openapi-npm-url] |
| [fetch-openapi](./packages/fetch-openapi) | [![fetch-openapi Downloads][fetch-openapi-downloads-image]][fetch-openapi-npm-url] |
| [restify-openapi](./packages/restify-openapi) | [![restify-openapi Downloads][restify-openapi-downloads-image]][restify-openapi-npm-url] |

## Development

Use Node.js 24.15 or later in the 24.x line and npm 11 for development. npm links the workspaces and uses one root lockfile. Run `npm audit` from the root to check all workspaces. Lerna handles releases.

### Typical Workflow for Contributors

Let's say you're working on a package under [./packages](https://github.com/kogosoftwarellc/open-api/tree/master/packages).  Here's what you do:

1. `cd open-api`
1. `nvm install` (if using nvm)
1. `npm ci`
1. `npm t`
1. Make your changes.
  1. _Do not bump the version in package.json._  A maintainer will handle that once your PR is merged.
1. Once you're satisfied with your changes:
  1. Create a new branch `git checkout -b my-branch` (in case you haven't done so already).
  1. `./bin/commit packages/<package_you're_working_on> 'commit message describing your change.  can be multi line here.  just close with a single quote like so:'`
  1. Push your change to your fork
  1. Open a PR.

### bin

Several scripts have been created to aid in the development of this monorepo (see [./bin](./bin)).  They assume that your `$PWD` is the root of the repository.  Here is a brief summary of common actions:

* Commit changes to a package - `./bin/commit packages/<package_to_commit> 'Commit message'` (the commit message will be prepended with the package name e.g. `<package_to_commit>: Commit message`
* These reduce boilerplate and are called from npm scripts in leaf repos.
  * nyc
  * tsc
  * mocha

## LICENSE

```
The MIT License (MIT)

Copyright (c) 2018 Kogo Software LLC

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

[express-openapi-downloads-image]: https://img.shields.io/npm/dm/express-openapi.svg
[express-openapi-npm-url]: https://www.npmjs.com/package/express-openapi
[fetch-openapi-downloads-image]: https://img.shields.io/npm/dm/fetch-openapi.svg
[fetch-openapi-npm-url]: https://www.npmjs.com/package/fetch-openapi
[fs-routes-downloads-image]: https://img.shields.io/npm/dm/fs-routes.svg
[fs-routes-npm-url]: https://www.npmjs.com/package/fs-routes
[koa-openapi-downloads-image]: https://img.shields.io/npm/dm/koa-openapi.svg
[koa-openapi-npm-url]: https://www.npmjs.com/package/koa-openapi
[openapi-default-setter-downloads-image]: https://img.shields.io/npm/dm/openapi-default-setter.svg
[openapi-default-setter-npm-url]: https://www.npmjs.com/package/openapi-default-setter
[openapi-framework-downloads-image]: https://img.shields.io/npm/dm/openapi-framework.svg
[openapi-framework-npm-url]: https://www.npmjs.com/package/openapi-framework
[openapi-jsonschema-parameters-downloads-image]: https://img.shields.io/npm/dm/openapi-jsonschema-parameters.svg
[openapi-jsonschema-parameters-npm-url]: https://www.npmjs.com/package/openapi-jsonschema-parameters
[openapi-request-coercer-downloads-image]: https://img.shields.io/npm/dm/openapi-request-coercer.svg
[openapi-request-coercer-npm-url]: https://www.npmjs.com/package/openapi-request-coercer
[openapi-request-validator-downloads-image]: https://img.shields.io/npm/dm/openapi-request-validator.svg
[openapi-request-validator-npm-url]: https://www.npmjs.com/package/openapi-request-validator
[openapi-response-validator-downloads-image]: https://img.shields.io/npm/dm/openapi-response-validator.svg
[openapi-response-validator-npm-url]: https://www.npmjs.com/package/openapi-response-validator
[openapi-schema-validator-downloads-image]: https://img.shields.io/npm/dm/openapi-schema-validator.svg
[openapi-schema-validator-npm-url]: https://www.npmjs.com/package/openapi-schema-validator
[openapi-security-handler-downloads-image]: https://img.shields.io/npm/dm/openapi-security-handler.svg
[openapi-security-handler-npm-url]: https://www.npmjs.com/package/openapi-security-handler
[openapi-types-downloads-image]: https://img.shields.io/npm/dm/openapi-types.svg
[openapi-types-npm-url]: https://www.npmjs.com/package/openapi-types
[restify-openapi-downloads-image]: https://img.shields.io/npm/dm/restify-openapi.svg
[restify-openapi-npm-url]: https://www.npmjs.com/package/restify-openapi

[coveralls-url]: https://coveralls.io/github/kogosoftwarellc/open-api?branch=main
[coveralls-image]: https://coveralls.io/repos/github/kogosoftwarellc/open-api/badge.svg?branch=main
