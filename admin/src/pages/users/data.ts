export type User = {
  id: string
  name: string
  email: string
  role: "admin" | "tenant" | "manager"
  status: "active" | "banned" | "pending"
}

export const users: User[] = [
  { id: "1", name: "John Doe", email: "john@example.com", role: "tenant", status: "active" },
  { id: "2", name: "Jane Smith", email: "jane@example.com", role: "manager", status: "pending" },
  { id: "3", name: "Admin User", email: "admin@example.com", role: "admin", status: "active" },
]
