using MicrovacWebCore.Helpers;

namespace Model.Layanan
{
	public interface ICamundaModel<TStatus>
        where TStatus : struct
    {
        public long? ProcessInstanceKey { get; set; }
        public long? ProcessInstanceVersion { get; set; }
        public string TaskId { get; set; }
		
        [NotImported]
		public TStatus? LastStatus { get; set; }
	}
}
