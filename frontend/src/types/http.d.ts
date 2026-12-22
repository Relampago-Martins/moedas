export type CustomFetchProps = Omit<RequestInit, 'method' | 'headers'>;

export type BadRequest = { code: 'bad_request'; message: string };

export type CustomResponse<T> =
    | (Omit<Response, 'json'> & {
          status: 201 | 200 | 204;
          json: () => T | PromiseLike<T>;
      })
    | (Omit<Response, 'json'> & {
          status: 400 | 401 | 403 | 404 | 500;
          json: () => BadRequest | PromiseLike<BadRequest>;
      });

/** Resposta paginada do DRF. */
export type Paginated<T> = {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
};
