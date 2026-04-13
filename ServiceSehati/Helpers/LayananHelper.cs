using System.Collections.Generic;

namespace ServiceSehati.Helpers
{
    public static class LayananHelper
    {
        public static string SerializeOssRegionId(string regionId)
        {
            return regionId.Replace(".", "");
        }

        public static string DeserializeOssRegionId(string regionId)
        {
            if (string.IsNullOrWhiteSpace(regionId))
                return null;

            List<string> regionIds = [];
			var provinceId = regionId.Length >= 2 ? regionId.Substring(0, 2) : "00";
            if (provinceId != "00")
                regionIds.Add(provinceId);
			
			var districtId = regionId.Length >= 4 ? regionId.Substring(2, 2) : "00";
            if (districtId != "00")
				regionIds.Add(districtId);

			var subDistrictId = regionId.Length >= 6 ? regionId.Substring(4, 2) : "00";
            if (subDistrictId != "00")
				regionIds.Add(subDistrictId);

			var villageId = regionId.Length == 10 ? regionId.Substring(6, 4) : "0000";
            if (villageId != "0000")
                regionIds.Add(villageId);

            return string.Join(".", regionIds);
        }
    }
}
