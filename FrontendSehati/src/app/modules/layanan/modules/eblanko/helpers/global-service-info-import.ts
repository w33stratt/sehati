import { EblankoGlobalServiceInfo } from '@app/core/models/gen/eblankoGlobalServiceInfo';
import { EblankoBerthingSubCategory } from '@app/core/models/gen/eblankoBerthingSubCategory';
import * as XLSX from 'xlsx';

enum Worksheet {
    PARKIR = 'Parkir'
}

enum BaseColumnMapper {
    No = 'No',
    JenisKendaraan = 'Jenis Kendaraan',
    NomorKarcis = 'Nomor Karcis',
    Golongan = 'Golongan\n(I, II, III, IV, V, VI)',
    WaktuMasuk = 'Waktu Masuk',
    WaktuKeluar = 'Waktu Keluar',
    BiayaParkir = 'Biaya Parkir',
    LimaPersenBiayaParkir = '5% Biaya Parkir',
}

export class GlobalSErviceInfoImport {
    constructor(
        private file: File
    ){
    }

    isFileTypeValid(): boolean {
        return this.file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    }

    getWorksheet(workbook: XLSX.WorkBook): XLSX.WorkSheet {
        const sheetName = Worksheet.PARKIR;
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

    mapIntoServiceInfo(row: Record<string, any>): EblankoGlobalServiceInfo {
        const columnMapper = BaseColumnMapper;

        return {
            vehicleType: row[columnMapper.JenisKendaraan],
            ticketNumber: row[columnMapper.NomorKarcis],
            category: row[columnMapper.Golongan],
            entryTime: this.excelSerialToDate(row[columnMapper.WaktuMasuk]),
            exitTime: this.excelSerialToDate(row[columnMapper.WaktuKeluar]),
            parkingFee: row[columnMapper.BiayaParkir],
            fivePercentParkingFee: row[columnMapper.LimaPersenBiayaParkir],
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

        const results: EblankoGlobalServiceInfo[] = [];

        data.forEach((row: Record<string, any>) => {
            if(this.isValidRow(row)){
                results.push(this.mapIntoServiceInfo(row));
            }
        });

        return results;
    }
}