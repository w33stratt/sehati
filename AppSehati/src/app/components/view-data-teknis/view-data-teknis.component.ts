import { Component, Input, OnInit } from '@angular/core';
import { DockInfo } from '@app/core/models/gen/dockInfo';
import { Tersus } from '@app/core/models/gen/tersus';
import { TersusBreakWaterCoordinate } from '@app/core/models/gen/tersusBreakWaterCoordinate';
import { TersusDock } from '@app/core/models/gen/tersusDock';
import { TersusLandWorkArea } from '@app/core/models/gen/tersusLandWorkArea';
import { TersusPortInterestArea } from '@app/core/models/gen/tersusPortInterestArea';
import { TersusWaterWorkArea } from '@app/core/models/gen/tersusWaterWorkArea';
import { Tuks } from '@app/core/models/gen/tuks';
import { TuksDock } from '@app/core/models/gen/tuksDock';

// Interface Definition
interface DockInfoConfig {
    key: string;
    label: string;
    placeholder: string;
    isString: boolean;
    multiple: boolean;
    required: boolean;
    isNegative?: boolean;
}




@Component({
    selector: 'app-view-data-teknis',
    templateUrl: './view-data-teknis.component.html',
    styleUrls: ['./view-data-teknis.component.scss'],
})
export class ViewDataTeknisComponent implements OnInit {

    @Input() tersus: Tersus;
    @Input() tuks: Tuks;

    @Input() namaPelabuhan: string;
    @Input() namaTerminal: string;
    @Input() tersusDock: TersusDock[];
    @Input() tuksDock: TuksDock[];

    @Input() breakWaterSize: string;
    @Input() breakWaterConstruction: string;

    @Input() breakWaterCoordinates: TersusBreakWaterCoordinate[];
    
    @Input() landWorkAreas: TersusLandWorkArea[] = [];

    @Input() waterWorkAreas: TersusWaterWorkArea[] = [];

    @Input() portInterestAreas: TersusPortInterestArea[] = [];

    @Input() poolSize: number;
    @Input() poolDepth: number;
    @Input() channelLength: number;
    @Input() channelWidth: number;
    @Input() channelDepth: number;
    @Input() distanceFromProject:number;
    @Input() otherTechnicalData:string[];

    @Input() facilities: string[];

    @Input() sbnpFacilities: string[];

    dockInfoPairs: any[] = [];

    constructor() { }

    ngOnInit() { 

        this.namaPelabuhan = this.tersus ? this.tersus?.port?.name : this.tuks ? this.tuks?.port?.name :  '-';
        this.namaTerminal = this.tersus ? this.tersus?.terminal?.name : this.tuks ? this.tuks?.terminal?.name :  '-'; 
        this.tersusDock = this.tersus?.tersusDocks; 
        this.tuksDock = this.tuks?.tuksDocks;

        this.breakWaterSize = this.tersus?.breakWaterSize;
        this.breakWaterConstruction = this.tersus?.breakWaterConstruction;  
        this.breakWaterCoordinates = this.tersus?.breakWaterCoordinates;
        this.landWorkAreas = this.tersus?.landWorkAreas;
        this.waterWorkAreas =this.tersus?.waterWorkAreas;
        this.portInterestAreas = this.tersus?.portInterestAreas;
    
    
        this.poolSize = this.tersus ?  this.tersus?.poolSize  : this.tuks ? this.tuks?.poolSize : null;
        this.poolDepth = this.tersus ?  this.tersus?.poolDepth  : this.tuks ? this.tuks?.poolDepth : null;
        this.channelLength = this.tersus ?  this.tersus?.channelLength  : this.tuks ? this.tuks?.channelLength : null;
        this.channelWidth = this.tersus ?  this.tersus?.channelWidth  : this.tuks ? this.tuks?.channelWidth : null;
        this.channelDepth = this.tersus ?  this.tersus?.channelDepth  : this.tuks ? this.tuks?.channelDepth : null;
        this.distanceFromProject = this.tersus ?  this.tersus?.distanceFromProject  : this.tuks ? this.tuks?.distanceFromProject : null;
        this.otherTechnicalData = this.tersus ?  this.tersus?.otherTechnicalData  : this.tuks ? this.tuks?.otherTechnicalData : [];
        this.facilities = this.tersus ? this.tersus?.facilities : this.tuks ? this.tuks?.facilities : [];
        this.sbnpFacilities = this.tersus ? this.tersus.sbnpFacilities : this.tuks ? this.tuks?.sbnpFacilities : [];
    }


