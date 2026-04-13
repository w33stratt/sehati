using Microsoft.Extensions.Logging;
using Model.Layanan.PembangunanInstalasiPerairan;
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
	[JobType(PembangunanInstalasiPerairanTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class PembangunanInstalasiPerairanGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PembangunanInstalasiPerairanGenerateBillingWorker> logger;
        private readonly PembangunanInstalasiPerairanService PembangunanInstalasiPerairanService;
        private readonly string loggerPrefix = "[PBA][Pembangunan Instalasi]";

        public PembangunanInstalasiPerairanGenerateBillingWorker(
            ILogger<PembangunanInstalasiPerairanGenerateBillingWorker> logger,
            PembangunanInstalasiPerairanService PembangunanInstalasiPerairanService
        )
        {
            this.logger = logger;
            this.PembangunanInstalasiPerairanService = PembangunanInstalasiPerairanService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await PembangunanInstalasiPerairanService.GenerateBillingAsync(variables.PembangunanInstalasiPerairanId, isManual);				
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
            public long PembangunanInstalasiPerairanId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(PembangunanInstalasiPerairanTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class PembangunanInstalasiPerairanGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<PembangunanInstalasiPerairanGenerateInvoiceWorker> logger;
		private readonly PembangunanInstalasiPerairanService PembangunanInstalasiPerairanService;
        private readonly string loggerPrefix = "[PBA][Pembangunan Instalasi]";

        public PembangunanInstalasiPerairanGenerateInvoiceWorker(
            ILogger<PembangunanInstalasiPerairanGenerateInvoiceWorker> logger,
            PembangunanInstalasiPerairanService PembangunanInstalasiPerairanService)
        {
            this.logger = logger;
            this.PembangunanInstalasiPerairanService = PembangunanInstalasiPerairanService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await PembangunanInstalasiPerairanService.GenerateInvoiceAsync(variables.PembangunanInstalasiPerairanId, variables.BillingId);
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
            public long PembangunanInstalasiPerairanId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(PembangunanInstalasiPerairanTask.Finalize)]
    [AutoComplete(false)]
    public class PembangunanInstalasiPerairanGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PembangunanInstalasiPerairanGenerateReceiptWorker> logger;
        private readonly PembangunanInstalasiPerairanService PembangunanInstalasiPerairanService;
        private readonly string loggerPrefix = "[PBA][Pembangunan Instalasi]";

        public PembangunanInstalasiPerairanGenerateReceiptWorker(
            ILogger<PembangunanInstalasiPerairanGenerateReceiptWorker> logger,
            PembangunanInstalasiPerairanService PembangunanInstalasiPerairanService)
        {
            this.logger = logger;
            this.PembangunanInstalasiPerairanService = PembangunanInstalasiPerairanService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
				await PembangunanInstalasiPerairanService.GenerateReceiptAsync(variables.PembangunanInstalasiPerairanId);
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
            public long PembangunanInstalasiPerairanId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }

}
