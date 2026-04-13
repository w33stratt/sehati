import { PassengerVesselVoyage } from '@app/core/models/gen/passengerVesselVoyage';
import { PassengerVesselVoyageRouteType } from '@app/core/models/gen/passengerVesselVoyageRouteType';
import { PassengerVesselVoyageTransit } from '@app/core/models/gen/passengerVesselVoyageTransit';
import * as XLSX from 'xlsx';

enum Worksheet {
    PassengerVesselVoyage = 'jadwal_kapal'
}

enum BaseColumnMapper {
    NIB = 'NIB Pemilik kapal',
    VesselName = 'Nama Kapal',
    VesselCallSign = 'Call Sign',
    VesselGrossTonnage = 'Gross Tonage (GT)',
    VesselPassengerCapacity = 'Kapasitas Penumpang (Org)',
    RouteNumber = 'Trayek',
    RouteType = 'Jenis Trayek\n(DOMESTIK/INTERNASIONAL)',
    EstimatedArrivalDate = 'Waktu Kedatangan (WIB)\n{yyyy-mm-dd hh:mm}',
    EstimatedDepartureDate = 'Waktu Keberangkatan (WIB)\n{yyyy-mm-dd hh:mm}',
    PortOrigin = 'Kode Pelabuhan Asal',
    PortDestination = 'Kode Pelabuhan Tujuan',

    Transit_1_Pelabuhan = 'Transit 1',
    Transit_1_ArrivalDate = '__EMPTY',
    Transit_1_DepattureDate = '__EMPTY_1',

    Transit_2_Pelabuhan = 'Transit 2',
    Transit_2_ArrivalDate = '__EMPTY_2',
    Transit_2_DepattureDate = '__EMPTY_3',

    Transit_3_Pelabuhan = 'Transit 3',
    Transit_3_ArrivalDate = '__EMPTY_4',
    Transit_3_DepattureDate = '__EMPTY_5',

    Transit_4_Pelabuhan = 'Transit 4',
    Transit_4_ArrivalDate = '__EMPTY_6',
    Transit_4_DepattureDate = '__EMPTY_7',

    Transit_5_Pelabuhan = 'Transit 5',
    Transit_5_ArrivalDate = '__EMPTY_8',
    Transit_5_DepattureDate = '__EMPTY_9',

    Transit_6_Pelabuhan = 'Transit 6',
    Transit_6_ArrivalDate = '__EMPTY_10',
    Transit_6_DepattureDate = '__EMPTY_11',

    Transit_7_Pelabuhan = 'Transit 7',
    Transit_7_ArrivalDate = '__EMPTY_12',
    Transit_7_DepattureDate = '__EMPTY_13',

    Transit_8_Pelabuhan = 'Transit 8',
    Transit_8_ArrivalDate = '__EMPTY_14',
    Transit_8_DepattureDate = '__EMPTY_15',

    Transit_9_Pelabuhan = 'Transit 9',
    Transit_9_ArrivalDate = '__EMPTY_16',
    Transit_9_DepattureDate = '__EMPTY_17',

    Transit_10_Pelabuhan = 'Transit 10',
    Transit_10_ArrivalDate = '__EMPTY_18',
    Transit_10_DepattureDate = '__EMPTY_19',
}

export class PassengerVesselVoyageImport {

    constructor(
        private file: File
    ) {
    }

    isFileTypeValid(): boolean {
        return this.file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    }

    getWorksheet(workbook: XLSX.WorkBook): XLSX.WorkSheet {
        const sheetName = Worksheet.PassengerVesselVoyage;
        return workbook.Sheets[sheetName];
    }

