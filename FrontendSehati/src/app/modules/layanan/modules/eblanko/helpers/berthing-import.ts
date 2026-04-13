import { EblankoBerthingContributionDestinationType } from '@app/core/models/gen/eblankoBerthingContributionDestinationType';
import { EblankoBerthingContributionServiceInfo } from '@app/core/models/gen/eblankoBerthingContributionServiceInfo';
import { EblankoBerthingSubCategory } from '@app/core/models/gen/eblankoBerthingSubCategory';
import * as XLSX from 'xlsx';

enum Worksheet {
    PANDU = 'Kapal Pandu',
    TUNDA = 'Kapal Tunda'
}

enum BaseColumnMapper {
    No = 'No',
    NamaKapalPandu = 'Nama Kapal Pandu',
    NamaKapal = 'Nama Kapal',
    NoInvoice = 'No Invoice',
    NoPKK = 'No PKK',
    WaktuMasuk = 'Waktu Masuk',
    WaktuKeluar = 'Waktu Keluar',
    Jumlah = 'Jumlah',
    Agen = 'Agen',
    LOA = 'LOA',
    GT = 'GT',
    Negara = 'Negara',
    DomesticOrExport = 'Domestic/Export',
    BiayaPandu = 'Biaya Pandu',
    FivePercentBiayaPandu = '5% Biaya Pandu',
}

enum GuideColumnMapper { 
    NamaKapal = 'Nama Kapal Pandu',
    Biaya = 'Biaya Pandu',
    FivePercentBiaya = '5% Biaya Pandu',
}

enum PostponeColumnMapper { 
    NamaKapal = 'Nama Kapal Tunda',
    Biaya = 'Biaya Tunda',
    FivePercentBiaya = '5% Biaya Tunda',
}

export class BerthingImport {
    constructor(
        private subCategory: EblankoBerthingSubCategory,
        private file: File
    ){
    }

    isFileTypeValid(): boolean {
        return this.file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    }

    getWorksheet(workbook: XLSX.WorkBook): XLSX.WorkSheet {
        const sheetName = this.subCategory === EblankoBerthingSubCategory.Pandu ? Worksheet.PANDU : Worksheet.TUNDA;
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

    // only process row that has { "No" : "any_number" }
    isValidRow(row: Record<string, any>): boolean {
        return row['No'] !== undefined && !isNaN(row['No']);
    }

    excelSerialToDate(serial: number): Date {
        if (!serial) return null;
        
        const parsedDate = XLSX.SSF.parse_date_code(serial);
                
        if (!parsedDate) {
            throw new Error(`Tanggal ${serial} tidak valid`);
        }
            
        const day = parsedDate.d.toString().padStart(2, '0');
        const month = parsedDate.m.toString().padStart(2, '0');
        const year = parsedDate.y;
        const hours = parsedDate.H.toString().padStart(2, '0');
        const minutes = parsedDate.M.toString().padStart(2, '0');
        const seconds = parsedDate.S.toString().padStart(2, '0');
                
        return new Date(`${year}-${month}-${day} ${hours}:${minutes}:${seconds}`);
    };


    mapIntoServiceInfo(row: Record<string, any>): EblankoBerthingContributionServiceInfo {
        const columnMapper = this.subCategory === EblankoBerthingSubCategory.Pandu ? GuideColumnMapper : PostponeColumnMapper;

        return {
            vesselName: row[columnMapper.NamaKapal],
            shipName: row[BaseColumnMapper.NamaKapal],
            noInvoice: row[BaseColumnMapper.NoInvoice],
            noPKK: row[BaseColumnMapper.NoPKK],
            entryTime: this.excelSerialToDate(row[BaseColumnMapper.WaktuMasuk]),
            exitTime: this.excelSerialToDate(row[BaseColumnMapper.WaktuKeluar]),
            totalManeuver: row[BaseColumnMapper.Jumlah],
            agent: row[BaseColumnMapper.Agen],
            lengthOverall: row[BaseColumnMapper.LOA],
            grossTonnage: row[BaseColumnMapper.GT],
            country: row[BaseColumnMapper.Negara],
            destinationType: row[BaseColumnMapper.DomesticOrExport] === 'Domestic' ? EblankoBerthingContributionDestinationType.Domestic : EblankoBerthingContributionDestinationType.Export,
            fee: row[columnMapper.Biaya],
            fivePercentFee: row[columnMapper.FivePercentBiaya],
        };
    }

    async import(){
        const bufferData = await this.convertToBuffer();
        const workbook = XLSX.read(bufferData);
        const worksheet = this.getWorksheet(workbook);

        if(!worksheet){
            throw new Error('Sheet tidak ditemukan');
        }

        const data = this.convertToJson(worksheet);

        const results: EblankoBerthingContributionServiceInfo[] = [];

        data.forEach((row: Record<string, any>) => {
            if(this.isValidRow(row)){
                results.push(this.mapIntoServiceInfo(row));
            }
        });

        return results;
    }
}