// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
export function isAsync(fn: Function): boolean {
	return fn.constructor.name === 'AsyncFunction';
}
