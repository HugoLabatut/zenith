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
    };
    playing_next: {
        song: {
            id: number;
            artist: string;
            title: string;
        };
    };
    song_history: PreviousTitleResponse[];
    is_online: boolean;
}

type PreviousTitleResponse = {
    played_at: number;
    song: {
        id: number;
        artist: string;
        title: string;
    };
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

    public async getPreviousTitle(): Promise<PreviousTitleResponse[]>{
        try {
            const response = await fetch(
                'https://radio.azenagroup.com/api/nowplaying'
            );
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const json = (await response.json()) as NowPlayingResponse[];
            return json[0]?.song_history ?? [];
        } catch (err) {
            console.error(err);
            return [];
        }
    }
}