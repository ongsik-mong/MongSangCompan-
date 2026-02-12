"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClipsService = void 0;
const common_1 = require("@nestjs/common");
const CHZZK_OPEN_API = 'https://openapi.chzzk.naver.com';
const CREATORS = [
    { creatorName: '홍서월', chzzkChannelId: '227b431ef15d1085ba29f54b8a7048fd' },
    { creatorName: '연하온', chzzkChannelId: 'da098b7b6def60b21ba450c110bf5239' },
    { creatorName: '자두뇨끼', chzzkChannelId: '55cad23e436b9b31f5e0fffe3d588194' },
    { creatorName: '하루나엘', chzzkChannelId: '3d11f301d71cce5bcd1e96bbaec314be' },
    { creatorName: '쿠마루 KUMARU', chzzkChannelId: 'e6df84b539791aba763f533f87ce3342' },
];
let ClipsService = class ClipsService {
    constructor() {
        this.cache = null;
        this.cacheMs = 24 * 60 * 60 * 1000;
        this.clientId = process.env.CHZZK_CLIENT_ID ?? '';
        this.clientSecret = process.env.CHZZK_CLIENT_SECRET ?? '';
        if (!this.clientId || !this.clientSecret) {
            console.warn('CHZZK_CLIENT_ID / CHZZK_CLIENT_SECRET not set. /clips/popular will return creators with empty clips.');
        }
    }
    async getPopularClips() {
        if (this.cache && Date.now() < this.cache.until) {
            return this.cache.data;
        }
        const results = CREATORS.map((c) => ({
            creatorName: c.creatorName,
            clips: [],
        }));
        if (this.clientId && this.clientSecret) {
            try {
                const channelIds = CREATORS.map((c) => c.chzzkChannelId).join(',');
                const url = `${CHZZK_OPEN_API}/open/v1/channels?channelIds=${channelIds}`;
                const res = await fetch(url, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Client-Id': this.clientId,
                        'Client-Secret': this.clientSecret,
                    },
                });
                const json = await res.json();
                const channels = json?.content?.data ?? [];
            }
            catch (e) {
                console.error('Chzzk channel fetch failed:', e);
            }
        }
        this.cache = { data: results, until: Date.now() + this.cacheMs };
        return results;
    }
};
exports.ClipsService = ClipsService;
exports.ClipsService = ClipsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], ClipsService);
//# sourceMappingURL=clips.service.js.map