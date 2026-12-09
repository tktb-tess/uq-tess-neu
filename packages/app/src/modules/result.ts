interface Success<T> {
  readonly status: 'success';
  value: T;
}

interface Failed<E> {
  readonly status: 'failed';
  error: E;
}

interface Indefinite {
  readonly status: 'indefinite';
}

const Success = <T>(value: T): Success<T> => {
  return { status: 'success', value };
};

const Failed = <E>(error: E): Failed<E> => {
  return { status: 'failed', error };
};

const Indefinite = (): Indefinite => {
  return { status: 'indefinite' };
};

type Result<T, E> = Success<T> | Failed<E> | Indefinite;

export { Success, Failed, Indefinite, type Result };
