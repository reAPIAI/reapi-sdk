import OpenAI from "openai"

/** Public base URL of the reAPI gateway. */
export const REAPI_BASE_URL = "https://api.reapi.ai/v1"

type OpenAIOptions = NonNullable<ConstructorParameters<typeof OpenAI>[0]>

export interface ReapiOptions extends Omit<OpenAIOptions, "baseURL"> {
  /**
   * Your reAPI API key. Defaults to `process.env.REAPI_API_KEY`.
   * Get one at https://reapi.ai
   */
  apiKey?: string
}

/**
 * Create an OpenAI-compatible client pointed at the reAPI gateway.
 *
 * reAPI speaks the OpenAI API, so the returned client is a normal
 * `OpenAI` instance — every method, type, and stream works as usual.
 *
 * @example
 * import { createReapi } from "reapi-sdk"
 *
 * const client = createReapi() // reads REAPI_API_KEY from env
 *
 * // Discover available models (no model ids are hard-coded in this SDK):
 * const { data } = await client.models.list()
 *
 * const res = await client.chat.completions.create({
 *   model: data[0].id,
 *   messages: [{ role: "user", content: "Hello from reAPI" }],
 * })
 */
export function createReapi(options: ReapiOptions = {}): OpenAI {
  const { apiKey = process.env.REAPI_API_KEY, ...rest } = options
  if (!apiKey) {
    throw new Error(
      "reapi-sdk: missing API key. Pass { apiKey } or set REAPI_API_KEY. Get one at https://reapi.ai",
    )
  }
  return new OpenAI({ apiKey, baseURL: REAPI_BASE_URL, ...rest })
}

export default createReapi
export { OpenAI }
