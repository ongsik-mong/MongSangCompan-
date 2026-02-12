"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors({
        origin: [
            'http://localhost:3000',
            'https://mongsangcompany.com',
            /\.vercel\.app$/,
            /\.pages\.dev$/,
        ],
        methods: 'GET,HEAD',
    });
    const port = process.env.PORT ?? 4000;
    await app.listen(port);
    console.log(`Clips API running on http://localhost:${port}`);
}
bootstrap();
//# sourceMappingURL=main.js.map