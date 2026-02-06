// ============================================================================
// SCHEMATIC TYPES
// ============================================================================

export interface Category {
    id: number;
    name: string;
    color: string;
}

export interface Campaign {
    id: number;
    name: string;
    goLiveDate: string;
    exitDate: string;
    category: Category;
}

export interface PlacementTemplateDate {
    id: number;
    zone: string;
    elementName: string;
    daypart: string;
    stage: string | null;
    startDate: string;
    endDate: string;
    campaigns: Campaign[];
}

export interface RotationBox {
    id: number;
    placementTemplateDate: PlacementTemplateDate | null;
}

export interface SubPlace {
    id: number;
    subPlaceName: string;
    isPrint: boolean;
    rotationBoxes: RotationBox[];
}

export interface Place {
    id: number;
    placeName: string;
    isPrint: boolean;
    subPlaces: SubPlace[];
    rotationBoxes: RotationBox[];
}

export interface Touchpoint {
    id: number;
    touchpointName: string;
    places: Place[];
}

export interface SchematicData {
    id: number;
    month: string;
    year: number;
    daypart: string;
    status: string;
    touchpoints: Touchpoint[];
}

export type CampaignStatus = 'future' | 'active' | 'past';

export interface CampaignWithStatus extends Campaign {
    status: CampaignStatus;
}

// ============================================================================
// COMMENT TYPES
// ============================================================================

export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
}

export interface Comment {
    id: string;
    schematicId: number;
    touchpointId?: number;
    placeId?: number;
    subPlaceId?: number;
    rotationBoxId?: number;
    author: User;
    content: string;
    createdAt: string;
    updatedAt: string;
    parentId?: string;
    replies?: Comment[];
}

export interface CreateCommentInput {
    schematicId: number;
    touchpointId?: number;
    placeId?: number;
    subPlaceId?: number;
    rotationBoxId?: number;
    content: string;
    parentId?: string;
}

export interface UpdateCommentInput {
    id: string;
    content: string;
}