export interface KanbanTicket {
  id: string
  name: string
  description: string
  status: 'todo' | 'in-progress' | 'completed'
  createdAt: Date
  completedAt?: Date
}

export interface KanbanSection {
  id: string
  title: string
  status: KanbanTicket['status']
  tickets: KanbanTicket[]
}

export type KanbanBoard = KanbanSection[]
