
export type SpQueryResult<T> = {d: T};

export type SpQueryResultArray<T> = { d: { result: T[]; __next?: string}};