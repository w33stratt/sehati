using Microsoft.Extensions.Logging;
using Model.Layanan.TUKS.PerpanjanganPengoperasian;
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
    [JobType(PerpanjanganPengoperasianTuksTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class PerpanjanganPengoperasianTuksGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganPengoperasianTuksGenerateBillingWorker> logger;
        private readonly PerpanjanganPengoperasianTuksService perpanjanganPengoperasianTuksService;

        public PerpanjanganPengoperasianTuksGenerateBillingWorker(
            ILogger<PerpanjanganPengoperasianTuksGenerateBillingWorker> logger,
            PerpanjanganPengoperasianTuksService perpanjanganPengoperasianTuksService
        )
        {
            this.logger = logger;
            this.perpanjanganPengoperasianTuksService = perpanjanganPengoperasianTuksService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await perpanjanganPengoperasianTuksService.GenerateBillingAsync(variables.PerpanjanganPengoperasianTuksId, isManual);				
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

                logger.LogError(ex, "[Tuks][PerpanjanganPengoperasian] Generate billing worker: {@Message}", ex.Message);
                throw;
			}
        }

		private class GenerateBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PerpanjanganPengoperasianTuksId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(PerpanjanganPengoperasianTuksTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class PerpanjanganPengoperasianTuksGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<PerpanjanganPengoperasianTuksGenerateInvoiceWorker> logger;
		private readonly PerpanjanganPengoperasianTuksService perpanjanganPengoperasianTuksService;

        public PerpanjanganPengoperasianTuksGenerateInvoiceWorker(
            ILogger<PerpanjanganPengoperasianTuksGenerateInvoiceWorker> logger,
            PerpanjanganPengoperasianTuksService perpanjanganPengoperasianTuksService)
        {
            this.logger = logger;
            this.perpanjanganPengoperasianTuksService = perpanjanganPengoperasianTuksService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await perpanjanganPengoperasianTuksService.GenerateInvoiceAsync(variables.PerpanjanganPengoperasianTuksId, variables.BillingId);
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

                logger.LogError(ex, "[Tuks][PerpanjanganPengoperasian] Generate invoice worker: {@Message}", ex.Message);
                throw;
			}
		}

        private class GenerateInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PerpanjanganPengoperasianTuksId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(PerpanjanganPengoperasianTuksTask.Finalize)]
    [AutoComplete(false)]
    public class PerpanjanganPengoperasianTuksGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganPengoperasianTuksGenerateReceiptWorker> logger;
        private readonly PerpanjanganPengoperasianTuksService perpanjanganPengoperasianTuksService;

        public PerpanjanganPengoperasianTuksGenerateReceiptWorker(
            ILogger<PerpanjanganPengoperasianTuksGenerateReceiptWorker> logger,
            PerpanjanganPengoperasianTuksService perpanjanganPengoperasianTuksService)
        {
            this.logger = logger;
            this.perpanjanganPengoperasianTuksService = perpanjanganPengoperasianTuksService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
				await perpanjanganPengoperasianTuksService.GenerateReceiptAsync(variables.PerpanjanganPengoperasianTuksId);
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

                logger.LogError(ex, "[Tuks][PerpanjanganPengoperasian] Generate receipt worker: {@Message}", ex.Message);
                throw;
			}
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PerpanjanganPengoperasianTuksId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }
}
