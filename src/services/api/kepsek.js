import { http } from '../http'

export async function getPrincipalDashboardSummary() {
  return await http('/principal/dashboard-summary')
}
