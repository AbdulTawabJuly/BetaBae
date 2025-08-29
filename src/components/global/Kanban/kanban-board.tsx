"use client"

import React, { useState } from "react"
import type { KanbanBoard, KanbanTicket } from "@/types/kanban"
import KanbanSection from "./kanban-section"

// Sample data for the kanban board
const initialBoard: KanbanBoard = [
  {
    id: "todo",
    title: "To Do",
    status: "todo",
    tickets: [
      {
        id: "1",
        name: "Design User Interface",
        description: "Create wireframes and mockups for the main dashboard",
        status: "todo",
        createdAt: new Date("2024-01-15"),
      },
      {
        id: "2",
        name: "Set up Database",
        description: "Configure PostgreSQL database and create initial schema",
        status: "todo",
        createdAt: new Date("2024-01-16"),
      },
      {
        id: "3",
        name: "API Documentation",
        description: "Write comprehensive API documentation for developers",
        status: "todo",
        createdAt: new Date("2024-01-17"),
      }
    ]
  },
  {
    id: "in-progress",
    title: "In Progress",
    status: "in-progress",
    tickets: [
      {
        id: "4",
        name: "Authentication System",
        description: "Implement JWT-based authentication with user roles",
        status: "in-progress",
        createdAt: new Date("2024-01-10"),
      },
      {
        id: "5",
        name: "Payment Integration",
        description: "Integrate Stripe payment gateway for subscriptions",
        status: "in-progress",
        createdAt: new Date("2024-01-12"),
      }
    ]
  },
  {
    id: "completed",
    title: "Completed",
    status: "completed",
    tickets: [
      {
        id: "6",
        name: "Project Setup",
        description: "Initialize Next.js project with TypeScript and Tailwind",
        status: "completed",
        createdAt: new Date("2024-01-05"),
        completedAt: new Date("2024-01-08"),
      },
      {
        id: "7",
        name: "Environment Configuration",
        description: "Set up development, staging, and production environments",
        status: "completed",
        createdAt: new Date("2024-01-03"),
        completedAt: new Date("2024-01-06"),
      }
    ]
  }
]

export default function KanbanBoard() {
  const [board, setBoard] = useState<KanbanBoard>(initialBoard)

  const handleAddTicket = (sectionId: string) => {
    const newTicket: KanbanTicket = {
      id: Date.now().toString(),
      name: "New Task",
      description: "Add description for this task",
      status: sectionId as KanbanTicket['status'],
      createdAt: new Date(),
    }

    setBoard(prevBoard => 
      prevBoard.map(section => 
        section.id === sectionId 
          ? { ...section, tickets: [...section.tickets, newTicket] }
          : section
      )
    )
  }

  const handleTicketClick = (ticket: KanbanTicket) => {
    console.log("Ticket clicked:", ticket)
    // TODO: Open ticket details modal or edit form
  }

  return (
    <div className="flex gap-6 overflow-x-auto pb-4">
      {board.map((section) => (
        <KanbanSection
          key={section.id}
          section={section}
          onAddTicket={handleAddTicket}
          onTicketClick={handleTicketClick}
        />
      ))}
    </div>
  )
}
