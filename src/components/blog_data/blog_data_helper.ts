export function formatPubDate(pubDate?: string) {
    if (!pubDate) return '';

    const date = new Date(pubDate);

    if (Number.isNaN(date.getTime())) return pubDate;

    return date.toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

