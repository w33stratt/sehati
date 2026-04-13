using Microsoft.Extensions.Logging;
using Model.Layanan.TUKS.Pembangunan;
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
    [JobType(PembangunanTuksTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class PembangunanTuksGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PembangunanTuksGenerateBillingWorker> logger;
        private readonly PembangunanTuksService pembangunanTuksService;

        public PembangunanTuksGenerateBillingWorker(
            ILogger<PembangunanTuksGenerateBillingWorker> logger,
            PembangunanTuksService pembangunanTuksService
        )
        {
            this.logger = logger;
            this.pembangunanTuksService = pembangunanTuksService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await pembangunanTuksService.GenerateBillingAsync(variables.PembangunanTuksId, isManual);				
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

                logger.LogError(ex, "[Tuks][Pembangunan] Generate billing worker: {@Message}", ex.Message);
                throw;
			}
        }

		private class GenerateBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PembangunanTuksId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(PembangunanTuksTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class PembangunanTuksGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<PembangunanTuksGenerateInvoiceWorker> logger;
		private readonly PembangunanTuksService pembangunanTuksService;

        public PembangunanTuksGenerateInvoiceWorker(
            ILogger<PembangunanTuksGenerateInvoiceWorker> logger,
            PembangunanTuksService pembangunanTuksService)
        {
            this.logger = logger;
            this.pembangunanTuksService = pembangunanTuksService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await pembangunanTuksService.GenerateInvoiceAsync(variables.PembangunanTuksId, variables.BillingId);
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

                logger.LogError(ex, "[Tuks][Pembangunan] Generate invoice worker: {@Message}", ex.Message);
                throw;
			}
		}

        private class GenerateInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PembangunanTuksId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(PembangunanTuksTask.Finalize)]
    [AutoComplete(false)]
    public class PembangunanTuksGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PembangunanTuksGenerateReceiptWorker> logger;
        private readonly PembangunanTuksService pembangunanTuksService;

        public PembangunanTuksGenerateReceiptWorker(
            ILogger<PembangunanTuksGenerateReceiptWorker> logger,
            PembangunanTuksService pembangunanTuksService)
        {
            this.logger = logger;
            this.pembangunanTuksService = pembangunanTuksService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
				await pembangunanTuksService.GenerateReceiptAsync(variables.PembangunanTuksId);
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

                logger.LogError(ex, "[Tuks][Pembangunan] Generate receipt worker: {@Message}", ex.Message);
                throw;
			}
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PembangunanTuksId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }
}
