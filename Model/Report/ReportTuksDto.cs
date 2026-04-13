using Newtonsoft.Json;
using System;
using System.Collections.Generic;

namespace Model.Report
{
    public class ReportTuksDto
    {
        [JsonProperty("id")]
        public long Id { get; set; }

        [JsonProperty("number")]
        public string Number { get; set; }

        [JsonProperty("permitNumber")]
        public string PermitNumber { get; set; }

        [JsonProperty("permitDate")]
        public DateTime? PermitDate { get; set; }

        [JsonProperty("layananType")]
        public LayananType LayananType { get; set; }

        [JsonProperty("company")]
		public ReportCompanyDto Company { get; set; }
        
        [JsonProperty("poolSize")]
        public decimal PoolSize { get; set; }

        [JsonProperty("poolDepth")]
        public decimal PoolDepth { get; set; }

        [JsonProperty("channelLength")]
        public decimal ChannelLength { get; set; }

        [JsonProperty("channelWidth")]
        public decimal ChannelWidth { get; set; }

        [JsonProperty("channelDepth")]
        public decimal ChannelDepth { get; set; }

        [JsonProperty("otherTechnicalData")]
        public List<string> OtherTechnicalData { get; set; }

        [JsonProperty("distanceToPort")]
        public decimal DistanceToPort { get; set; }

        [JsonProperty("westBorder")]
        public string WestBorder { get; set; }

        [JsonProperty("eastBorder")]
        public string EastBorder { get; set; }

        [JsonProperty("northBorder")]
        public string NorthBorder { get; set; }

        [JsonProperty("southBorder")]
        public string SouthBorder { get; set; }

        [JsonProperty("nearestSimilarCommodityTuksCompany")]
        public string NearestSimilarCommodityTuksCompany { get; set; }

        [JsonProperty("nearestSimilarCommodityTuksDistance")]
        public decimal NearestSimilarCommodityTuksDistance { get; set; }

        [JsonProperty("nearestPublicInterestTuksCompany")]
        public string NearestPublicInterestTuksCompany { get; set; }

        [JsonProperty("nearestPublicInterestTuksDistance")]
        public decimal NearestPublicInterestTuksDistance { get; set; }

        [JsonProperty("facilities")]
        public List<string> Facilities { get; set; }

        [JsonProperty("sbnpFacilities")]
        public List<string> SbnpFacilities { get; set; }

        [JsonProperty("projectAddress")]
        public string ProjectAddress { get; set; }

        [JsonProperty("distanceFromProject")]
        public decimal DistanceFromProject { get; set; }

        [JsonProperty("projectRegion")]
        public ReportRegionDto ProjectRegion { get; set; }

        [JsonProperty("fkProjectRegionId")]
        public string FkProjectRegionId { get; set; }

        [JsonProperty("address")]
        public string Address { get; set; }

        [JsonProperty("region")]
        public ReportRegionDto Region { get; set; }

        [JsonProperty("fkRegionId")]
        public string FkRegionId { get; set; }

        [JsonProperty("port")]
        public ReportPortDto Port { get; set; }

        [JsonProperty("terminal")]
        public ReportTerminalDto Terminal { get; set; }

        [JsonProperty("portAuthority")]
        public ReportSatuanKerjaDto PortAuthority { get; set; }

        [JsonProperty("navigationDistrict")]
        public ReportSatuanKerjaDto NavigationDistrict { get; set; }

        [JsonProperty("docks")]
        public List<ReportDockDto> Docks { get; set; }

        [JsonProperty("kblis")]
        public List<ReportKbliDto> Kblis { get; set; }

        [JsonProperty("breakWaterSize")]
        public string BreakWaterSize { get; set; }

        [JsonProperty("breakWaterConstruction")]
        public string BreakWaterConstruction { get; set; }

        [JsonProperty("breakWaterCoordinates")]
        public List<ReportCoordinateDto> BreakWaterCoordinates { get; set; }

        [JsonProperty("documents")]
        public List<ReportLayananDocumentDto> Documents { get; set; }
    }
}