    convertToBuffer(): Promise<ArrayBuffer> {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                resolve(reader.result as ArrayBuffer);
            };
            reader.readAsArrayBuffer(this.file);
        });
    }

    convertToJson(worksheet: XLSX.WorkSheet): any[] {
        return XLSX.utils.sheet_to_json(worksheet);
    }

    excelSerialToDatePrecision(serial: number): Date {
        if (!serial) return null;

        if (isNaN(serial)){
            return this.parseCustomDateFormat(String(serial));
        }

        // Use SheetJS SSF (Spreadsheet Format) utility to parse the serial number
        const parsedDate = XLSX.SSF.parse_date_code(serial);

        if (!parsedDate) {
            throw new Error(`Tanggal ${serial} tidak valid`);
        }

        // Format the parsed date into a string: DD/MM/YYYY HH:mm:ss
        const day = parsedDate.d.toString().padStart(2, '0');
        const month = parsedDate.m.toString().padStart(2, '0'); // Months are already 1-indexed
        const year = parsedDate.y;
        const hours = parsedDate.H.toString().padStart(2, '0');
        const minutes = parsedDate.M.toString().padStart(2, '0');
        const seconds = parsedDate.S.toString().padStart(2, '0');

        return new Date(`${year}-${month}-${day} ${hours}:${minutes}:${seconds}`);
    }

    parseCustomDateFormat(dateString: string): Date | null {
        // Define the regex pattern for the format MM/DD/YYYY H:mm:ss TZ
        const regex = /^(\d{2})\/(\d{2})\/(\d{4}) (\d{1,2}):(\d{2}):(\d{2}) ([A-Z]{3})$/;
      
        const match = dateString.match(regex);
      
        if (!match) {
          // If the format does not match, return null
          return null;
        }
      
        const [, month, day, year, hour, minute, second, timezone] = match;
      
        // Convert matched parts to numbers
        const monthNum = parseInt(month, 10) - 1; // Month in Date is 0-indexed
        const dayNum = parseInt(day, 10);
        const yearNum = parseInt(year, 10);
        const hourNum = parseInt(hour, 10);
        const minuteNum = parseInt(minute, 10);
        const secondNum = parseInt(second, 10);
      
        // Create a Date object (ignoring timezone for simplicity)
        const date = new Date(yearNum, monthNum, dayNum, hourNum, minuteNum, secondNum);
      
        // Note: JavaScript's Date does not handle custom timezones like "WIB" natively.
        // WIB (Western Indonesia Time) is UTC+7.
        if (timezone === "WIB") {
          date.setHours(date.getHours() - 7); // Adjust for WIB timezone
        } else {
          // Handle other timezones here if needed
          return null;
        }
      
        return date;
      }

    populateTransits(row: Record<string, any>): PassengerVesselVoyageTransit[] {
        const columnMapper = BaseColumnMapper;
        const transits: PassengerVesselVoyageTransit[] = [];

        for (let i = 1; i <= 10; i++) {
            const pelabuhan = row[columnMapper[`Transit_${i}_Pelabuhan`]];
            const kedatangan = this.excelSerialToDatePrecision(row[columnMapper[`Transit_${i}_ArrivalDate`]]);
            const keberangkatan = this.excelSerialToDatePrecision(row[columnMapper[`Transit_${i}_DepattureDate`]]);

            if (pelabuhan && kedatangan && keberangkatan) {
                const transit: PassengerVesselVoyageTransit = {
                    fkPortId: pelabuhan,
                    estimatedArrivalDate: kedatangan,
                    estimatedDepartureDate: keberangkatan,
                    order: i
                };
                transits.push(transit);
            }
        }

        return transits;
    }

    mapIntoServiceInfo(row: Record<string, any>): PassengerVesselVoyage {
        const columnMapper = BaseColumnMapper;

        return {
            fkOwnerId: row[columnMapper.NIB],
            vesselName: row[columnMapper.VesselName],
            vesselCallSign: row[columnMapper.VesselCallSign],
            routeNumber: row[columnMapper.RouteNumber],
            routeType: row[columnMapper.RouteType] === "DOMESTIK" ? PassengerVesselVoyageRouteType.Domestik : row[columnMapper.RouteType] === "INTERNASIONAL" ? PassengerVesselVoyageRouteType.Internasional : null,
            estimatedArrivalDate: this.excelSerialToDatePrecision(row[columnMapper.EstimatedArrivalDate]),
            estimatedDepartureDate: this.excelSerialToDatePrecision(row[columnMapper.EstimatedDepartureDate]),
            vesselGrossTonnage: row[columnMapper.VesselGrossTonnage],
            vesselPassengerCapacity: row[columnMapper.VesselPassengerCapacity],
            fkPortOfOriginId: row[columnMapper.PortOrigin],
            fkPortOfDestinationId: row[columnMapper.PortDestination],
            transits: this.populateTransits(row)
        };

    }

    async import() {
        const bufferData = await this.convertToBuffer();
        const workbook = XLSX.read(bufferData);
        const worksheet = this.getWorksheet(workbook);

        if (!worksheet) {
            throw new Error('Sheet tidak ditemukan');
        }

        const data = this.convertToJson(worksheet);

        const results: PassengerVesselVoyage[] = [];

        data.forEach((row: Record<string, any>, index: number) => {
            if (index > 0) {
                results.push(this.mapIntoServiceInfo(row));
            }
        });

        return results;
    }
}