"""Resume un informe XML de OWASP ZAP: número de alertas por riesgo y nombre de cada alerta."""
import sys
import xml.etree.ElementTree as ET
from collections import Counter

raiz = ET.parse(sys.argv[1]).getroot()
for sitio in raiz.findall("site"):
    alertas = sitio.findall("alerts/alertitem")
    conteo = Counter(a.findtext("riskdesc").split(" ")[0] for a in alertas)
    print(f"{sitio.get('name')}: {len(alertas)} alertas · " +
          " · ".join(f"{r} {conteo.get(r, 0)}" for r in ("High", "Medium", "Low", "Informational")))
    for a in alertas:
        if not a.findtext("riskdesc").startswith("Informational"):
            print(f"   [{a.findtext('riskdesc').split(' ')[0]}] {a.findtext('alert')} ({len(a.findall('instances/instance'))} URL)")
