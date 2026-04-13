using MicrovacWebCore;
using MicrovacWebCore.Helpers;

namespace Model.Layanan
{
	public interface ILayananEvaluator<TEntity, TEntityId>
		where TEntity : IModel<TEntityId>
	{
        public long Id { get; set; }
        public bool IsLeader { get; set;}
        public bool IsDone { get; set; }

        [NotImported]
		public TEntity Entity { get; set; }

		[NotImported]
		public TEntityId FkEntityId { get; set; }

        public SehatiUser Evaluator { get; set; }
        public string FkEvaluatorId { get; set; }
    }
}
