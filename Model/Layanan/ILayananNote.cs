using MicrovacWebCore;
using MicrovacWebCore.Helpers;

namespace Model.Layanan
{
	public interface ILayananNote<TEntity, TEntityId, TStatus> : IModel<TEntityId>
		where TEntity : IModel<TEntityId>
		where TStatus : struct 		
	{
		public string Note { get; set; }
		public string Author { get; set; }

		[NotImported]
		public TStatus Status { get; set; }
		
		public bool IsPublic { get; set; }		
		public bool IsAction { get; set; }

		[NotImported]
		public TEntity Entity { get; set; }

		[NotImported]
		public TEntityId FkEntityId { get; set; }
	}
}
