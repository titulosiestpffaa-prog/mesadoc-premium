// La columna K (11) es la fuente oficial indicada por el administrador.
export const readRecipient = row => String(row.getCell(11).text ?? '').trim();
