import type { SchematicData, Comment, User } from '../types';
import mockSchematicData from './mock-visual-schematic.json';

// Current user for demo
export const currentUser: User = {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.j@mcd.com',
    avatar: 'SJ',
};

// Mock users
export const mockUsers: User[] = [
    currentUser,
    {
        id: '2',
        name: 'Michael Chen',
        email: 'michael.c@mcd.com',
        avatar: 'MC',
    },
    {
        id: '3',
        name: 'Emily Rodriguez',
        email: 'emily.r@mcd.com',
        avatar: 'ER',
    },
];

// Initial mock comments - stored in localStorage for persistence
export const initialComments: Comment[] = [
    {
        id: 'c1',
        schematicId: 11,
        touchpointId: 421,
        author: mockUsers[0],
        content: 'The Readerboard placement dates look good, but should we extend the campaign by a week?',
        createdAt: '2025-02-01T10:30:00Z',
        updatedAt: '2025-02-01T10:30:00Z',
    },
    {
        id: 'c2',
        schematicId: 11,
        touchpointId: 421,
        author: mockUsers[1],
        content: 'I agree with Sarah. Let\'s check with the marketing team about extending through the first week of March.',
        createdAt: '2025-02-01T14:15:00Z',
        updatedAt: '2025-02-01T14:15:00Z',
        parentId: 'c1',
    },
    {
        id: 'c3',
        schematicId: 11,
        touchpointId: 421,
        placeId: 2101,
        author: mockUsers[2],
        content: 'The Readerboard Print rotation needs attention - dates for Campaign 2 overlap.',
        createdAt: '2025-02-02T09:00:00Z',
        updatedAt: '2025-02-02T09:00:00Z',
    },
    {
        id: 'c4',
        schematicId: 11,
        author: mockUsers[0],
        content: 'Overall schematic looks solid for Q1. Just need final approval on the exterior placements.',
        createdAt: '2025-02-03T16:45:00Z',
        updatedAt: '2025-02-03T16:45:00Z',
    },
    {
        id: 'c5',
        schematicId: 11,
        touchpointId: 421,
        author: mockUsers[1],
        content: 'Window Poster dates should align with the print production schedule. Updated the timeline.',
        createdAt: '2025-02-04T11:20:00Z',
        updatedAt: '2025-02-04T11:20:00Z',
    },
];

// Export simplified schematic data (just the first touchpoint for demo)
type Touchpoint = SchematicData['touchpoints'][number];

type MockSchematicJson = {
    data: {
        id: number;
        month: string;
        year: number;
        daypart: string;
        status: string;
        plans: Array<{ touchpoints: Touchpoint[] }>;
    };
};

const fullData = (mockSchematicData as unknown as MockSchematicJson).data;

export const mockSchematic: SchematicData = {
    id: fullData.id,
    month: fullData.month,
    year: fullData.year,
    daypart: fullData.daypart,
    status: fullData.status,
    touchpoints: [fullData.plans[0].touchpoints[0]], // Only first touchpoint
};

// Helper function to organize comments into threads
export const organizeCommentsIntoThreads = (comments: Comment[]): Comment[] => {
    const commentMap = new Map<string, Comment>();
    const threads: Comment[] = [];

    // First pass: create map of all comments
    comments.forEach(comment => {
        commentMap.set(comment.id, { ...comment, replies: [] });
    });

    // Second pass: organize into threads
    comments.forEach(comment => {
        const commentWithReplies = commentMap.get(comment.id)!;

        if (comment.parentId) {
            const parent = commentMap.get(comment.parentId);
            if (parent) {
                parent.replies!.push(commentWithReplies);
            }
        } else {
            threads.push(commentWithReplies);
        }
    });

    return threads;
};