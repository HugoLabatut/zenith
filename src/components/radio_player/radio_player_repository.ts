type NowPlayingResponse = {
    station: {
        id: number;
        name: string;
        listen_url: string;
    };
    now_playing: {
        duration: number;
        elapsed: number;
        remaining: number;
        song: {
            artist: string;
            title: string;
            album: string;
            art: string | null;
        };
    }
    is_online: boolean;
}

export default class RadioPlayerRepository
{
    public async getStation(): Promise<NowPlayingResponse | null>{
        try {
            const response = await fetch(
                'https://radio.azenagroup.com/api/nowplaying'
            );
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const json = (await response.json()) as NowPlayingResponse[];
            return json[0] ?? null;
        } catch (err) {
            console.error(err);
            return null;
        }
    }
}