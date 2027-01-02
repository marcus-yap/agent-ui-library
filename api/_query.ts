import type { QueryParam } from './_contract.js';
import { jsonProblemError, shorten } from './_errors.js';

type Parsed<P> = { query: Record<keyof P, string>; error?: undefined } | { query?: undefined; error: Response };

/** The reason a value breaks its parameter's contract, as a problem response, or null when it is valid. */
function checkParam(name: string, param: QueryParam, value: string): Response | null {
  const { enum: allowed, maxLength, minimum, maximum, type } = param.schema;
  const invalid = (detail: string, resolution: string, extra: object, title = 'Invalid Query Parameter') =>
    jsonProblemError({
      status: 400,
      code: 'invalid_parameter',
      title,
      detail,
      resolution,
      extraFields: { parameter: name, ...extra },
    });

  if (allowed && !allowed.includes(value)) {
    return invalid(`Parameter "${name}" value "${shorten(value)}" is not supported.`, `Pass one of: ${allowed.join(', ')}.`, {
      received: shorten(value),
      allowed,
    });
  }
  if (maxLength !== undefined && value.length > maxLength) {
    return invalid(
      `Parameter "${name}" exceeds the ${maxLength}-character limit.`,
      param.tooLong?.resolution ?? `Shorten "${name}" to ${maxLength} characters or fewer.`,
      { max_length: maxLength, received_length: value.length },
      param.tooLong?.title,
    );
  }
  if (type === 'integer' && minimum !== undefined && maximum !== undefined) {
    const range = { resolution: `Pass an integer ${name} between ${minimum} and ${maximum}.`, allowed: `integer ${minimum}..${maximum}` };
    if (!/^\d+$/.test(value)) {
      return invalid(
        `Parameter "${name}" value "${shorten(value)}" must be an integer between ${minimum} and ${maximum}.`,
        range.resolution,
        { received: shorten(value), allowed: range.allowed },
      );
    }
    const number = Number.parseInt(value, 10);
    if (number < minimum || number > maximum) {
      return invalid(
        `Parameter "${name}" value ${number} is out of range (${minimum}..${maximum}).`,
        range.resolution,
        { received: number, allowed: range.allowed },
      );
    }
  }
  return null;
}

/**
 * Read an endpoint's query string against its contract. Missing values come back as ''.
 * Enum values are matched without regard to case.
 */
export function parseQuery<P extends Record<string, QueryParam>>(params: P, request: Request): Parsed<P> {
  const search = new URL(request.url).searchParams;
  const query = {} as Record<keyof P, string>;
  for (const [name, param] of Object.entries(params) as [keyof P & string, QueryParam][]) {
    const raw = (search.get(name) ?? '').trim();
    const value = param.schema.enum ? raw.toLowerCase() : raw;
    const error = value && !param.handlerChecked ? checkParam(name, param, value) : null;
    if (error) return { error };
    query[name] = value;
  }
  return { query };
}
