using Microsoft.Extensions.Logging;
using Model.Layanan.KerjaReklamasi;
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
	[JobType(KerjaReklamasiTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class KerjaReklamasiGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<KerjaReklamasiGenerateBillingWorker> logger;
        private readonly KerjaReklamasiService KerjaReklamasiService;
        private readonly string loggerPrefix = "[Kepelabuhan][KerjaReklamasi]";

        public KerjaReklamasiGenerateBillingWorker(
            ILogger<KerjaReklamasiGenerateBillingWorker> logger,
            KerjaReklamasiService KerjaReklamasiService
        )
        {
            this.logger = logger;
            this.KerjaReklamasiService = KerjaReklamasiService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await KerjaReklamasiService.GenerateBillingAsync(variables.KerjaReklamasiId, isManual);				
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
            public long KerjaReklamasiId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(KerjaReklamasiTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class KerjaReklamasiGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<KerjaReklamasiGenerateInvoiceWorker> logger;
		private readonly KerjaReklamasiService KerjaReklamasiService;
        private readonly string loggerPrefix = "[Kepelabuhan][KerjaReklamasi]";

        public KerjaReklamasiGenerateInvoiceWorker(
            ILogger<KerjaReklamasiGenerateInvoiceWorker> logger,
            KerjaReklamasiService KerjaReklamasiService)
        {
            this.logger = logger;
            this.KerjaReklamasiService = KerjaReklamasiService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await KerjaReklamasiService.GenerateInvoiceAsync(variables.KerjaReklamasiId, variables.BillingId);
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
            public long KerjaReklamasiId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(KerjaReklamasiTask.Finalize)]
    [AutoComplete(false)]
    public class KerjaReklamasiGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<KerjaReklamasiGenerateReceiptWorker> logger;
        private readonly KerjaReklamasiService KerjaReklamasiService;
        private readonly string loggerPrefix = "[Kepelabuhan][KerjaReklamasi]";

        public KerjaReklamasiGenerateReceiptWorker(
            ILogger<KerjaReklamasiGenerateReceiptWorker> logger,
            KerjaReklamasiService KerjaReklamasiService)
        {
            this.logger = logger;
            this.KerjaReklamasiService = KerjaReklamasiService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
				await KerjaReklamasiService.GenerateReceiptAsync(variables.KerjaReklamasiId);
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
            public long KerjaReklamasiId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }

}
