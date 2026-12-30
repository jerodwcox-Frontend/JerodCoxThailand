// The New Year greeting and confetti take themselves down after January 15, 2027 (Bangkok time).
export const isNewYearSeason = () => new Date() < new Date('2027-01-16T00:00:00+07:00');
