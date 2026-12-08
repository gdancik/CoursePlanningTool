import {CardData} from "../../components/SyllabusComponents/ContentCardSet";


/*
@params
 */
function isCardDataArray(value: unknown): value is CardData[] {
    return (
        Array.isArray(value) &&
        value.every(item =>
            typeof item === "object" &&
            item !== null &&
            typeof (item as CardData).title === "string"
        )
    );
}

function isStringPairArray(value: unknown): value is [string, string][] {
    return (
        Array.isArray(value) &&
        value.every(
            item =>
                Array.isArray(item) &&
                item.length === 2 &&
                typeof item[0] === "string" &&
                typeof item[1] === "string"
        )
    );
}

export function parseCardDataArray(value: unknown): CardData[] | undefined {
    if (isCardDataArray(value)) {
        return value;
    }

    if (typeof value === "string") {
        try {
            const parsed: unknown = JSON.parse(value);

            if (isCardDataArray(parsed)) {
                return parsed;
            }
        } catch {
            return undefined;
        }
    }

    return undefined;
}

export function parseStringPairArray(value: unknown): [string, string][] | undefined {
    if (isStringPairArray(value)) {
        return value;
    }

    if (typeof value === "string") {
        try {
            const parsed: unknown = JSON.parse(value);

            if (isStringPairArray(parsed)) {
                return parsed;
            }
        } catch {
            return undefined;
        }
    }

    return undefined;
}

export function isStringMatrix(value: unknown): value is string[][] {
    return (
        Array.isArray(value) &&
        value.every(
            (row) =>
                Array.isArray(row) &&
                row.every((cell) => typeof cell === "string")
        )
    );
}

export function parseStringMatrix(value: unknown): string[][] | undefined {
    if (isStringMatrix(value)) {
        return value;
    }

    if (typeof value === "string") {
        try {
            const parsed: unknown = JSON.parse(value.trim());

            if (isStringMatrix(parsed)) {
                return parsed;
            }
        } catch {
            return undefined;
        }
    }

    return undefined;
}

export function isStringArray(value: unknown): value is string[] {
    return (
        Array.isArray(value) &&
        value.every((item: unknown) => typeof item === "string")
    );
}

export function parseStringArray(value: unknown): string[] | undefined {
    if (isStringArray(value)) {
        return value;
    }

    if (typeof value === "string") {
        try {
            const parsed: unknown = JSON.parse(value);

            if (isStringArray(parsed)) {
                return parsed;
            }
        } catch {
            return undefined;
        }
    }

    return undefined;
}