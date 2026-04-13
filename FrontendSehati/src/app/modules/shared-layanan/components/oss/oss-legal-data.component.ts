import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { InquiryNibLegalResponseDto } from "@app/core/models/gen/inquiryNibLegalResponseDto";

@Component({
  selector: "app-oss-legal-data",
  templateUrl: "./oss-legal-data.component.html",
  styleUrls: ["./oss-legal-data.component.less"],
})
export class OssLegalDataComponent implements OnInit, OnDestroy {
  @Input() entity: InquiryNibLegalResponseDto;

  constructor() {}

  ngOnInit(): void {
  }

  ngOnDestroy(): void {      
  }
}