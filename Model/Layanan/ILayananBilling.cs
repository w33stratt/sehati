using MicrovacWebCore;
using MicrovacWebCore.Helpers;

namespace Model.Layanan
{
	public interface ILayananBilling<TEntity, TEntityId>
		where TEntity : IModel<TEntityId>
	{
		[NotImported]
        public TEntity Entity { get; set; }

		[NotImported]
		public TEntityId FkEntityId { get; set; }
		
		public SimponiBilling Billing { get; set; }
		public long FkBillingId { get; set; }
	}
}
