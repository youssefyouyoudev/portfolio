"""Check publication data and optionally the server HTML. Run with Python 3 and BeautifulSoup."""
import argparse
import json
import re
from pathlib import Path
import requests
from xml.etree import ElementTree

from bs4 import BeautifulSoup


def html(origin, path):
    with requests.get(origin + path, timeout=20) as response:
        assert response.status_code == 200 and response.url == origin + path, path
        return BeautifulSoup(response.content, "html.parser")


def verify(live_origin):
    base = Path(__file__).resolve().parents[2] / "frontend"
    guides = json.loads((base / "content/buyer-guides.json").read_text(encoding="utf8"))
    portfolio = json.loads((base / "content/case-studies.json").read_text(encoding="utf8"))
    projects = {p["slug"] for p in portfolio["projects"] if p["publicationApproved"]}
    services = (base / "lib/consultancy.ts").read_text(encoding="utf8")
    assert len(guides) == len({g["slug"] for g in guides}) == 10
    canonical = "https://www.youssefyouyou.com"
    titles, descriptions = set(), set()
    internal_links = set()
    if live_origin:
        with requests.get(live_origin + "/sitemap.xml", timeout=20) as sitemap:
            locations = [entry.text for entry in ElementTree.fromstring(sitemap.content).findall(".//{*}loc")]
    for lang, prefix in [("en", ""), ("fr", "/fr"), ("ar", "/ar")]:
        directory = html(live_origin, prefix + "/blog") if live_origin else None
        for article in guides:
            path = prefix + "/guides/" + article["slug"]
            assert article["project"] in projects, path
            assert re.search(r'slug:\s*"' + re.escape(article["service"]) + '"', services), path
            copy = article["copy"][lang]
            assert copy["title"] not in titles and copy["description"] not in descriptions, path
            titles.add(copy["title"])
            descriptions.add(copy["description"])
            assert all(copy[k].strip() for k in ("title", "description", "answer", "evidence", "cta")), path
            assert all(s["heading"] and s["body"] for s in copy["sections"]), path
            assert ("reference" not in article or article["reference"]["url"].startswith("https://")), path
            if not live_origin:
                continue
            assert locations.count(canonical + path) == 1, path
            assert directory.select_one(f'#guides a[href="{path}"]'), path
            doc = html(live_origin, path)
            assert doc.html.get("lang") == lang, path
            assert doc.html.get("dir") == ("rtl" if lang == "ar" else "ltr"), path
            assert doc.select_one("article h1").get_text(strip=True) == copy["title"], path
            assert doc.select_one('meta[name="description"]')["content"] == copy["description"], path
            assert doc.select_one('link[rel="canonical"]')["href"] == canonical + path, path
            for code, folder in [("en", ""), ("fr", "/fr"), ("ar", "/ar"), ("x-default", "")]:
                assert doc.select_one(f'link[hreflang="{code}"]')["href"] == canonical + folder + "/guides/" + article["slug"], path
            assert doc.select_one(f'article a[href="{prefix}/projects/{article["project"]}"]'), path
            assert doc.select_one(f'article a[href="{prefix}/services/{article["service"]}"]'), path
            assert doc.select_one(f'article a[href^="{prefix}/start-project/"]'), path
            assert doc.select_one(f'article a[href="{prefix}/pricing"]'), path
            if "reference" in article:
                assert doc.select_one(f'article a[href="{article["reference"]["url"]}"]'), path
            internal_links.update(a["href"].split("#")[0] for a in doc.select('article a[href^="/"]'))
            graph = [json.loads(script.string) for script in doc.select('article script[type="application/ld+json"]')]
            nodes = [node for item in graph for node in (item if isinstance(item, list) else [item])]
            assert {"Article", "BreadcrumbList"} <= {node["@type"] for node in nodes}, path
            schema = next(node for node in nodes if node["@type"] == "Article")
            assert schema["headline"] == copy["title"] and schema["inLanguage"] == lang, path
            assert schema["mainEntityOfPage"] == canonical + path, path
            assert schema["datePublished"] == doc.select_one("article time")["datetime"], path
            assert schema["author"]["name"] == doc.select_one(f'article a[href="{prefix}/about"]').text, path
    for target in sorted(internal_links):
        html(live_origin, target)
    if live_origin:
        print(f"Guide sitemap membership checked. {len(internal_links)} distinct internal destinations passed.")
    print(f"{len(titles)} unique localized guides checked. Server HTML checked: {bool(live_origin)}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--origin", default="")
    verify(parser.parse_args().origin.rstrip("/"))
