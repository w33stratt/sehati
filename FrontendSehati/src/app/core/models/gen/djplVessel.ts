

export interface DjplVessel { 
    id?: string;
    registrationNumber?: string;
    name?: string;
    nationalityFlag?: string;
    ownerName?: string;
    type?: string;
    category?: string;
    passengerCapacity?: number | null;
    grossTonnage?: number | null;
    netTonnage?: number | null;
    length?: number | null;
    beam?: number | null;
    propulsion?: string;
    material?: string;
    selarSign?: string;
    registrationPlace?: string;
    imoNumber?: string;
    callSign?: string;
    mmsiNumber?: string;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
}
