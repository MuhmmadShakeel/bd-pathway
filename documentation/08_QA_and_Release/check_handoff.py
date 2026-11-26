#!/usr/bin/env python3
"""Read-only standalone BD Pathway website handoff verification. No network required."""
from pathlib import Path
import csv, json, re, hashlib, subprocess, sys
BASE=Path(__file__).resolve().parents[1]
checks={}
def ck(name, condition):
 checks[name]=bool(condition)
 print(('PASS' if condition else 'FAIL'),name)

def j(path):return json.loads((BASE/path).read_text(encoding='utf-8'))
pages=j('03_Website_Content/ALL_89_PAGE_RECORDS.json')
services=j('02_Services/46_SPECIALIST_SERVICE_PACKAGES.json')
seo=list(csv.DictReader((BASE/'06_SEO/SEO_PAGE_MATRIX.csv').open(newline='',encoding='utf-8')))
ctas=list(csv.DictReader((BASE/'03_Website_Content/CTA_DESTINATION_MAP.csv').open(newline='',encoding='utf-8')))
ck('89 canonical pages',len(pages)==89 and len(set(pages))==89)
ck('46 unique services',len(services)==46 and len({x['id'] for x in services})==46 and len({x['slug'] for x in services})==46)
ck('every service has real route and matching SEO',all(pages.get(s['url'],{}).get('seo_title')==s.get('meta_title') and pages.get(s['url'],{}).get('meta_description')==s.get('meta_description') for s in services))
ck('89 SEO records and accurate metadata',len(seo)==89 and {x['path'] for x in seo}==set(pages) and all(pages[r['path']].get('seo_title')==r['meta_title'] and pages[r['path']].get('meta_description')==r['meta_description'] for r in seo))
ck('all page records with useful title, H1 and text',all(len((x.get('seo_title') or '').strip())>8 and len((x.get('h1') or '').strip())>5 and len((x.get('intro') or '').strip())>35 for x in pages.values()))
ck('seven solution hubs',len([x for x in pages if x.startswith('/solutions/')])==7)
ck('all CTA destinations resolve to local routes',all((r['destination'].split('?')[0].split('#')[0] or r['route']) in pages for r in ctas if r['destination'].startswith('/')))
ck('all CTA source routes exist',all(r['route'] in pages for r in ctas))
ck('CTA destination map populated',len(ctas)>=100)
ck('logo and brand design tokens present',(BASE/'01_Brand/BD_Pathway_Original_Logo.png').is_file() and j('01_Brand/BRAND_DESIGN_TOKENS.json').get('logo_primary_blue')=='#1791C8')
ck('gated legal/team/proof pages not approved',all(pages[x].get('internal_release_gate')=='evidence_required_do_not_publish' for x in ['/privacy','/terms','/team','/case-studies']))
ck('Growth Planner rules and test suite present',(BASE/'04_Growth_Planner_and_AI/GROWTH_PLANNER_REFERENCE.test.mjs').is_file() and (BASE/'04_Growth_Planner_and_AI/GROWTH_PLANNER_RULES.json').is_file())
ck('fresh-build source docs and master prompt present',all((BASE/x).exists() for x in ['00_START_HERE/BUILD_SOURCE_OF_TRUTH.md','05_Engineering/STANDALONE_PRODUCTION_ENGINEERING_SPEC.md','07_AI_Build_Prompts/MASTER_WEBSITE_BUILD_PROMPT.md','10_Master_Brief/BD_Pathway_Standalone_Build_Master_Brief.pdf']))

# No previous site URL or source dependency even inside delivered binary docs (raw byte search, plus extract text separately in master QA).
forbidden=[b'pathway-to-clients.lovable.app',b'https://eaquirstech.com/',b'https://www.weegrow.co/',b'actual Lovable repository',b'existing Lovable codebase']
bad=[]
for p in BASE.rglob('*'):
 if p.is_file() and p.name != 'check_handoff.py':
  raw=p.read_bytes().lower()
  for v in forbidden:
   if v.lower() in raw:bad.append((str(p.relative_to(BASE)),v.decode()))
ck('no previous website URL/dependency',not bad)
if bad:print('Forbidden occurrences',bad)

print(f'\n{sum(checks.values())}/{len(checks)} checks passed')
sys.exit(0 if all(checks.values()) else 1)
