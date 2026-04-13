using Model.Common;

namespace Model.Oss
{
    public class OssReceiveFileDsResponse : BaseEntity<long>
    {
        public string Nib { get; set; }
        public string OssLicenseId { get; set; }
        public string OssLicenseFileUrl { get; set; }
    }
}
