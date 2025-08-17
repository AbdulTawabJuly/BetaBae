'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ReactFlow, {
    MiniMap,
    Controls,
    Background,
    useNodesState,
    useEdgesState,
    addEdge,
    Connection,
    BackgroundVariant,
    MarkerType,
} from 'reactflow';
import { Button } from '@/components/ui/button';
import MysticBackground from '@/components/ui/mystic-background';
import FloatingParticles from '@/components/ui/floating-particles';
import MysticalLogo from '@/components/ui/mystical-logo';
import GlowText from '@/components/ui/glow-text';
import { getProject } from '@/lib/api';
import { Project } from '@/types/project';

// Initial nodes for the flow diagram
const initialNodes = [
    {
        id: '1',
        type: 'default',
        position: { x: 250, y: 25 },
        data: {
            label: 'Landing Page'
        },
        style: {
            background: 'linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%)',
            border: '2px solid #a855f7',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(168, 85, 247, 0.2)',
            width: 180,
            height: 80,
            fontSize: '14px',
            fontWeight: '600',
            color: '#7c3aed',
        },
    },
    {
        id: '2',
        type: 'default',
        position: { x: 100, y: 150 },
        data: {
            label: 'Signup'
        },
        style: {
            background: 'linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%)',
            border: '2px solid #6366f1',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(99, 102, 241, 0.2)',
            width: 180,
            height: 80,
            fontSize: '14px',
            fontWeight: '600',
            color: '#4f46e5',
        },
    },
    {
        id: '3',
        type: 'default',
        position: { x: 400, y: 150 },
        data: {
            label: 'Dashboard'
        },
        style: {
            background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
            border: '2px solid #10b981',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.2)',
            width: 180,
            height: 80,
            fontSize: '14px',
            fontWeight: '600',
            color: '#059669',
        },
    },
    {
        id: '4',
        type: 'default',
        position: { x: 250, y: 275 },
        data: {
            label: 'Project Page'
        },
        style: {
            background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
            border: '2px solid #3b82f6',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.2)',
            width: 180,
            height: 80,
            fontSize: '14px',
            fontWeight: '600',
            color: '#2563eb',
        },
    },
    {
        id: '5',
        type: 'default',
        position: { x: 550, y: 275 },
        data: {
            label: 'Trash'
        },
        style: {
            background: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
            border: '2px solid #ef4444',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.2)',
            width: 180,
            height: 80,
            fontSize: '14px',
            fontWeight: '600',
            color: '#dc2626',
        },
    },
];

// Initial edges connecting the nodes
const initialEdges = [
    {
        id: 'e1-2',
        source: '1',
        target: '2',
        type: 'smoothstep',
        style: { stroke: '#a855f7', strokeWidth: 2 },
        markerEnd: {
            type: MarkerType.ArrowClosed,
            color: '#a855f7',
        },
    },
    {
        id: 'e1-3',
        source: '1',
        target: '3',
        type: 'smoothstep',
        style: { stroke: '#10b981', strokeWidth: 2 },
        markerEnd: {
            type: MarkerType.ArrowClosed,
            color: '#10b981',
        },
    },
    {
        id: 'e2-3',
        source: '2',
        target: '3',
        type: 'smoothstep',
        style: { stroke: '#6366f1', strokeWidth: 2 },
        markerEnd: {
            type: MarkerType.ArrowClosed,
            color: '#6366f1',
        },
    },
    {
        id: 'e3-4',
        source: '3',
        target: '4',
        type: 'smoothstep',
        style: { stroke: '#3b82f6', strokeWidth: 2 },
        markerEnd: {
            type: MarkerType.ArrowClosed,
            color: '#3b82f6',
        },
    },
    {
        id: 'e3-5',
        source: '3',
        target: '5',
        type: 'smoothstep',
        style: { stroke: '#ef4444', strokeWidth: 2 },
        markerEnd: {
            type: MarkerType.ArrowClosed,
            color: '#ef4444',
        },
    },
];

