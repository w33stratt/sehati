using Model.Common;

namespace Model
{
	public class LayananCode : BaseEntity<long>
	{
		public string OssCode { get; set; }
		public LayananType Type { get; set; }
	}
}
