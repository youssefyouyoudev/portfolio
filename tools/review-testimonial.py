"""Use a private JSON record outside the checkout. Only approved copy enters Git."""
import argparse, json, re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
catalog = root / "frontend/content/approved-testimonials.json"
parser = argparse.ArgumentParser()
parser.add_argument("action",choices=["review","publish","withdraw"])
parser.add_argument("record")
args = parser.parse_args()
rows = json.loads(catalog.read_text(encoding="utf8"))
if args.action == "withdraw":
    rows = [r for r in rows if r["id"] != args.record]
else:
    path = Path(args.record).resolve()
    if path.is_relative_to(root):
        parser.error("Use a private record outside the checkout")
    r = json.loads(path.read_text(encoding="utf8"))
    if not re.fullmatch("[a-z0-9-]+",r["id"]) or r["project"] not in [p["slug"] for p in json.loads((root/"frontend/content/case-studies.json").read_text(encoding="utf8"))["projects"] if p["publicationApproved"]]:
        parser.error("Invalid ID or unapproved project")
    if any(r.get(k) is not True for k in ["verified","consent","approved"]) or not r.get("consentReference"):
        parser.error("Verification, consent reference and approval required")
    item = {k:r[k] for k in ["id","name","company","project"]}
    for k in ["role","quote"]:
        item[k] = {lang:r[k][lang] for lang in ["en","fr","ar"]}
    if not all(isinstance(v,str) and v.strip() for v in [*item["quote"].values(),*item["role"].values(),item["name"],item["company"]]):
        parser.error("Missing authorized public text")
    if r.get("photo"):
        if r.get("photoConsent") is not True or not re.fullmatch("/images/testimonials/[a-z0-9-]+[.]webp",r["photo"]) or not (root/"frontend/public"/r["photo"][1:]).is_file():
            parser.error("Check separate photo consent and local image")
        item["photo"] = r["photo"]
    if args.action == "review":
        print("Eligible for editorial review")
        raise SystemExit
    rows = [x for x in rows if x["id"] != item["id"]] + [item]
catalog.write_text(json.dumps(rows,ensure_ascii=False,indent=2)+"\n",encoding="utf8")
