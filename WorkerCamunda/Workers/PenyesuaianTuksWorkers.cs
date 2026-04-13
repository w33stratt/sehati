using Microsoft.Extensions.Logging;
using Model.Layanan.TUKS.Penyesuaian;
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
    [JobType(PenyesuaianTuksTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class PenyesuaianTuksGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PenyesuaianTuksGenerateBillingWorker> logger;
        private readonly PenyesuaianTuksService penyesuaianTuksService;

        public PenyesuaianTuksGenerateBillingWorker(
            ILogger<PenyesuaianTuksGenerateBillingWorker> logger,
            PenyesuaianTuksService penyesuaianTuksService
        )
        {
            this.logger = logger;
            this.penyesuaianTuksService = penyesuaianTuksService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await penyesuaianTuksService.GenerateBillingAsync(variables.PenyesuaianTuksId, isManual);				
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

                logger.LogError(ex, "[Tuks][Penyesuaian] Generate billing worker: {@Message}", ex.Message);
                throw;
			}
        }

		private class GenerateBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PenyesuaianTuksId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(PenyesuaianTuksTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class PenyesuaianTuksGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<PenyesuaianTuksGenerateInvoiceWorker> logger;
		private readonly PenyesuaianTuksService penyesuaianTuksService;

        public PenyesuaianTuksGenerateInvoiceWorker(
            ILogger<PenyesuaianTuksGenerateInvoiceWorker> logger,
            PenyesuaianTuksService penyesuaianTuksService)
        {
            this.logger = logger;
            this.penyesuaianTuksService = penyesuaianTuksService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await penyesuaianTuksService.GenerateInvoiceAsync(variables.PenyesuaianTuksId, variables.BillingId);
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

                logger.LogError(ex, "[Tuks][Penyesuaian] Generate invoice worker: {@Message}", ex.Message);
                throw;
			}
		}

        private class GenerateInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PenyesuaianTuksId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(PenyesuaianTuksTask.Finalize)]
    [AutoComplete(false)]
    public class PenyesuaianTuksGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PenyesuaianTuksGenerateReceiptWorker> logger;
        private readonly PenyesuaianTuksService penyesuaianTuksService;

        public PenyesuaianTuksGenerateReceiptWorker(
            ILogger<PenyesuaianTuksGenerateReceiptWorker> logger,
            PenyesuaianTuksService penyesuaianTuksService)
        {
            this.logger = logger;
            this.penyesuaianTuksService = penyesuaianTuksService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
				await penyesuaianTuksService.GenerateReceiptAsync(variables.PenyesuaianTuksId);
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

                logger.LogError(ex, "[Tuks][Penyesuaian] Generate receipt worker: {@Message}", ex.Message);
                throw;
			}
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PenyesuaianTuksId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }
}
