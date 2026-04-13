using MicrovacWebCore;
using MicrovacWebCore.Helpers;

namespace Model.Layanan
{
	public interface ILayananTransaction<TEntity, TEntityId, TStatus>
		where TEntity : IModel<TEntityId>
		where TStatus : struct
	{
		[NotImported]
		public TStatus Status { get; set; }
		public long ProcessInstanceKey { get; set; }
		public long ProcessInstanceVersion { get; set; }

		[NotImported]
		public TEntity Entity { get; set; }

		[NotImported]
		public TEntityId FkEntityId { get; set; }
	}
}
