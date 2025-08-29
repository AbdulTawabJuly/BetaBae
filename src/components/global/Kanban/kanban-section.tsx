"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { KanbanSection as KanbanSectionType, KanbanTicket } from "@/types/kanban"
import KanbanTicketComponent from "./kanban-ticket"
import { Badge } from "@/components/ui/badge"

interface KanbanSectionProps {
  section: KanbanSectionType
  onAddTicket?: (sectionId: string) => void
  onTicketClick?: (ticket: KanbanTicket) => void
}

export default function KanbanSection({ 
  section, 
  onAddTicket, 
  onTicketClick 
}: KanbanSectionProps) {
  const getSectionColor = (status: KanbanSectionType['status']) => {
    switch (status) {
      case 'todo':
        return 'border-gray-200 bg-gray-50'
      case 'in-progress':
        return 'border-blue-200 bg-blue-50'
      case 'completed':
        return 'border-green-200 bg-green-50'
      default:
        return 'border-gray-200 bg-gray-50'
    }
  }

  const getSectionTitleColor = (status: KanbanSectionType['status']) => {
    switch (status) {
      case 'todo':
        return 'text-gray-700'
      case 'in-progress':
        return 'text-blue-700'
      case 'completed':
        return 'text-green-700'
      default:
        return 'text-gray-700'
    }
  }

  return (
    <Card className={`w-80 h-fit ${getSectionColor(section.status)}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className={`text-lg font-semibold ${getSectionTitleColor(section.status)}`}>
            {section.title}
          </CardTitle>
          <Badge className="bg-white/80 text-gray-600">
            {section.tickets.length}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="space-y-2">
          {section.tickets.map((ticket) => (
            <div 
              key={ticket.id}
              onClick={() => onTicketClick?.(ticket)}
            >
              <KanbanTicketComponent ticket={ticket} />
            </div>
          ))}
          
          {onAddTicket && (
            <Button
              variant="ghost"
              size="sm"
              className="w-full mt-2 text-gray-500 hover:text-gray-700 hover:bg-white/50"
              onClick={() => onAddTicket(section.id)}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Ticket
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
