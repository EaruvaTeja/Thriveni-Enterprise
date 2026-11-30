export const solarConfig = {
  enabled: true,
  unitsPerKwPerMonth: 100,
  roofAreaPerKwSqFt: 108,
  subsidyHomeMax: 78000,
  subsidyExpiryDate: '2027-03-31',
  // Plan 11.3: stay false until the client confirms the figures on the official sources.
  // Savings show only when tariffVerified is true; the subsidy only when subsidyVerified is true.
  tariffVerified: false,
  subsidyVerified: false,
  // Date the subsidy figures were last checked (shown with the subsidy line, plan 11.5).
  subsidyCheckedOn: null as string | null,
}
