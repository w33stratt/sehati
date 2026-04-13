

export interface DjplStateVessel { 
    id?: number;
    vesselId?: string;
    fkVesselId?: string;
    vesselName?: string;
    number?: string;
    satuanKerjaId?: string;
    satuanKerjaCode?: string;
    satuanKerjaName?: string;
    vesselClassifications?: string;
    vesselFuelName?: string;
    year?: string;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
}
