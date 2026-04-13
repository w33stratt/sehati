import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { Company } from "@app/core/models/gen/company";

@Component({
  selector: "app-company-description",
  templateUrl: "./company-description.component.html",
  styleUrls: ["./company-description.component.less"],
})
export class CompanyDescriptionComponent implements OnInit, OnDestroy {
  @Input() company: Company;

  constructor() {}

  ngOnInit(): void {
  }

  ngOnDestroy(): void {      
  }
}