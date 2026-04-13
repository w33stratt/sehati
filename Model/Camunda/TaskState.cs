using MicrovacWebCore;

namespace Model.Camunda
{
	public class TaskState : IConstant
    {
        public const string Created = "CREATED";
        public const string Completed = "COMPLETED";
        public const string Canceled = "CANCELED";
    }

}
