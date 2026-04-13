using Microsoft.Extensions.Logging;
using Model.Layanan.KerjaKerukReklamasi;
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
	[JobType(KerjaKerukReklamasiTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class KerjaKerukReklamasiGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<KerjaKerukReklamasiGenerateBillingWorker> logger;
        private readonly KerjaKerukReklamasiService KerjaKerukReklamasiService;
        private readonly string loggerPrefix = "[Kepelabuhan][KKPL]";

        public KerjaKerukReklamasiGenerateBillingWorker(
            ILogger<KerjaKerukReklamasiGenerateBillingWorker> logger,
            KerjaKerukReklamasiService KerjaKerukReklamasiService
        )
        {
            this.logger = logger;
            this.KerjaKerukReklamasiService = KerjaKerukReklamasiService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await KerjaKerukReklamasiService.GenerateBillingAsync(variables.KerjaKerukReklamasiId, isManual);				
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
            public long KerjaKerukReklamasiId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(KerjaKerukReklamasiTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class KerjaKerukReklamasiGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<KerjaKerukReklamasiGenerateInvoiceWorker> logger;
		private readonly KerjaKerukReklamasiService KerjaKerukReklamasiService;
        private readonly string loggerPrefix = "[Kepelabuhan][KKPL]";

        public KerjaKerukReklamasiGenerateInvoiceWorker(
            ILogger<KerjaKerukReklamasiGenerateInvoiceWorker> logger,
            KerjaKerukReklamasiService KerjaKerukReklamasiService)
        {
            this.logger = logger;
            this.KerjaKerukReklamasiService = KerjaKerukReklamasiService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await KerjaKerukReklamasiService.GenerateInvoiceAsync(variables.KerjaKerukReklamasiId, variables.BillingId);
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
            public long KerjaKerukReklamasiId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(KerjaKerukReklamasiTask.Finalize)]
    [AutoComplete(false)]
    public class KerjaKerukReklamasiGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<KerjaKerukReklamasiGenerateReceiptWorker> logger;
        private readonly KerjaKerukReklamasiService KerjaKerukReklamasiService;
        private readonly string loggerPrefix = "[Kepelabuhan][KKPL]";

        public KerjaKerukReklamasiGenerateReceiptWorker(
            ILogger<KerjaKerukReklamasiGenerateReceiptWorker> logger,
            KerjaKerukReklamasiService KerjaKerukReklamasiService)
        {
            this.logger = logger;
            this.KerjaKerukReklamasiService = KerjaKerukReklamasiService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
				await KerjaKerukReklamasiService.GenerateReceiptAsync(variables.KerjaKerukReklamasiId);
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

                logger.LogError(ex, "{@LoggerPrefix} Generate receipt worker: {@Message}", loggerPrefix, ex.Message);
                throw;
			}
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long KerjaKerukReklamasiId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }

}
