using Microsoft.Extensions.Logging;
using Model.Layanan.PerpanjanganKerjaKeruk;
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
	[JobType(PerpanjanganKerjaKerukTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class PerpanjanganKerjaKerukGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganKerjaKerukGenerateBillingWorker> logger;
        private readonly PerpanjanganKerjaKerukService PerpanjanganKerjaKerukService;
        private readonly string loggerPrefix = "[Kepelabuhan][Perpanjangan Keruk]";

        public PerpanjanganKerjaKerukGenerateBillingWorker(
            ILogger<PerpanjanganKerjaKerukGenerateBillingWorker> logger,
            PerpanjanganKerjaKerukService PerpanjanganKerjaKerukService
        )
        {
            this.logger = logger;
            this.PerpanjanganKerjaKerukService = PerpanjanganKerjaKerukService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await PerpanjanganKerjaKerukService.GenerateBillingAsync(variables.PerpanjanganKerjaKerukId, isManual);				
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
            public long PerpanjanganKerjaKerukId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(PerpanjanganKerjaKerukTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class PerpanjanganKerjaKerukGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<PerpanjanganKerjaKerukGenerateInvoiceWorker> logger;
		private readonly PerpanjanganKerjaKerukService PerpanjanganKerjaKerukService;
        private readonly string loggerPrefix = "[Kepelabuhan][Perpanjangan Keruk]";

        public PerpanjanganKerjaKerukGenerateInvoiceWorker(
            ILogger<PerpanjanganKerjaKerukGenerateInvoiceWorker> logger,
            PerpanjanganKerjaKerukService PerpanjanganKerjaKerukService)
        {
            this.logger = logger;
            this.PerpanjanganKerjaKerukService = PerpanjanganKerjaKerukService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await PerpanjanganKerjaKerukService.GenerateInvoiceAsync(variables.PerpanjanganKerjaKerukId, variables.BillingId);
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
            public long PerpanjanganKerjaKerukId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(PerpanjanganKerjaKerukTask.GenerateReceipt)]
    [AutoComplete(false)]
    public class PerpanjanganKerjaKerukGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganKerjaKerukGenerateReceiptWorker> logger;
        private readonly PerpanjanganKerjaKerukService PerpanjanganKerjaKerukService;
        private readonly string loggerPrefix = "[Kepelabuhan][Perpanjangan Keruk]";

        public PerpanjanganKerjaKerukGenerateReceiptWorker(
            ILogger<PerpanjanganKerjaKerukGenerateReceiptWorker> logger,
            PerpanjanganKerjaKerukService PerpanjanganKerjaKerukService)
        {
            this.logger = logger;
            this.PerpanjanganKerjaKerukService = PerpanjanganKerjaKerukService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
                await PerpanjanganKerjaKerukService.GenerateReceiptAsync(variables.PerpanjanganKerjaKerukId);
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
            public long PerpanjanganKerjaKerukId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }

}
