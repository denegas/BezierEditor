export const USERNAME = {
    REQUIREMENTS: 'Must contain 3-20 characters and start with a letter. Can contain numbers, "_" and "-". Capitalization does not matter.',
    
    LENGTH_MINMAX: 'Must contain 3-20 characters.',
    START_WITH_LETTER: 'Must start with a letter.',
    CHARS_ALLOWED: 'Invalid characters, only A-Z, 0-9 and "- _" are allowed.',
}

export const PASSWORD = {
    REQUIREMENTS: 'Must contain: 8-64 characters, capital letters, numbers and special characters (! ? @ # $ % & * . - _).',
    
    LENGTH_MINMAX: 'Must contain 8-64 characters',
    CHARS_ALLOWED: 'Invalid characters, only A-Z, 0-9 and "! ? @ # $ % & * . - _" are allowed.',
    NUMBER_MUST: 'Must have at least one number',
    CAPITAL_MUST: 'Must have at least one capital character',
    SPECIAL_CHAR_MUST: 'Must have at least one special character (! ? @ # $ % & * . - _).',
}

export const EMAIL = {
    FORMAT: 'Invalid email format.'
}