using MassTransit;
using Model.Oss.Dto;
using Model.Oss.MessageQueue;
using Newtonsoft.Json;
using ServiceSehati.Helpers;
using ServiceSehati.Services.Layanan;
using System.Threading.Tasks;

namespace ServiceSehati.MessageQueues
{
    public class ReceiveNibConsumer : IConsumer<ReceiveNibQueueItem>
	{
		private readonly LayananGeneratorService layananGeneratorService;

		public ReceiveNibConsumer(
			LayananGeneratorService layananGeneratorService
		)
		{
			this.layananGeneratorService = layananGeneratorService;
		}

		public async Task Consume(ConsumeContext<ReceiveNibQueueItem> context)
		{
			var queueItem = context.Message;
			var queueItemJson = ZipHelper.DecompressFromBase64(queueItem.Data);
			var receiveNib = JsonConvert.DeserializeObject<ReceiveNibRequestDto>(queueItemJson);
			await layananGeneratorService.GenerateAsync(receiveNib);
		}
	}
}
