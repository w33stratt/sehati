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
    selector: 'app-view-data-teknis-tuks',
    templateUrl: './view-data-teknis-tuks.component.html',
    styleUrls: ['./view-data-teknis-tuks.component.scss'],
})
export class ViewDataTeknisTuksComponent implements OnInit {

    @Input() tuks: Tuks;

    @Input() namaPelabuhan: string;
    @Input() namaTerminal: string;
    @Input() tersusDock: TersusDock[];

    @Input() breakWaterSize: string;
    @Input() breakWaterConstruction: string;

    @Input() breakWaterCoordinates: TersusBreakWaterCoordinate[];
    
    @Input() landWorkAreas: TersusLandWorkArea[] = [];

    @Input() waterWorkAreas: TersusWaterWorkArea[] = [];

    @Input() portInterestAreas: TersusPortInterestArea[] = [];

    @Input() poolSize:string = '428.1321407283465';
    @Input() poolDepth:string = '-559.0243255975929';
    @Input() channelLength:string = '711.9449771786424';
    @Input() channelWidth:string = '854.5051680975191';
    @Input() channelDepth:string = '-952.0540978905397';
    @Input() distanceFromProject:number = 1.5975880697971312;
    @Input() otherTechnicalData:string[] = [
        "otherTechnicalData48"
      ];

    @Input() facilities: string[] = [
        "facilities48","facilities8"
      ];

    @Input() sbnpFacilities: string[] = [
        "sbnpFacilities8"
      ];

    dockInfoPairs: any[] = [];

    constructor() { }

    ngOnInit() { 

        this.namaPelabuhan = this.tuks?.port?.name || '-';
        this.namaTerminal = this.tuks?.terminal?.name || '-';
        this.tersusDock = this.tuks?.tuksDocks;
        // this.breakWaterSize = this.tuks?.breakwa || '-';
        // this.breakWaterConstruction = this.tuks?.breakWaterConstruction || '-';
        // this.breakWaterCoordinates = this.tuks?.breakWaterCoordinates;
        // this.landWorkAreas = this.tuks?.landWorkAreas;
        // this.waterWorkAreas = this.tuks?.waterWorkAreas;
        // this.portInterestAreas = this.tuks?.portInterestAreas;
    }


    // Method to track the tersusDock by its ID
    trackByTuksDockId(index: number, tuksDock: TuksDock): number {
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

