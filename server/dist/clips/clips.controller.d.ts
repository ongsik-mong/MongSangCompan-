import { ClipsService } from './clips.service';
export declare class ClipsController {
    private readonly clipsService;
    constructor(clipsService: ClipsService);
    getPopular(): Promise<import("./clips.service").CreatorClipsDto[]>;
}
