import { XMLParser } from "fast-xml-parser";

export interface XMLTVItem {
    start: string;
    stop: string;
    channel: string;
    title: string;
    description: string;
    episodeNum?: string;
    isNew: boolean;
}

export default class ScheduleDataRepository
{
    public getXmlText(value: unknown): string {
        if (typeof value === "string") {
            return value;
        }

        if (Array.isArray(value)) {
            return this.getXmlText(value[0]);
        }

        if (value && typeof value === "object") {
            const text = (value as Record<string, unknown>)["#text"];

            return typeof text === "string" ? text : "";
        }

        return "";
    }

    public async getSchedule() {
        const res = await fetch("https://znth.tv/api/xmltv.xml");

        if (!res.ok) {
            throw new Error(`Erreur HTTP : , ${res.status}`);
        } 

        const xml = await res.text();

        const parser = new XMLParser({
            ignoreAttributes: false,
        });

        const data = parser.parse(xml);

        const programmes = Array.isArray(data.tv.programme)
            ? data.tv.programme
            : [data.tv.programme];

        return programmes
            .filter(Boolean)
            .map((program: any): XMLTVItem => ({
                start: program["@_start"] ?? "",
                stop: program["@_stop"] ?? "",
                channel: program["@_channel"] ?? "",
                title: this.getXmlText(program.title),
                description: this.getXmlText(program.desc),
                episodeNum: this.getXmlText(program["episode-num"]),
                isNew: program.new !== undefined,
        }));
    }
}
