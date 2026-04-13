import { DockCoordinate } from "@app/core/models/gen/dockCoordinate";
import { Port } from "@app/core/models/gen/port";
import { SatuanKerja } from "@app/core/models/gen/satuanKerja";
import { Tersus } from "@app/core/models/gen/tersus";
import { TersusBreakWaterCoordinate } from "@app/core/models/gen/tersusBreakWaterCoordinate";
import { TersusDocument } from "@app/core/models/gen/tersusDocument";
import { TersusDocumentType } from "@app/core/models/gen/tersusDocumentType";
import { TersusLandWorkArea } from "@app/core/models/gen/tersusLandWorkArea";
import { TersusPortInterestArea } from "@app/core/models/gen/tersusPortInterestArea";
import { TersusWaterWorkArea } from "@app/core/models/gen/tersusWaterWorkArea";
import { getMockDataNavigationDistrict, getMockDataPort, getMockDataPortAuthority, getMockDataRegion } from "./mock-data-common";
import { Company } from "@app/core/models/gen/company";

export function getMockDataDockCoordinate(): DockCoordinate {
  return {
    "id": 0,
    "fkDockId": 0,
    "latitudeDegree": Math.floor(Math.random() * 90),
    "latitudeMinute": Math.floor(Math.random() * 60),
    "latitudeSecond": Math.floor(Math.random() * 60),
    "longitudeDegree": Math.floor(Math.random() * 180),
    "longitudeMinute": Math.floor(Math.random() * 60),
    "longitudeSecond": Math.floor(Math.random() * 60)
  }
}

export function getMockDataDockCoordinates(iteration: number = 100): DockCoordinate[] {
  let result = [];
  for (let i = 0; i < iteration; i++) {
    result.push(getMockDataDockCoordinate());
  }
  return result;
}

function getMockDataArea(): TersusLandWorkArea | TersusWaterWorkArea | TersusPortInterestArea | TersusBreakWaterCoordinate {
  return {
    "id": 0,
    "fkTersusId": 0,
    "latitudeDegree": Math.floor(Math.random() * 90),
    "latitudeMinute": Math.floor(Math.random() * 60),
    "latitudeSecond": Math.floor(Math.random() * 60),
    "longitudeDegree": Math.floor(Math.random() * 180),
    "longitudeMinute": Math.floor(Math.random() * 60),
    "longitudeSecond": Math.floor(Math.random() * 60)
  }
}

function getMockDataAreas(iteration: number = 100): TersusLandWorkArea[] | TersusWaterWorkArea[] | TersusPortInterestArea[] | TersusBreakWaterCoordinate[] {
  let result = [];
  for (let i = 0; i < iteration; i++) {
    result.push(getMockDataArea());
  }
  return result;
}

