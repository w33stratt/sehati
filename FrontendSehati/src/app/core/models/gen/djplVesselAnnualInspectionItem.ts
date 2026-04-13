

export interface DjplVesselAnnualInspectionItem { 
    id?: number;
    applicationNumber?: string;
    vesselName?: string;
    vesselOwnerName?: string;
    vesselType?: string;
    itemCategory?: string;
    itemSubCategory?: string;
    itemName?: string;
    itemSerialNumber?: string;
    certificateNumber?: string;
    certificateStartDate?: Date | null;
    certificateEndDate?: Date | null;
    isWorthUsing?: boolean | null;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
}
