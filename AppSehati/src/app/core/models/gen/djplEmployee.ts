

export interface DjplEmployee { 
    id?: string;
    nip?: string;
    nik?: string;
    birthDate?: Date;
    birthPlace?: string;
    name?: string;
    gender?: string;
    employeeCard?: string;
    telephoneNumber?: string;
    email?: string;
    photo?: string;
    lastEducation?: string;
    cpnsStartDate?: Date;
    pnsStartDate?: Date;
    unit?: string;
    unitCode?: string;
    oldUnitCode?: string;
    office?: string;
    officeCode?: string;
    oldOfficeCode?: string;
    satkerCode?: string;
    groupStartDate?: Date;
    group?: string;
    rank?: string;
    structuralPosition?: string;
    structuralPositionStartDate?: Date;
    functionalPosition?: string;
    functionalPositionStartDate?: Date;
    functionalPositionName?: string;
    functionalPositionClass?: number | null;
    functionalPositionCode?: string;
    echelonCode?: string;
    echelon?: string;
    positionCode?: string;
    positionType?: string;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
}
