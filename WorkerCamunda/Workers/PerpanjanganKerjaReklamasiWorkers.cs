using Microsoft.Extensions.Logging;
using Model.Layanan.PerpanjanganKerjaReklamasi;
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
	[JobType(PerpanjanganKerjaReklamasiTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class PerpanjanganKerjaReklamasiGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganKerjaReklamasiGenerateBillingWorker> logger;
        private readonly PerpanjanganKerjaReklamasiService PerpanjanganKerjaReklamasiService;
        private readonly string loggerPrefix = "[Kepelabuhan][Perpanjangan Reklamasi]";

        public PerpanjanganKerjaReklamasiGenerateBillingWorker(
            ILogger<PerpanjanganKerjaReklamasiGenerateBillingWorker> logger,
            PerpanjanganKerjaReklamasiService PerpanjanganKerjaReklamasiService
        )
        {
            this.logger = logger;
            this.PerpanjanganKerjaReklamasiService = PerpanjanganKerjaReklamasiService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await PerpanjanganKerjaReklamasiService.GenerateBillingAsync(variables.PerpanjanganKerjaReklamasiId, isManual);				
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
            public long PerpanjanganKerjaReklamasiId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(PerpanjanganKerjaReklamasiTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class PerpanjanganKerjaReklamasiGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<PerpanjanganKerjaReklamasiGenerateInvoiceWorker> logger;
		private readonly PerpanjanganKerjaReklamasiService PerpanjanganKerjaReklamasiService;
        private readonly string loggerPrefix = "[Kepelabuhan][Perpanjangan Reklamasi]";

        public PerpanjanganKerjaReklamasiGenerateInvoiceWorker(
            ILogger<PerpanjanganKerjaReklamasiGenerateInvoiceWorker> logger,
            PerpanjanganKerjaReklamasiService PerpanjanganKerjaReklamasiService)
        {
            this.logger = logger;
            this.PerpanjanganKerjaReklamasiService = PerpanjanganKerjaReklamasiService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await PerpanjanganKerjaReklamasiService.GenerateInvoiceAsync(variables.PerpanjanganKerjaReklamasiId, variables.BillingId);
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
            public long PerpanjanganKerjaReklamasiId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(PerpanjanganKerjaReklamasiTask.GenerateReceipt)]
    [AutoComplete(false)]
    public class PerpanjanganKerjaReklamasiGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganKerjaReklamasiGenerateReceiptWorker> logger;
        private readonly PerpanjanganKerjaReklamasiService PerpanjanganKerjaReklamasiService;
        private readonly string loggerPrefix = "[Kepelabuhan][Perpanjangan Reklamasi]";

        public PerpanjanganKerjaReklamasiGenerateReceiptWorker(
            ILogger<PerpanjanganKerjaReklamasiGenerateReceiptWorker> logger,
            PerpanjanganKerjaReklamasiService PerpanjanganKerjaReklamasiService)
        {
            this.logger = logger;
            this.PerpanjanganKerjaReklamasiService = PerpanjanganKerjaReklamasiService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
				await PerpanjanganKerjaReklamasiService.GenerateReceiptAsync(variables.PerpanjanganKerjaReklamasiId);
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
            public long PerpanjanganKerjaReklamasiId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }

}
