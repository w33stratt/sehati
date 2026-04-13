using MicrovacWebCore;
using MicrovacWebCore.Helpers;

namespace Model.Layanan
{
	public interface ILayananChecklist<TEntity, TEntityId> : IModel<TEntityId>
		where TEntity : IModel<TEntityId>
	{
		public string Key { get; set; }
		public bool? IsValid { get; set; }
		public string Note { get; set; }

		[NotImported]
		public TEntity Entity { get; set; }

		[NotImported]
		public TEntityId FkEntityId { get; set; }
	}
}
