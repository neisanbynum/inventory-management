import z from "zod/v4";

export const IDSchema = z.coerce
	.number("Invalid ID Value Type")
	.min(0, "ID Must Be Greater Than or Equal to 0");
export type IDSchema = typeof IDSchema;

export const IDArraySchema = z.array(IDSchema).default([]);
export type IDArraySchema = typeof IDArraySchema;

export const EmployeeIDSchema = z.coerce
	.string("Invalid Employee ID Value Type")
	.optional();
export type EmployeeIDSchema = typeof EmployeeIDSchema;

const PARTICLES =
	"(?:a|da|das|dos|de|del|della|di|du|la|le|lo|las|los|van|von|der|den|ter|ten|al|bin|bint|ibn|mac|mc|st\\.)";
const CAP_WORD = "(?:\\p{Lu}[\\p{L}'’.\\-]*)";
const NAME_REGEX = new RegExp(
	`^(?:${PARTICLES}|${CAP_WORD})(?:\\s+(?:${PARTICLES}|${CAP_WORD}))*$`,
	"u",
);
export const NameSchema = (message?: string) => {
	return z.string().regex(NAME_REGEX, message ?? "Invalid Name");
};
export type NameSchema = typeof NameSchema;

export const EmailSchema = z
	.email("Invalid Email Address")
	.transform((email) => email.toLowerCase());
export type EmailSchema = typeof EmailSchema;

export const PhoneNumberSchema = z.coerce
	.string()
	.regex(/^[0-9]{10}$/, "Invalid Phone Number")
	.transform(
		(num) => `+1 (${num.slice(0, 3)}) ${num.slice(3, 6)}-${num.slice(6)}`,
	)
	.or(
		z
			.string()
			.regex(/^\+1 \([0-9]{3}\) [0-9]{3}-[0-9]{4}$/, "Invalid Phone Number"),
	);
export type PhoneNumberSchema = typeof PhoneNumberSchema;