    // Method to track the tersusDock by its ID
    trackByTersusDockId(index: number, tersusDock: TersusDock): number {
        return tersusDock.id; // Return the unique ID for each tersusDock
    }

    // Method to track the tersusDock by its ID
    trackByTuksDockId(index: number, tuksDock: TersusDock): number {
        return tuksDock.id; // Return the unique ID for each tersusDock
    }

    // Similar method for the info objects if needed
    trackByInfoId(index: number, info: DockInfo): number {
        return info.id; // Return the unique ID for each info object
    }

    // Interface Definition

    // Function to Get Dock Configurations
    getDockInfoConfigs(): DockInfoConfig[] {
        return [
            { key: 'size', label: 'ukuran (㎡)', placeholder: '130x50', isString: true, required: true, multiple: true },
            { key: 'construction', label: 'konstruksi', placeholder: '', isString: true, required: true, multiple: true },
            { key: 'depth', label: 'kedalaman (m LWS)', placeholder: '100', isString: false, required: true, multiple: false, isNegative: true },
            { key: 'allocation', label: 'peruntukan', placeholder: '', isString: true, required: true, multiple: true },
            { key: 'max_vessel_size', label: 'ukuran kapal maksimum (DWT)', placeholder: '100', isString: false, required: true, multiple: false },
            { key: 'platform', label: 'platform', placeholder: '', isString: true, required: false, multiple: true },
            { key: 'trestle', label: 'trestle (㎡)', placeholder: '', isString: true, required: false, multiple: true },
            { key: 'breasting_dolphin', label: 'breasting dolphin (㎡)', placeholder: '', isString: true, required: false, multiple: true },
            { key: 'mooring_dolphin', label: 'mooring dolphin', placeholder: '', isString: true, required: false, multiple: true },
            { key: 'catwalk', label: 'catwalk (㎡)', placeholder: '', isString: true, required: false, multiple: true },
            { key: 'steel_bolder', label: 'steel bolder', placeholder: '', isString: true, required: false, multiple: true },
            { key: 'rubber_fender', label: 'rubber fender', placeholder: '', isString: true, required: false, multiple: true },
            { key: 'skirt_diameter', label: 'skirt diameter (m)', placeholder: '', isString: false, required: false, multiple: false },
            { key: 'chain_table_diameter', label: 'chain table diameter (m)', placeholder: '', isString: false, required: false, multiple: true },
            { key: 'jetty_head', label: 'jetty head (㎡)', placeholder: '', isString: true, required: false, multiple: true },
            { key: 'mooring_post', label: 'mooring post (㎡)', placeholder: '', isString: true, required: false, multiple: true },
            { key: 'outside_diameter', label: 'outside diameter (m)', placeholder: '', isString: false, required: false, multiple: true },
            { key: 'buoy_height', label: 'buoy height (m)', placeholder: '', isString: false, required: false, multiple: true },
            { key: 'leg_anchor_chain', label: 'leg anchor chain (inch)', placeholder: '', isString: false, required: false, multiple: true }
        ];
    }

    // Function to Get Dock Info Dictionary
    getDockInfoDict(): { [key: string]: DockInfoConfig } {
        let configs = this.getDockInfoConfigs();
        let dict: { [key: string]: DockInfoConfig } = {};

        configs.forEach(config => {
            dict[config.key] = config;
        });

        return dict;
    }

    dockInfoDict: { [key: string]: DockInfoConfig } = this.getDockInfoDict();

}

