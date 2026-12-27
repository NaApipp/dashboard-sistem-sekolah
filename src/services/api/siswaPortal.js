import { http } from '../http'

export async function getStudentPortal() {
  return await http('/student/portal')
}
