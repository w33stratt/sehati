import { HttpHeaders, HttpParams } from '@angular/common/http';
import { Query } from '../models/query';

export class HttpClientRequestHelper {
  static getRequest(
    body?: any,
    query?: Query,
    reportProgress?: boolean): {
      body?: any;
      headers?: HttpHeaders;
      observe?: any;
      params?: HttpParams | {
        [param: string]: string | string[];
      };
      responseType?: any;
      reportProgress?: boolean;
      withCredentials?: boolean;
    } {

    let headers = new HttpHeaders();
    headers = headers.append('Content-Type', 'application/json; charset=utf-8');

    let params = new HttpParams();

    if (query) {
      let { page, perPage, sort, keywords, ...rest } = query;
      if (page && perPage) {
        params = params.append('page', page.toString());
        params = params.append('perPage', perPage.toString());
      }
      if (sort)
        params = params.append('sort', sort);
      if (keywords)
        params = params.append('keywords', keywords);

      Object.keys(rest).forEach(key => {
        if (Array.isArray(rest[key]))
          rest[key].forEach(data => {
            params = params.append(key, data);
          })
        else
          params = params.append(key, rest[key]);
      });
    }

    let res = {
      body: body,
      headers: headers,
      params: params,
      reportProgress: reportProgress || false,
      withCredentials: true,
      observe: 'body',
      responseType: 'json'
    }

    return res;
  }
}
