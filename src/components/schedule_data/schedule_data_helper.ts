export function formatProgDate(date: string) {
    const match = date.match(
        /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/
    );

    if (!match) {
        return date;
    }

    const [, year, month, day, hour, minute] = match;

    return `${day}/${month}/${year} - ${hour}:${minute}`;
}

