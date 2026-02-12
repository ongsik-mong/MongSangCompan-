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
exports.ClipsController = void 0;
const common_1 = require("@nestjs/common");
const clips_service_1 = require("./clips.service");
let ClipsController = class ClipsController {
    constructor(clipsService) {
        this.clipsService = clipsService;
    }
    async getPopular() {
        return this.clipsService.getPopularClips();
    }
};
exports.ClipsController = ClipsController;
__decorate([
    (0, common_1.Get)('popular'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ClipsController.prototype, "getPopular", null);
exports.ClipsController = ClipsController = __decorate([
    (0, common_1.Controller)('clips'),
    __metadata("design:paramtypes", [clips_service_1.ClipsService])
], ClipsController);
//# sourceMappingURL=clips.controller.js.map