export interface ClipItem {
    title?: string;
    videoId?: string;
    url: string;
}
export interface CreatorClipsDto {
    creatorName: string;
    clips: ClipItem[];
}
export declare class ClipsService {
    private readonly clientId;
    private readonly clientSecret;
    private cache;
    private readonly cacheMs;
    constructor();
    getPopularClips(): Promise<CreatorClipsDto[]>;
}
