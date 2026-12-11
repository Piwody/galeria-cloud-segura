import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// CSP solo en la versión de producción (npm run build)
function politicaDeSeguridad(apiUrl) {
    const csp = [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com",
        "img-src 'self' data: blob: https://*.amazonaws.com",
        "connect-src 'self' " + apiUrl + " https://*.amazonaws.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
    ].join("; ");

    return {
        name: "politica-de-seguridad",
        apply: "build",
        transformIndexHtml() {
            return [
                {
                    tag: "meta",
                    attrs: {
                        "http-equiv": "Content-Security-Policy",
                        content: csp,
                    },
                    injectTo: "head-prepend",
                },
            ];
        },
    };
}

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), "");
    const apiUrl = env.VITE_API_URL || "http://localhost:8000";

    return {
        plugins: [react(), tailwindcss(), politicaDeSeguridad(apiUrl)],
    };
});
