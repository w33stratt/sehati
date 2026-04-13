using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Layanan
{
	public interface ILayananOss
	{
		public string OssId { get; set; }
		public string OssLicenseId { get; set; } // Id izin dari oss
		public string OssLicenseNumber { get; set; } // Sama dengan permit number 
		public string OssLicenseCode { get; set; } // Kode layanan kemenhub
		public string OssRegionId { get; set; } // Kode daerah generic dari oss
		public string OssProjectId { get; set; }
		public string OssProjectNumber { get; set; }
		public string OssProjectRegionId { get; set; }
		public string OssProjectAddress { get; set; }
		public string OssSector { get; set; }
		public string OssKbliDescription { get; set; }
		public string OssKbliId { get; set; }

		public DateTime? PermitDate { get; set; }
		public DateTime? PermitExpiredDate { get; set; }
	}
}
