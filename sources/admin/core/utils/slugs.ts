// we might want two different slugify functions fir dataset slug and for field names?
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .replace(/[\s-]/g, '_')
    .replace(/[!"#$%&'()*+,./:;<=>?@[\]^`{|}~]/g, '');
}
