"""Bundle the project's CSV so the dashboard works offline."""
from pathlib import Path
import csv, json
root = Path(__file__).resolve().parent
with (root / "data/titanic.csv").open(encoding="utf8") as source:
    rows = [dict(id=i, survived=int(r["survived"]), sex=r["sex"].title(),
                 cabin=r["class"], age=float(r["age"]) if r["age"] else None,
                 port=r["embark_town"] or "Unknown", fare=float(r["fare"]),
                 family=int(r["parch"])+int(r["sibsp"])) for i,r in enumerate(csv.DictReader(source),1)]
assert len(rows)==891 and sum(r["survived"] for r in rows)==342
(root / "docs").mkdir(exist_ok=True)
(root/"docs/titanic-data.js").write_text("const DATA="+json.dumps(rows,separators=(",",":"))+";\n",encoding="utf8")
