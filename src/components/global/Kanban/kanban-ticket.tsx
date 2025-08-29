"use client"

import React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock } from "lucide-react"
import type { KanbanTicket } from "@/types/kanban"

interface KanbanTicketProps {
  ticket: KanbanTicket
}

export default function KanbanTicket({ ticket }: KanbanTicketProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date)
  }

  const getStatusColor = (status: KanbanTicket['status']) => {
    switch (status) {
      case 'todo':
        return 'bg-gray-100 text-gray-800'
      case 'in-progress':
        return 'bg-blue-100 text-blue-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <Card className="mb-3 hover:shadow-md transition-shadow cursor-pointer group">
      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Ticket Header */}
          <div className="flex items-start justify-between">
            <h3 className="font-semibold text-sm text-gray-900 group-hover:text-purple-600 transition-colors">
              {ticket.name}
            </h3>
            <Badge className={`text-xs ${getStatusColor(ticket.status)}`}>
              {ticket.status.replace('-', ' ')}
            </Badge>
          </div>

          {/* Description */}
          <p className="text-xs text-gray-600 line-clamp-2">
            {ticket.description}
          </p>

          {/* Dates */}
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Calendar className="h-3 w-3" />
              <span>Created: {formatDate(ticket.createdAt)}</span>
            </div>
            
            {ticket.completedAt && (
              <div className="flex items-center gap-1 text-xs text-green-600">
                <Clock className="h-3 w-3" />
                <span>Completed: {formatDate(ticket.completedAt)}</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
