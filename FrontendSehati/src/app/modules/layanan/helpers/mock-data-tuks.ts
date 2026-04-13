import { DockCoordinate } from "@app/core/models/gen/dockCoordinate";
import { Port } from "@app/core/models/gen/port";
import { SatuanKerja } from "@app/core/models/gen/satuanKerja";
import { Tuks } from "@app/core/models/gen/tuks";
import { TuksDocument } from "@app/core/models/gen/tuksDocument";
import { TuksDocumentType } from "@app/core/models/gen/tuksDocumentType";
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

export function getMockDataTuks(version: string, company: Company = null): Tuks {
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
    "otherTechnicalData": ["otherTechnicalData" + version],
    "distanceToPort": Math.random() * 10,
    "westBorder": "westBorder" + version,
    "eastBorder": "eastBorder" + version,
    "northBorder": "northBorder" + version,
    "southBorder": "southBorder" + version,
    "nearestSimilarCommodityTuksCompany": "nearestSimilarCommodityTuksCompany" + version,
    "nearestSimilarCommodityTuksDistance": Math.random() * 10,
    "nearestPublicInterestTuksCompany": "nearestPublicInterestTuksCompany" + version,
    "nearestPublicInterestTuksDistance": Math.random() * 10,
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
    "tuksDocks": [
      {
        "id": 0,
        "fkTuksId": 0,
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
    "documents": getMockDataTuksDocument(version),
  }
}

export function getMockDataTuksDocument(version: string): TuksDocument[] {
  return [
    {
      "id": 0,
      "number": "number" + version,
      "date": new Date(),
      "expiredDate": new Date(),
      "issuer": "issuer" + version,
      "description": "Dokumen Lingkungan Hidup " + version,
      "type": TuksDocumentType.DokumenLingkunganHidup,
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
      "type": TuksDocumentType.IzinSebelumnya,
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
      "type": TuksDocumentType.IzinUsaha,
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
      "type": TuksDocumentType.NibBerbasisResiko,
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
      "type": TuksDocumentType.DokumenHakTanah,
      "fkEntityId": 0,
      "fkUploadId": 5,
    },
  ]
}