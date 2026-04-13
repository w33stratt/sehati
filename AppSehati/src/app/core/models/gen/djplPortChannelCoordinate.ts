

export interface DjplPortChannelCoordinate { 
    id?: number;
    portId?: string;
    portChannelId?: string;
    position?: string;
    order?: number | null;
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
