using Microsoft.Extensions.Logging;
using Model.Layanan.PerpanjanganKerjaKerukReklamasi;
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
	[JobType(PerpanjanganKerjaKerukReklamasiTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class PerpanjanganKerjaKerukReklamasiGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganKerjaKerukReklamasiGenerateBillingWorker> logger;
        private readonly PerpanjanganKerjaKerukReklamasiService PerpanjanganKerjaKerukReklamasiService;
        private readonly string loggerPrefix = "[Kepelabuhan][Perpanjangan KKPL]";

        public PerpanjanganKerjaKerukReklamasiGenerateBillingWorker(
            ILogger<PerpanjanganKerjaKerukReklamasiGenerateBillingWorker> logger,
            PerpanjanganKerjaKerukReklamasiService PerpanjanganKerjaKerukReklamasiService
        )
        {
            this.logger = logger;
            this.PerpanjanganKerjaKerukReklamasiService = PerpanjanganKerjaKerukReklamasiService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await PerpanjanganKerjaKerukReklamasiService.GenerateBillingAsync(variables.PerpanjanganKerjaKerukReklamasiId, isManual);				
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
            public long PerpanjanganKerjaKerukReklamasiId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(PerpanjanganKerjaKerukReklamasiTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class PerpanjanganKerjaKerukReklamasiGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<PerpanjanganKerjaKerukReklamasiGenerateInvoiceWorker> logger;
		private readonly PerpanjanganKerjaKerukReklamasiService PerpanjanganKerjaKerukReklamasiService;
        private readonly string loggerPrefix = "[Kepelabuhan][Perpanjangan KKPL]";

        public PerpanjanganKerjaKerukReklamasiGenerateInvoiceWorker(
            ILogger<PerpanjanganKerjaKerukReklamasiGenerateInvoiceWorker> logger,
            PerpanjanganKerjaKerukReklamasiService PerpanjanganKerjaKerukReklamasiService)
        {
            this.logger = logger;
            this.PerpanjanganKerjaKerukReklamasiService = PerpanjanganKerjaKerukReklamasiService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await PerpanjanganKerjaKerukReklamasiService.GenerateInvoiceAsync(variables.PerpanjanganKerjaKerukReklamasiId, variables.BillingId);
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
            public long PerpanjanganKerjaKerukReklamasiId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(PerpanjanganKerjaKerukReklamasiTask.GenerateReceipt)]
    [AutoComplete(false)]
    public class PerpanjanganKerjaKerukReklamasiGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganKerjaKerukReklamasiGenerateReceiptWorker> logger;
        private readonly PerpanjanganKerjaKerukReklamasiService PerpanjanganKerjaKerukReklamasiService;
        private readonly string loggerPrefix = "[Kepelabuhan][Perpanjangan KKPL]";

        public PerpanjanganKerjaKerukReklamasiGenerateReceiptWorker(
            ILogger<PerpanjanganKerjaKerukReklamasiGenerateReceiptWorker> logger,
            PerpanjanganKerjaKerukReklamasiService PerpanjanganKerjaKerukReklamasiService)
        {
            this.logger = logger;
            this.PerpanjanganKerjaKerukReklamasiService = PerpanjanganKerjaKerukReklamasiService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
				await PerpanjanganKerjaKerukReklamasiService.GenerateReceiptAsync(variables.PerpanjanganKerjaKerukReklamasiId);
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
            public long PerpanjanganKerjaKerukReklamasiId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }

}
