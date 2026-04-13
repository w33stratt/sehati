using Microsoft.Extensions.Logging;
using Model.Layanan.TUKS.Pengoperasian;
using System;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Threading;
using System.Threading.Tasks;
using WorkerCamunda.Services.Sehati;
using Zeebe.Client.Accelerator.Abstractions;
using Zeebe.Client.Accelerator.Attributes;

namespace WorkerCamunda.Workers
{
    [JobType(PengoperasianTuksTask.Finalize)]
    [AutoComplete(false)]
    public class PengoperasianTuksFinalizeWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PengoperasianTuksFinalizeWorker> logger;
        private readonly PengoperasianTuksService pengoperasianTuksService;

        public PengoperasianTuksFinalizeWorker(
            ILogger<PengoperasianTuksFinalizeWorker> logger,
            PengoperasianTuksService pengoperasianTuksService)
        {
            this.logger = logger;
            this.pengoperasianTuksService = pengoperasianTuksService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<FinalizeInputVariableDto>();

            try
            {
				await pengoperasianTuksService.FinalizeAsync(variables.PengoperasianTuksId);
				var outputVariables = new FinalizetOutputVariableDto();
				var outputVariablesJson = JsonSerializer.Serialize(outputVariables);

				await job.GetClient()
					.NewCompleteJobCommand(job.Key)
					.Variables(outputVariablesJson)
					.Send(cancellationToken);
			}
            catch (Exception ex)
            {
                var retryTimeout = TimeSpan.FromSeconds(30);
                await job.GetClient()
                    .NewFailCommand(job.Key)
                    .Retries(job.Retries - 1)
                    .RetryBackOff(retryTimeout)
                    .Send(cancellationToken);

                logger.LogError(ex, "[Tuks][Pengoperasian] Finalize worker: {@Message}", ex.Message);
                throw;
			}
        }

        private class FinalizeInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PengoperasianTuksId { get; set; }
        }

        private class FinalizetOutputVariableDto { }
    }
}
