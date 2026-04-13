import { Injectable, ElementRef } from '@angular/core';
import { delete_cols, format_column } from '../helpers/xlsx';
import * as XLSX from 'xlsx';

const EXCEL_EXTENSION = '.xlsx';

@Injectable()
export class ExcelService {
    constructor() { }

    public exportTableToExcel(element: ElementRef, fileName: string, removeCols: number[] = [], formatCols: any[] = []): void {
        const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(element.nativeElement, { raw: true });
        const workbook: XLSX.WorkBook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, ws, 'Sheet1');
        formatCols.forEach(format => { format_column(ws, format['col'], format['fmt']); });
        removeCols.forEach(col => { delete_cols(ws, col, 1) })
        XLSX.writeFile(workbook, `${fileName}${EXCEL_EXTENSION}`);
    }

    public exportObjectToExcel(model: any[], fileName: string, showCols: string[] = [], removeCols: string[] = [], merges: any[] = []): void {
        const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(model, { header: showCols });
        const workbook: XLSX.WorkBook = XLSX.utils.book_new();
        removeCols.forEach(col => { delete_cols(ws, col, 1) });
        ws['!merges'] = merges;
        XLSX.utils.book_append_sheet(workbook, ws, 'Sheet1');
        XLSX.writeFile(workbook, `${fileName}${EXCEL_EXTENSION}`);
    }
}

