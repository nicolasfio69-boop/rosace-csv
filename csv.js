'use strict';

function splitFields(line, delimiter) {
  const pattern = delimiter === ';' ? /("(?:[^"]|"")*"|[^";]*)/y : /("(?:[^"]|"")*"|[^",]*)/y;
  const values = [];
  let position = 0;
  while (true) {
    pattern.lastIndex = position;
    const raw = pattern.exec(line)[0];
    values.push(raw.startsWith('"') ? raw.slice(1,-1).replaceAll('""','"').trim() : raw.trim());
    position = pattern.lastIndex;
    if (position === line.length) return values;
    if (line[position] !== delimiter) throw Error('Vérifiez les séparateurs et les guillemets.');
    position++;
  }
}

function parseScores(text) {
  const lines = text.trim().split(/\r?\n/).filter(line => line.trim());
  const header = lines.shift() || '';
  const delimiter = header.includes(';') ? ';' : ',';
  const columns = splitFields(header, delimiter);
  if (columns.length !== 2 || columns[0].toLowerCase() !== 'competence' || columns[1].toLowerCase() !== 'score')
    throw Error('En-tête attendu : competence,score');
  if (lines.length < 3 || lines.length > 24) throw Error('Saisissez entre 3 et 24 compétences.');
  const seen = new Set();
  return lines.map((line, index) => {
    const [label, raw, ...extra] = splitFields(line, delimiter);
    if (!label || !raw || extra.length || !/^\d+(?:[.,]\d+)?$/.test(raw))
      throw Error('Vérifiez la compétence et le score à la ligne ' + (index + 2) + '.');
    const key = label.normalize('NFC').toLocaleLowerCase('fr');
    if (seen.has(key)) throw Error('Compétence en double : ' + label);
    seen.add(key);
    const score = Number(raw.replace(',', '.'));
    if (score > 5) throw Error('Score supérieur à 5 à la ligne ' + (index + 2) + '.');
    return {label, score};
  });
}
