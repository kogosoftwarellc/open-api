import { OpenAPIV3 } from 'openapi-types';
import { URL } from 'url';
export default class BasePath {
  public readonly variables: { [key: string]: { enum: string[] } } = {};
  public readonly path: string = '';

  constructor(server: OpenAPIV3.ServerObject) {
    // Only the path is used. The scheme and the host can hold variables that
    // URL can't parse (e.g. `{protocol}://{host}:{port}/v1`), so replace them
    // before parsing.
    const url = server.url.replace(/^[^:/?#]*:\/\/[^/?#]*/, 'http://localhost');
    // break the url into parts
    // baseUrl param added to make the parsing of relative paths go well
    const serverUrl = new URL(url, 'http://localhost');
    let urlPath = decodeURI(serverUrl.pathname).replace(/\/$/, '');
    if (/{\w+}/.test(urlPath)) {
      // has variable that we need to check out
      urlPath = urlPath.replace(/{(\w+)}/g, (substring, p1) => `:${p1}`);
    }
    this.path = urlPath;
    for (const variable in server.variables) {
      if (server.variables.hasOwnProperty(variable)) {
        const values: (string | number)[] | undefined =
          server.variables[variable].enum;
        // The values are matched against the URL path, so keep them as strings.
        this.variables[variable] = { enum: values && values.map(String) };
      }
    }
  }

  public hasVariables() {
    return Object.keys(this.variables).length > 0;
  }
}
