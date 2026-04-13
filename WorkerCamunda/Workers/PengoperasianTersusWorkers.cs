using Microsoft.Extensions.Logging;
using Model.Layanan.TERSUS.Pengoperasian;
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
    [JobType(PengoperasianTersusTask.Finalize)]
    [AutoComplete(false)]
    public class PengoperasianTersusFinalizeWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PengoperasianTersusFinalizeWorker> logger;
        private readonly PengoperasianTersusService pengoperasianTersusService;

        public PengoperasianTersusFinalizeWorker(
            ILogger<PengoperasianTersusFinalizeWorker> logger,
            PengoperasianTersusService pengoperasianTersusService)
        {
            this.logger = logger;
            this.pengoperasianTersusService = pengoperasianTersusService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<FinalizeInputVariableDto>();

            try
            {
				await pengoperasianTersusService.FinalizeAsync(variables.PengoperasianTersusId);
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

                logger.LogError(ex, "[Tersus][Pengoperasian] Finalize worker: {@Message}", ex.Message);
                throw;
			}
        }

        private class FinalizeInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PengoperasianTersusId { get; set; }
        }

        private class FinalizetOutputVariableDto { }
    }
}
