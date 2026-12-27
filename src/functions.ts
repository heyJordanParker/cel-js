import { Parser } from './Parser/Parser.js'
import { Configuration } from './Runtime/Configuration.js'
import { Environment } from './Environment/Environment.js'
import { Interpreter } from './Interpreter/Interpreter.js'
import type { Value } from './Value/Value.js'

export function evaluate(
  expression: string,
  variables: Record<string, unknown> = {},
  configuration: Configuration = new Configuration(),
): Value {
  return new Interpreter(
    configuration,
    configuration.getOperationRegistry(),
    Environment.fromObject(variables),
  ).run(new Parser().parse(expression))
}
