import { SvelteMap, SvelteSet } from 'svelte/reactivity';

type CSSGroup = 'position' | 'dimension' | 'spacing';
const PATTERNS: Record<CSSGroup, RegExp> = {
	position:
		/^(?:\w+:)?-?(?:static|relative|sticky|fixed|absolute|top(?:-\S+)?|right(?:-\S+)?|bottom(?:-\S+)?|left(?:-\S+)?|inset(?:-\S+)?|inset-x(?:-\S+)?|inset-y(?:-\S+)?|translate-x(?:-\S+)?|translate-y(?:-\S+)?)\b/,
	dimension:
		/^(?:\w+:)?(?:(min|max)-)?(h|w)-(?:([0-9]+)|([0-9]+\.[0-9]+)|([0-9]+\/[0-9]+)|([a-z]+)|\[(.+?)\])$/,
	spacing:
		/^(?:\w+:)?(?:((p|m)(t|r|b|l|x|y|)?)|gap)-(?:([0-9]+)|([0-9]+\.[0-9]+)|([0-9]+\/[0-9]+)|([a-z]+)|\[(.+?)\])$/
} as const;

export class ClassName {
	private readonly raw: string;
	private classname = $state<string>('');
	private readonly extract = new SvelteSet<CSSGroup>();
	private readonly groups = new SvelteMap<CSSGroup, string>();

	get value(): string {
		return this.classname;
	}

	get(...group: Array<CSSGroup>): string {
		return group
			.map((name) => this.groups.get(name))
			.filter((value) => !!value)
			.join(' ');
	}

	constructor(raw: string, extract: Array<CSSGroup> = []) {
		this.raw = raw;
		this.classname = raw;
		extract.forEach((group) => this.extract.add(group));

		Object.keys(PATTERNS).forEach((group) => this.parse(group as CSSGroup));
	}

	private parse(group: CSSGroup) {
		const matches = this.raw.split(' ').filter((param) => PATTERNS[group].test(param));
		if (this.extract.has(group)) {
			this.classname = this.classname
				.split(' ')
				.filter((param) => !matches.includes(param))
				.join(' ');
		}
		this.groups.set(group, matches.join(' '));
	}
}
