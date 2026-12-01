import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const dueDate = new Date('2026-12-10T00:00:00Z');

  it('returns 0 when returned on time', () => {
    const returnDate = new Date('2026-12-09T00:00:00Z');
    expect(calculateFine(dueDate, returnDate, 5)).toBe(0);
  });

  it('returns 0 when returned exactly on the due date', () => {
    expect(calculateFine(dueDate, dueDate, 5)).toBe(0);
  });

  it('charges per late day when returned late', () => {
    const returnDate = new Date('2026-12-13T00:00:00Z'); // 3 days late
    expect(calculateFine(dueDate, returnDate, 5)).toBe(15);
  });

  it('rounds partial late days up', () => {
    const returnDate = new Date('2026-12-10T06:00:00Z'); // 6 hours late
    expect(calculateFine(dueDate, returnDate, 5)).toBe(5);
  });
});