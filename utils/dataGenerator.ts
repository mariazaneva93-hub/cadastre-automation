const CADASTRAL_PREFIX = "68134.512.";

export function generateIdentifier(): string {
    const identifier = Math.floor(Math.random() * 900000) + 100000;

    return `${CADASTRAL_PREFIX}${identifier}`;
}