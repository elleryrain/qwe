export function parseStringEnumValues(enm: any): any[] {
  return Object.values(enm).filter((value) => typeof value === 'string');
}
