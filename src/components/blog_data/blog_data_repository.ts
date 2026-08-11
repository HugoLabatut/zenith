import { XMLParser } from "fast-xml-parser";

export interface RssItem {
    title: string;
    link: string;
    description: string;
    pubDate: string;
    guid?: number;
}

export default class BlogDataRepository
{
    public async getRssFeed() {
        const res = await fetch("https://znth.tv/blog/rss.xml");

        if (!res.ok) {
            throw new Error(`Erreur HTTP : , ${res.status}`);
        } 

        const xml = await res.text();

        const parser = new XMLParser({
            ignoreAttributes: false,
        });

        const data = parser.parse(xml);

        const items = data.rss.channel.item;

        return items.map((item: any): RssItem => ({
            title: item.title,
            link: item.link,
            description: item.description,
            pubDate: item.pubDate,
            guid: item.guid,
        }));
    }
}
