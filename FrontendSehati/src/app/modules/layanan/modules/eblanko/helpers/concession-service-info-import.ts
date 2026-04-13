import { EblankoConcessionServiceInfo } from '@app/core/models/gen/eblankoConcessionServiceInfo';
import * as XLSX from 'xlsx';

enum Worksheet {
    Concession = 'Konsesi'
}

enum BaseColumnMapper {
    No = 'No',
    JenisJasa = 'Jenis Jasa',
    PendapatanBruto = 'Pendapatan Bruto',
    NilaiKonsesi = 'Nilai Konsesi',
}

export class ConcessionServiceInfoImport {
    constructor(
        private file: File
    ){
    }

    isFileTypeValid(): boolean {
        return this.file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    }

    getWorksheet(workbook: XLSX.WorkBook): XLSX.WorkSheet {
        const sheetName = Worksheet.Concession;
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
        const excelBaseDate = new Date(Date.UTC(1900, 0, 1)); 
        const daysSinceBase = serial - 1;
        return new Date(excelBaseDate.getTime() + daysSinceBase * 24 * 60 * 60 * 1000);
    };

    mapIntoServiceInfo(row: Record<string, any>): EblankoConcessionServiceInfo {
        const columnMapper = BaseColumnMapper;

        return {
            type: row[columnMapper.JenisJasa],
            grossIncome: row[columnMapper.PendapatanBruto]?.toString().replace(/\./g, '') || '',
            unit: row[columnMapper.NilaiKonsesi]?.toString().replace(/\./g, '') || '',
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

        const results: EblankoConcessionServiceInfo[] = [];

        data.forEach((row: Record<string, any>) => {
            if(this.isValidRow(row)){
                results.push(this.mapIntoServiceInfo(row));
            }
        });

        return results;
    }
}