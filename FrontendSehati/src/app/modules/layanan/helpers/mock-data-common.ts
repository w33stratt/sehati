import { Company } from "@app/core/models/gen/company"
import { Port } from "@app/core/models/gen/port"
import { Region } from "@app/core/models/gen/region"
import { SatuanKerja } from "@app/core/models/gen/satuanKerja"

export function getMockDataCompany(): Company {
  return {
    "id": "9120309310613",
    "nib": "9120309310613",
    "name": "PERTAMINA PATRA NIAGA",
    "npwp": "010611572051000",
    "nibStatus": 1,
    "nibDate": new Date("2019-03-01T00:00:00Z"),
    "phoneNumber": "-",
    "email": "-",
    "address": "GD.WISMA TUGU II, LT.2, JL.HR.RASUNA SAID KAV.C 7-9",
    "businessType": 1,
    "region": {
      "name": "KOTA ADM. JAKARTA SELATAN",
      "type": 2,
      "isKelurahan": false,
      "parent": {
        "name": "DKI JAKARTA",
        "type": 1,
        "isKelurahan": false,
        "parent": {
          "name": "NASIONAL",
          "type": 0,
          "isKelurahan": false,
          "parent": null,
          "fkParentId": null,
          "id": "0",
          "createdBy": null,
          "updatedBy": null
        },
        "fkParentId": "0",
        "id": "31",
        "createdBy": null,
        "updatedBy": null
      },
      "fkParentId": "31",
      "id": "31.74",
      "createdBy": null,
      "updatedBy": null
    },
    "fkRegionId": "31.74"
  }
}

export function getMockDataRegion(): Region {
  return {
    "name": "PONDOK KELAPA",
    "type": 4,
    "isKelurahan": true,
    "parent": {
      "name": "DUREN SAWIT",
      "type": 3,
      "isKelurahan": false,
      "parent": {
        "name": "KOTA ADM. JAKARTA TIMUR",
        "type": 2,
        "isKelurahan": false,
        "parent": {
          "name": "DKI JAKARTA",
          "type": 1,
          "isKelurahan": false,
          "parent": null,
          "fkParentId": "0",
          "id": "31",
          "createdBy": null,
          "updatedBy": null
        },
        "fkParentId": "31",
        "id": "31.75",
        "createdBy": null,
        "updatedBy": null
      },
      "fkParentId": "31.75",
      "id": "31.75.07",
      "createdBy": null,
      "updatedBy": null
    },
    "fkParentId": "31.75.07",
    "id": "31.75.07.1004",
    "createdBy": null,
    "updatedBy": null
  }
}

export function getMockDataPort(): Port {
  return {
    "id": "JKT",
    "code": "JKT",
    "name": "Tanjung Priok",
    "isWilker": null,
    "isActive": true,
    "version": "0",
    "deletedAt": null,
    "satuanKerja": null,
    "fkSatuanKerjaId": null,
    "region": {
      "name": "KOTA ADM. JAKARTA UTARA",
      "type": 2,
      "isKelurahan": false,
      "parent": {
        "name": "DKI JAKARTA",
        "type": 1,
        "isKelurahan": false,
        "parent": null,
        "fkParentId": "0",
        "id": "31",
      },
      "fkParentId": "31",
      "id": "31.72",
    },
    "fkRegionId": "31.72"
  }
}

export function getMockDataPortAuthority(): SatuanKerja {
  return {
    "id": "413422.1523",
    "code": "413422",
    "name": "KANTOR KESYAHBANDARAN DAN OTORITAS PELABUHAN UTAMA TANJUNG  PRIOK",
    "type": null,
    "classification": "UTAMA",
    "category": "KANTOR KESYAHBANDARAN DAN OTORITAS PELABUHAN",
    "uptName": "TANJUNG  PRIOK",
    "isActive": true,
    "version": "1523",
    "deletedAt": null,
    "region": null,
    "fkRegionId": "31"
  }
}

export function getMockDataNavigationDistrict(): SatuanKerja {
  return {
    "id": "412801.1922",
    "code": "412801",
    "name": "DISTRIK NAVIGASI KELAS I TANJUNGPRIOK TIPE B",
    "type": "Tipe B",
    "classification": "KELAS I",
    "category": "DISTRIK NAVIGASI",
    "uptName": "TANJUNGPRIOK",
    "isActive": true,
    "version": "1922",
    "deletedAt": null,
    "region": null,
    "fkRegionId": "31"
  }
}