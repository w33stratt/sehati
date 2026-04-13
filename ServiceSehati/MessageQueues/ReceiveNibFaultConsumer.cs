using MassTransit;
using Microsoft.Extensions.Logging;
using Model.Oss.MessageQueue;
using System.Threading.Tasks;

namespace ServiceSehati.MessageQueues
{
    public class ReceiveNibFaultConsumer : IConsumer<Fault<ReceiveNibQueueItem>>
	{
		private readonly ILogger<ReceiveNibFaultConsumer> logger;

		public ReceiveNibFaultConsumer(
			ILogger<ReceiveNibFaultConsumer> logger
		)
		{
			this.logger = logger;
		}

		public async Task Consume(ConsumeContext<Fault<ReceiveNibQueueItem>> context)
		{
			var receiveNibFault = context.Message;
			var receiveNibQueueItem = receiveNibFault.Message;
			logger.LogError(receiveNibFault.Exceptions[0].StackTrace);
		}

	}
}
