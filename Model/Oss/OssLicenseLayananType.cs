using Model.Common;

namespace Model.Oss
{
    public class OssLicenseLayananType : BaseEntity<long>
    {
        public string OssLicenseId { get; set; }
        public LayananType LayananType { get; set; }                
    }
}
