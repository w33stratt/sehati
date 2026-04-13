using Microsoft.Extensions.Logging;
using Model.Layanan.TUKS.PerpanjanganPembangunan;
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
    [JobType(PerpanjanganPembangunanTuksTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class PerpanjanganPembangunanTuksGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganPembangunanTuksGenerateBillingWorker> logger;
        private readonly PerpanjanganPembangunanTuksService perpanjanganPembangunanTuksService;

        public PerpanjanganPembangunanTuksGenerateBillingWorker(
            ILogger<PerpanjanganPembangunanTuksGenerateBillingWorker> logger,
            PerpanjanganPembangunanTuksService perpanjanganPembangunanTuksService
        )
        {
            this.logger = logger;
            this.perpanjanganPembangunanTuksService = perpanjanganPembangunanTuksService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await perpanjanganPembangunanTuksService.GenerateBillingAsync(variables.PerpanjanganPembangunanTuksId, isManual);				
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

                logger.LogError(ex, "[Tuks][PerpanjanganPembangunan] Generate billing worker: {@Message}", ex.Message);
                throw;
			}
        }

		private class GenerateBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PerpanjanganPembangunanTuksId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(PerpanjanganPembangunanTuksTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class PerpanjanganPembangunanTuksGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<PerpanjanganPembangunanTuksGenerateInvoiceWorker> logger;
		private readonly PerpanjanganPembangunanTuksService perpanjanganPembangunanTuksService;

        public PerpanjanganPembangunanTuksGenerateInvoiceWorker(
            ILogger<PerpanjanganPembangunanTuksGenerateInvoiceWorker> logger,
            PerpanjanganPembangunanTuksService perpanjanganPembangunanTuksService)
        {
            this.logger = logger;
            this.perpanjanganPembangunanTuksService = perpanjanganPembangunanTuksService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await perpanjanganPembangunanTuksService.GenerateInvoiceAsync(variables.PerpanjanganPembangunanTuksId, variables.BillingId);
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

                logger.LogError(ex, "[Tuks][PerpanjanganPembangunan] Generate invoice worker: {@Message}", ex.Message);
                throw;
			}
		}

        private class GenerateInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PerpanjanganPembangunanTuksId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(PerpanjanganPembangunanTuksTask.Finalize)]
    [AutoComplete(false)]
    public class PerpanjanganPembangunanTuksGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganPembangunanTuksGenerateReceiptWorker> logger;
        private readonly PerpanjanganPembangunanTuksService perpanjanganPembangunanTuksService;

        public PerpanjanganPembangunanTuksGenerateReceiptWorker(
            ILogger<PerpanjanganPembangunanTuksGenerateReceiptWorker> logger,
            PerpanjanganPembangunanTuksService perpanjanganPembangunanTuksService)
        {
            this.logger = logger;
            this.perpanjanganPembangunanTuksService = perpanjanganPembangunanTuksService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
				await perpanjanganPembangunanTuksService.GenerateReceiptAsync(variables.PerpanjanganPembangunanTuksId);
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

                logger.LogError(ex, "[Tuks][PerpanjanganPembangunan] Generate receipt worker: {@Message}", ex.Message);
                throw;
			}
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PerpanjanganPembangunanTuksId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }
}
