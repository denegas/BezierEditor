export const SIGNUP_REQUIREMENTS = {
    USERNAME_REQUIREMENTS: 'Must contain 3-18 characters. Can contain numbers, "_" and "-". Capitalization does not matter.',
    PASSWORD_REQUIREMENTS: 'Must contain: 8-64 characters, capital letters, numbers and special characters (!?@#$%&*-_.).',
}
export const SIGNUP_VALIDATION = {
    USERNAME_TOO_SHORT: 'Too short, min. 3 characters',
    USERNAME_TOO_LONG: 'Too long, max. 18 characters',

    USERNAME_SPECIAL_CHARACTERS: 'Cannot contain special characters besides "-" and "_".',

    PASSWORD_TOO_SHORT: 'Too short, min. 8 characters',
    PASSWORD_TOO_LONG: 'Too short, min. 8 characters',

    PASSWORD_SPECIAL_CHARACTERS: 'Invalid special characters, only "!?@#$%&*-_." are allowed',
    PASSWORD_SPECIAL_CHARACTER_MUST: 'Must have at least one special character (!?@#$%&*-_.)',
    PASSWORD_NUMBER_MUST: 'Must have at least one number',
    PASSWORD_CAPITAL_MUST: 'Must have at least one capital letter',

    EMAIL_INVALID: 'Invalid email format',
}