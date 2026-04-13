

export interface DjplPortAnchorageCoordinate { 
    id?: number;
    portId?: string;
    portAnchorageId?: string;
    order?: string;
    latitude?: number;
    longitude?: number;
    latitudeDegree?: number;
    latitudeMinute?: number;
    latitudeSecond?: number;
    longitudeDegree?: number;
    longitudeMinute?: number;
    longitudeSecond?: number;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
}
