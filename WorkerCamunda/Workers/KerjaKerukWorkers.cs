using Microsoft.Extensions.Logging;
using Model.Layanan.KerjaKeruk;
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
    [JobType(KerjaKerukTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class KerjaKerukGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<KerjaKerukGenerateBillingWorker> logger;
        private readonly KerjaKerukService KerjaKerukService;
        private readonly string loggerPrefix = "[Pelabuhan][KerjaKeruk]";

        public KerjaKerukGenerateBillingWorker(
            ILogger<KerjaKerukGenerateBillingWorker> logger,
            KerjaKerukService KerjaKerukService
        )
        {
            this.logger = logger;
            this.KerjaKerukService = KerjaKerukService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await KerjaKerukService.GenerateBillingAsync(variables.KerjaKerukId, isManual);				
				var outputVariables = new GenerateBillingOutputVariableDto { BillingId = billing.Id };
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

                logger.LogError(ex, "{@LoggerPrefix} Generate billing worker: {@Message}", loggerPrefix, ex.Message);
                throw;
			}
        }

		private class GenerateBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long KerjaKerukId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(KerjaKerukTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class KerjaKerukGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<KerjaKerukGenerateInvoiceWorker> logger;
		private readonly KerjaKerukService KerjaKerukService;
        private readonly string loggerPrefix = "[Pelabuhan][KerjaKeruk]";

        public KerjaKerukGenerateInvoiceWorker(
            ILogger<KerjaKerukGenerateInvoiceWorker> logger,
            KerjaKerukService KerjaKerukService)
        {
            this.logger = logger;
            this.KerjaKerukService = KerjaKerukService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await KerjaKerukService.GenerateInvoiceAsync(variables.KerjaKerukId, variables.BillingId);
				var outputVariables = new GenerateInvoiceOutputVariableDto();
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

                logger.LogError(ex, "{@LoggerPrefix} Generate invoice worker: {@Message}", loggerPrefix, ex.Message);
                throw;
			}
		}

        private class GenerateInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long KerjaKerukId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    // # finalize
    [JobType(KerjaKerukTask.Finalize)]
    [AutoComplete(false)]
    public class KerjaKerukFinalizeWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<KerjaKerukFinalizeWorker> logger;
        private readonly KerjaKerukService KerjaKerukService;
        private readonly string loggerPrefix = "[Pelabuhan][KerjaKeruk]";

        public KerjaKerukFinalizeWorker(
            ILogger<KerjaKerukFinalizeWorker> logger,
            KerjaKerukService KerjaKerukService)
        {
            this.logger = logger;
            this.KerjaKerukService = KerjaKerukService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
                await KerjaKerukService.GenerateReceiptAsync(variables.KerjaKerukId);
                var outputVariables = new GenerateReceiptOutputVariableDto();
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

                logger.LogError(ex, $"{loggerPrefix}" + " Finalize worker: {@Message}", ex.Message);
                throw;
            }
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long KerjaKerukId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }

}
