"""Export the findings register as a sortable CSV for triage."""

import argparse
import csv
import io
import json
from pathlib import Path

root = Path(__file__).resolve().parents[2]
library = root / 'decks/persona-features'
source = library / 'process-findings.json'
destination = library / 'process-findings.csv'
columns = (
    'id', 'category', 'status', 'priority', 'observed', 'impact',
    'suggested_next_action', 'evidence', 'register',
)

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--check', action='store_true', help='Check whether the CSV matches the register.')
args = parser.parse_args()

findings = json.loads(source.read_text(encoding='utf-8'))['findings']
output = io.StringIO(newline='')
writer = csv.DictWriter(output, fieldnames=columns, lineterminator='\n')
writer.writeheader()
for finding in findings:
    register_link = f'PROCESS_FINDINGS.md#{finding["id"].lower()}'
    writer.writerow({**finding, 'register': register_link})

expected = output.getvalue()
if args.check:
    if not destination.is_file() or destination.read_text(encoding='utf-8') != expected:
        parser.exit(1, 'The findings CSV is out of date. Run decks/build/export-process-findings.py.\n')
else:
    destination.write_text(expected, encoding='utf-8')
