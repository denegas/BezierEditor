export const USERNAME = {
    LENGTH_MINMAX: /^.{3,20}$/,
    CHARS_ALLOWED: /^[a-zA-Z0-9_-]+$/,
    START_WITH_LETTER: /^[a-zA-Z]/,
}

export const PASSWORD = {
    LENGTH_MINMAX: /^.{8,64}$/,
    CHARS_ALLOWED: /^[a-zA-Z0-9!?@#$%&*\-_.]+$/,
    NUMBER_MUST: /^(?=.*[0-9]).+$/,
    CAPITAL_MUST: /^(?=.*[A-Z]).+$/,
    SPECIAL_CHAR_MUST: /^(?=.*[!?@#$%&*\-_.]).+$/,
}

export const EMAIL = {
    FORMAT: /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/,
}