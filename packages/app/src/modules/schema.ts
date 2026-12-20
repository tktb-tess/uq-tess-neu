import type { ReadonlyDeep } from 'type-fest';
import * as v from 'valibot';
import { Success, Failed, type Result } from './result';

const TodayWord = v.object({
  name: v.string(),
  translations: v.array(v.tuple([v.string(), v.string()])),
  pronunciation: v.string(),
  dictUrl: v.string(),
});

type TodayWord = ReadonlyDeep<v.InferOutput<typeof TodayWord>>;

export { TodayWord };

export function parseTodayWord(
  o: unknown,
): Result<TodayWord, v.ValiError<v.BaseSchema<unknown, unknown, v.BaseIssue<unknown>>>> {
  const r = v.safeParse(TodayWord, o);
  if (r.success) {
    return Success(r.output);
  } else {
    return Failed(new v.ValiError(r.issues));
  }
}