export default function ProjectFlowPage() {
    const params = useParams();
    const router = useRouter();
    const [project, setProject] = useState<Project | null>(null);

    const projectId = params.id as string;

    const [nodes, , onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

    const onConnect = useCallback(
        (params: Connection) => setEdges((eds) => addEdge(params, eds)),
        [setEdges],
    );

    useEffect(() => {
        const fetchProject = async () => {
            try {
                const response = await getProject(projectId);
                if (response.success && response.data) {
                    setProject(response.data);
                }
            } catch (error) {
                console.error('Error fetching project:', error);
            }
        };

        if (projectId) {
            fetchProject();
        }
    }, [projectId]);

    return (
        <div className="min-h-screen relative overflow-hidden">
            <MysticBackground />
            <FloatingParticles />

            {/* Navbar */}
            <nav className="relative z-20 p-4 border-b border-border/50 bg-card/80 backdrop-blur-xl flex items-center justify-between w-full">
                {/* Logo */}
                <div
                    className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => router.push('/home')}
                >
                    <MysticalLogo className="w-10 h-10 shrink-0" />
                    <div>
                        <h2 className="font-bold text-lg">
                            <GlowText glowColor="purple" intensity="medium">
                                BetaBae
                            </GlowText>
                        </h2>
                        <p className="text-xs text-muted-foreground">AI SaaS validator</p>
                    </div>
                </div>

                {/* Navigation Tabs */}
                <div className="flex items-center gap-1">
                    <Button
                        variant="ghost"
                        className="hover:bg-mystic-purple/20 hover:text-mystic-purple hover:border hover:border-mystic-purple/50"
                        onClick={() => router.push(`/project/${projectId}`)}
                    >
                        Analysis
                    </Button>
                    <Button
                        variant="ghost"
                        className="bg-mystic-purple/40 text-mystic-purple border border-mystic-purple/60 shadow-lg shadow-mystic-purple/20"
                    >
                        Diagram
                    </Button>
                    <Button
                        variant="ghost"
                        className="hover:bg-mystic-purple/20 hover:text-mystic-purple hover:border hover:border-mystic-purple/50"
                    >
                        Kanban Board
                    </Button>
                </div>
            </nav>

            {/* Main Content */}
            <div className="w-full flex-1 flex flex-col">
                {/* Header */}
                <div className="p-6 pb-4">
                    <h1 className="text-3xl font-bold mb-2">
                        <GlowText glowColor="purple" intensity="medium">
                            User Flow Diagram
                        </GlowText>
                    </h1>
                    <p className="text-muted-foreground">
                        Interactive flow diagram for {project?.name || 'your project'}. Drag nodes to rearrange the flow.
                    </p>
                </div>

                {/* Flow Diagram */}
                <div className="mx-6 mb-6 rounded-lg border-2 border-border/50 bg-white/10 backdrop-blur-sm overflow-hidden" style={{ height: '600px' }}>
                    <ReactFlow
                        nodes={nodes}
                        edges={edges}
                        onNodesChange={onNodesChange}
                        onEdgesChange={onEdgesChange}
                        onConnect={onConnect}
                        fitView
                        attributionPosition="bottom-left"
                        className="bg-transparent"
                    >
                        <Controls className="bg-card/90 backdrop-blur-sm border border-border/50 rounded-lg" />
                        <MiniMap
                            className="bg-card/90 backdrop-blur-sm border border-border/50 rounded-lg"
                            nodeColor={(node) => {
                                if (node.id === '1') return '#a855f7';
                                if (node.id === '2') return '#6366f1';
                                if (node.id === '3') return '#10b981';
                                if (node.id === '4') return '#3b82f6';
                                if (node.id === '5') return '#ef4444';
                                return '#64748b';
                            }}
                        />
                        <Background
                            variant={BackgroundVariant.Dots}
                            gap={20}
                            size={1}
                            color="#a855f7"
                            className="opacity-30"
                        />
                    </ReactFlow>
                </div>
            </div>
        </div>
    );
}