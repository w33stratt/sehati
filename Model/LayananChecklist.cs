using Model.Common;

namespace Model
{
	public class LayananChecklist : BaseEntity<long>
	{
		public string Key { get; set; }
		public string Label { get; set; }
		public LayananType Type { get; set; }
		public int Order { get; set; }
	}
}
