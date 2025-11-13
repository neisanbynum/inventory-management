import { isHttpError, type RemoteCommand } from '@sveltejs/kit';
import { getContext, setContext } from 'svelte';
import { toast } from 'svelte-sonner';
import { SvelteMap } from 'svelte/reactivity';
import z from 'zod/v4';

export type FormValidation = 'onblur' | 'oninput' | 'onsubmit' | 'none';
export type FormKeys<Schema extends z.ZodObject> = keyof z.core.output<Schema>;
export type FormErrorRecord<Schema extends z.ZodObject> = Partial<Record<FormKeys<Schema>, string>>;
export type FormSubmitHandler = (
	e: SubmitEvent & {
		currentTarget: EventTarget & HTMLFormElement;
	}
) => void | Promise<void>;
export type UseFormParameters<Schema extends z.ZodObject, Response> = {
	name?: string;
	schema: Schema;
	initial: z.core.input<Schema>;
	validation?: FormValidation;
	remotefunction: RemoteCommand<z.core.output<Schema>, Response>;
	onsuccess?: (response: Awaited<Response>) => void | Promise<void>;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	onerror?: (errors: any) => void | Promise<void>;
	debug?: boolean;
};

export class FormManager<Schema extends z.ZodObject, Response> {
	readonly schema: Schema;
	readonly validation: FormValidation;
	private readonly initial: z.core.input<Schema>;
	private readonly remotefunction: RemoteCommand<z.core.output<Schema>, Response>;
	private readonly onsuccess?: (response: Awaited<Response>) => void | Promise<void>;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	private readonly onerror?: (errors: any) => void | Promise<void>;
	private readonly debug: boolean;

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	readonly values = new SvelteMap<FormKeys<Schema>, any>();
	readonly errors = new SvelteMap<FormKeys<Schema>, string>();

	constructor(params: UseFormParameters<Schema, Response>) {
		this.schema = params.schema;
		this.validation = params.validation ?? 'onblur';
		this.initial = params.initial;
		this.remotefunction = params.remotefunction;
		this.onsuccess = params.onsuccess;
		this.onerror = params.onerror;
		this.debug = params.debug ?? false;

		this.reset();
	}

	private isKey(name: string): boolean {
		return this.schema.keyof().safeParse(name).success;
	}

	reset() {
		this.values.clear();
		this.errors.clear();
		Object.entries(this.initial).forEach(([field, value]) => this.values.set(field, value));
	}

	get(name: string) {
		return this.values.get(name);
	}

	validate(): z.core.output<Schema> | void;
	validate(name: string): void;
	validate(name?: string): z.core.output<Schema> | void {
		if (name && !this.isKey(name)) return;

		const data = Object.fromEntries(this.values);
		if (this.debug) console.log(data);

		if (name) {
			const parsed = this.schema.partial().safeParse(data);
			if (!parsed.success) {
				z.treeifyError(parsed.error, (issue) => {
					const path = issue.path.at(0);
					if (!path || path !== name || !this.get(name)) return;

					this.errors.set(path, issue.message);
				});
			}
			return;
		}

		const parsed = this.schema.safeParse(data);
		if (!parsed.success) {
			z.treeifyError(parsed.error, (issue) => {
				const path = issue.path.at(0);
				if (!path || !this.isKey(String(path))) return;

				this.errors.set(String(path), issue.message);
			});
			return;
		}

		return parsed.data;
	}

	onfocus(name: string): void {
		if (!this.isKey(name)) return;

		this.errors.delete(name);
	}

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	oninput(name: string, value: any): void {
		if (!this.isKey(name)) return;

		this.values.set(name, value);
		if (this.validation === 'oninput') this.validate(name);
	}

	onblur(name: string): void {
		if (!this.isKey(name)) return;

		if (['onblur', 'oninput'].includes(this.validation)) {
			this.validate(name);
		}
	}

	onsubmit: FormSubmitHandler = async (e) => {
		e.preventDefault();
		if (!import.meta.env.PROD) console.log(Object.fromEntries(this.values));

		const data = this.validate();
		if (!data) return;

		try {
			const response = await this.remotefunction(data);
			if (this.onsuccess) this.onsuccess(response);
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
		} catch (error: any) {
			if (this.onerror) {
				this.onerror(error);
			} else {
				const message = isHttpError(error) ? error.body.message : error.message;
				toast.error(message);
			}
		}
	};
}

const UseFormContextKey = Symbol('useFormContext');

export function useForm<Schema extends z.ZodObject, Response>(
	params: UseFormParameters<Schema, Response>
): FormManager<Schema, Response> {
	return setContext(params.name ?? UseFormContextKey, new FormManager(params));
}

export function useFormContext<Schema extends z.ZodObject, Response>(
	name?: string
): FormManager<Schema, Response> {
	return getContext<FormManager<Schema, Response>>(name ?? UseFormContextKey);
}
