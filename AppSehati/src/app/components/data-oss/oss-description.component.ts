import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { Region } from "@app/core/models/gen/region";
import { RegionService } from "@app/core/services/sehati/region.service";

@Component({
  selector: 'app-oss-description',
  templateUrl: './oss-description.component.html',
  styleUrls: ['./oss-description.component.scss'],
})
export class OssDescriptionComponent implements OnInit, OnDestroy, OnChanges {
  @Input() entity: ILayananOss;

  projectRegion: Region;
  
  constructor(
    private regionService: RegionService
  ) { }

  ngOnInit(): void {
  }

  ngOnDestroy(): void {      
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.entity && changes.entity.currentValue) {
      let entity: ILayananOss = changes.entity.currentValue;
      entity.ossProjectRegionId && this.fetchProjectRegion(entity.ossProjectRegionId);
    }
  }

  fetchProjectRegion(id: string): void {
    this.regionService
      .getAsync(id, { queryType: 'complete' })
      .subscribe((region) => {
        this.projectRegion = region;
      })
  }
}