export function getMockDataTersus(version: string, company: Company = null): Tersus {
  let region = getMockDataRegion();
  let port = getMockDataPort();
  let portAuthority = getMockDataPortAuthority();
  let navigationDistrict = getMockDataNavigationDistrict();

  return {
    "id": 0,
    "poolSize": Math.random() * 1000,
    "poolDepth": Math.random() * 1000,
    "channelLength": Math.random() * 1000,
    "channelWidth": Math.random() * 1000,
    "channelDepth": Math.random() * 1000,
    "distanceFromProject": Math.random() * 10,
    "breakWaterSize": "150x30 m2",
    "breakWaterConstruction": "Beton" + version,
    "otherTechnicalData": ["otherTechnicalData" + version],
    "distanceToPort": Math.random() * 10,
    "westBorder": "westBorder" + version,
    "eastBorder": "eastBorder" + version,
    "northBorder": "northBorder" + version,
    "southBorder": "southBorder" + version,
    "nearestSimilarCommodityTersusCompany": "nearestSimilarCommodityTersusCompany" + version,
    "nearestSimilarCommodityTersusDistance": Math.random() * 10,
    "nearestPublicInterestTersusCompany": "nearestPublicInterestTersusCompany" + version,
    "nearestPublicInterestTersusDistance": Math.random() * 10,
    "facilities": ["facilities" + version],
    "sbnpFacilities": ["Menara Suar" + version],
    "address": "address" + version,    
    "projectAddress": "project address" + version,
    "fkRegionId": region.id,
    "fkProjectRegionId": region.id,
    "fkPortId": port.id,
    "fkPortAuthorityId": portAuthority.id,
    "fkNavigationDistrictId": navigationDistrict.id,
    "fkCompanyId": company.id,
    "company": company,
    "fkOwnerId": company.id,
    "owner": company,
    "port": port,
    "region": region,
    "projectRegion": region,
    "portAuthority": portAuthority,
    "navigationDistrict": navigationDistrict,
    "tersusDocks": [
      {
        "id": 0,
        "fkTersusId": 0,
        "dock": {
          "id": 0,
          "name": "TEST DOCK " + version,
          "description": "description" + version,
          "fkTypeId": 1,
          "type": { id: 1, name: "Jetty" },
          "dockCoordinates": getMockDataDockCoordinates(4),
          "infos": [
            {
              "id": 0,
              "key": "size",
              "stringValue": "50x50",
              "isString": true,
              "fkDockId": 0
            },
            {
              "id": 0,
              "key": "depth",
              "numberValue": 500,
              "isString": false,
              "fkDockId": 0
            },
            {
              "id": 0,
              "key": "allocation",
              "stringValue": "Untuk kongkow",
              "isString": true,
              "fkDockId": 0
            },
            {
              "id": 0,
              "key": "construction",
              "stringValue": "Beton",
              "isString": true,
              "fkDockId": 0
            },
            {
              "id": 0,
              "key": "max_vessel_size",
              "numberValue": 50,
              "isString": false,
              "fkDockId": 0
            }
          ]
        },
        "fkDockId": 0
      }
    ],
    "landWorkAreas": getMockDataAreas(4),
    "waterWorkAreas": getMockDataAreas(4),
    "portInterestAreas": getMockDataAreas(4),
    "breakWaterCoordinates": getMockDataAreas(4),
    "documents": getMockDataTersusDocument(version),
  }
}

export function getMockDataTersusDocument(version: string): TersusDocument[] {
  return [
    {
      "id": 0,
      "number": "number" + version,
      "date": new Date(),
      "expiredDate": new Date(),
      "issuer": "issuer" + version,
      "description": "Dokumen Lingkungan Hidup " + version,
      "type": TersusDocumentType.DokumenLingkunganHidup,
      "fkEntityId": 0,
      "fkUploadId": 1
    },
    {
      "id": 0,
      "number": "number" + version,
      "date": new Date(),
      "expiredDate": new Date(),
      "issuer": "issuer" + version,
      "description": "Dokumen Izin Sebelumnya " + version,
      "type": TersusDocumentType.IzinSebelumnya,
      "fkEntityId": 0,
      "fkUploadId": 2
    },
    {
      "id": 0,
      "number": "number" + version,
      "date": new Date(),
      "expiredDate": new Date(),
      "issuer": "issuer" + version,
      "description": "Surat Izin Usaha " + version,
      "type": TersusDocumentType.IzinUsaha,
      "fkEntityId": 0,
      "fkUploadId": 3,
    },
    {
      "id": 0,
      "number": "number" + version,
      "date": new Date(),
      "expiredDate": new Date(),
      "issuer": "issuer" + version,
      "description": "NIB Resiko " + version,
      "type": TersusDocumentType.NibBerbasisResiko,
      "fkEntityId": 0,
      "fkUploadId": 4
    },
    {
      "id": 0,
      "number": "number" + version,
      "date": new Date(),
      "expiredDate": new Date(),
      "issuer": "issuer" + version,
      "description": "Dokumen Bukti Penguasaan Tanah " + version,
      "type": TersusDocumentType.DokumenHakTanah,
      "fkEntityId": 0,
      "fkUploadId": 5,
    },
  ]
}