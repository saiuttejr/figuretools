const fs = require('fs');
let s = fs.readFileSync('src/_data/tools.json', 'utf8');
let lines = s.split('\n');
let changed = false;

// Pass 1: Fix nextTools lines that are spliced into string values (broken across lines)
// Pattern: a line containing a partial string + nextTools + rest of string
for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(/^(\s*"[^"]*":\s*"[^"]*)\n?$/);
  if (m && i + 1 < lines.length) {
    const next = lines[i + 1].trim();
    const ntMatch = next.match(/^"nextTools":\s*\[.*?\],(.*)$/);
    if (ntMatch) {
      // Reconstruct: finish the broken string, then add nextTools as separate property
      const restOfString = ntMatch[1];
      lines[i] = m[1] + restOfString;
      lines[i + 1] = '    "nextTools": ' + next.match(/\[.*?\]/)[0] + ',';
      changed = true;
      console.log('Fixed spliced nextTools at L' + (i + 2));
    }
  }
}

// Pass 2: Fix nextTools inside faqs array (between a faq entry comma and closing ])
// Pattern: },\n  "nextTools":[...],\n  ]
for (let i = 1; i < lines.length - 1; i++) {
  const prev = lines[i - 1].trim();
  const cur = lines[i].trim();
  const nxt = lines[i + 1] ? lines[i + 1].trim() : '';
  if (cur.startsWith('"nextTools"') && nxt === '],') {
    // Check if prev is end of a FAQ entry (})  or },)
    if (prev === '},' || prev === '}') {
      // Remove trailing comma from prev if it's },
      if (prev === '},') {
        lines[i - 1] = lines[i - 1].replace(/},\s*$/, '}');
      }
      // Move nextTools after the ]
      const ntLine = lines[i];
      lines.splice(i, 1); // remove nextTools from current position
      // Find the ] line (now at index i)
      lines[i] = lines[i].replace('],', '],'); // keep the ]
      // Insert nextTools after ]
      lines.splice(i + 1, 0, ntLine);
      changed = true;
      console.log('Moved nextTools out of array at L' + (i + 1));
    }
  }
}

// Pass 3: Fix missing commas (} or ] followed by "key":)
for (let i = 1; i < lines.length; i++) {
  const prev = lines[i - 1].trimEnd();
  const pt = prev.trim();
  const ct = lines[i].trim();
  if ((pt === '}' || pt === ']') && ct.startsWith('"') && !ct.startsWith('"q"') && !ct.startsWith('"a"') && ct !== '}' && ct !== '},') {
    lines[i - 1] = prev + ',';
    changed = true;
    console.log('Added comma at L' + i);
  }
}

// Pass 4: Fix trailing commas before } or ]
for (let i = 1; i < lines.length; i++) {
  const ct = lines[i].trim();
  const pt = lines[i - 1].trim();
  if ((ct === '}' || ct === '},' || ct === ']' || ct === '],') && pt.endsWith(',')) {
    // Check if prev line is just a comma-terminated value or closing brace with trailing comma
    if (pt === '},' || pt === '],') {
      // This is fine - it's a sibling
    } else if (pt.endsWith('",') || pt.endsWith('],') || pt.match(/\d,$/)) {
      // Also fine
    } else if (pt === '},') {
      // Could be trailing comma before parent close
      if (ct === '}' || ct === '},' || ct === ']' || ct === '],') {
        // Check if this is the ONLY item pattern - skip
      }
    }
  }
}

if (changed) {
  fs.writeFileSync('src/_data/tools.json', lines.join('\n'));
  console.log('Saved fixes.');
}

// Validate iteratively
let attempts = 0;
while (attempts < 20) {
  try {
    JSON.parse(fs.readFileSync('src/_data/tools.json', 'utf8'));
    console.log('JSON is valid!');
    break;
  } catch (e) {
    console.log('Error: ' + e.message);
    attempts++;
    break; // Don't loop, just report
  }
}
