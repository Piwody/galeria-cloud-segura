// PS-09: abre el detalle de una imagen como laura.andrade y comprueba que el XSS guardado no se ejecuta
// y que la CSP bloquea scripts en línea. Uso: node pruebas-seguridad/xss.js [texto del título] [captura.png]
// (la app es una sola página: se abre la tarjeta cuyo título tenga ese texto; sin texto, la primera)
const { chromium } = require("playwright");

(async () => {
    const titulo = process.argv[2] || "";
    const captura = process.argv[3];
    const navegador = await chromium.launch();
    const pagina = await navegador.newPage({ viewport: { width: 1280, height: 800 } });
    let alertas = 0;
    const bloqueos = [];
    pagina.on("dialog", async (d) => { alertas++; await d.dismiss(); });
    pagina.on("console", (m) => { if (/Content Security Policy/.test(m.text())) bloqueos.push(m.text()); });

    await pagina.goto("http://localhost:5173/");
    await pagina.fill("#correo", "laura.andrade");
    await pagina.fill("#contrasena", "muralia2026");
    await pagina.click("button[type=submit]");
    await pagina.waitForSelector("article");
    await pagina.locator("article", { hasText: titulo }).first().click();
    await pagina.waitForTimeout(2000);

    const r = await pagina.evaluate(async () => {
        const h1 = document.querySelector("h1");
        const csp = document.querySelector('meta[http-equiv="Content-Security-Policy"]');
        // Segunda capa: se intenta ejecutar un script en línea inyectado en el DOM
        window.__ejecutado = false;
        const violacion = new Promise((ok) => {
            document.addEventListener("securitypolicyviolation", (e) => ok(e.violatedDirective), { once: true });
            setTimeout(() => ok(null), 1500);
        });
        const s = document.createElement("script");
        s.textContent = "window.__ejecutado = true";
        document.body.appendChild(s);
        return {
            titulo: h1 ? h1.textContent : "",
            scriptsInyectados: document.querySelectorAll("main script, main img[onerror]").length,
            csp: csp ? csp.content.slice(0, 60) + "…" : "sin CSP",
            violacion: await violacion,
            ejecutado: window.__ejecutado,
        };
    });
    console.log("Título mostrado:        ", r.titulo);
    console.log("Alertas ejecutadas:     ", alertas);
    console.log("Elementos inyectados:   ", r.scriptsInyectados);
    console.log("CSP de la página:       ", r.csp);
    console.log("Script en línea forzado:", r.ejecutado ? "SE EJECUTÓ" : "bloqueado", "· directiva:", r.violacion);
    if (captura) await pagina.screenshot({ path: captura });
    await navegador.close();
})();
