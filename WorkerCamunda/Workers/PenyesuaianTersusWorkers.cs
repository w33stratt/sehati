using Microsoft.Extensions.Logging;
using Model.Layanan.TERSUS.Penyesuaian;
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
    [JobType(PenyesuaianTersusTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class PenyesuaianTersusGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PenyesuaianTersusGenerateBillingWorker> logger;
        private readonly PenyesuaianTersusService penyesuaianTersusService;

        public PenyesuaianTersusGenerateBillingWorker(
            ILogger<PenyesuaianTersusGenerateBillingWorker> logger,
            PenyesuaianTersusService penyesuaianTersusService
        )
        {
            this.logger = logger;
            this.penyesuaianTersusService = penyesuaianTersusService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await penyesuaianTersusService.GenerateBillingAsync(variables.PenyesuaianTersusId, isManual);				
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

                logger.LogError(ex, "[Tersus][Penyesuaian] Generate billing worker: {@Message}", ex.Message);
                throw;
			}
        }

		private class GenerateBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PenyesuaianTersusId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(PenyesuaianTersusTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class PenyesuaianTersusGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<PenyesuaianTersusGenerateInvoiceWorker> logger;
		private readonly PenyesuaianTersusService penyesuaianTersusService;

        public PenyesuaianTersusGenerateInvoiceWorker(
            ILogger<PenyesuaianTersusGenerateInvoiceWorker> logger,
            PenyesuaianTersusService penyesuaianTersusService)
        {
            this.logger = logger;
            this.penyesuaianTersusService = penyesuaianTersusService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await penyesuaianTersusService.GenerateInvoiceAsync(variables.PenyesuaianTersusId, variables.BillingId);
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

                logger.LogError(ex, "[Tersus][Penyesuaian] Generate invoice worker: {@Message}", ex.Message);
                throw;
			}
		}

        private class GenerateInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PenyesuaianTersusId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(PenyesuaianTersusTask.Finalize)]
    [AutoComplete(false)]
    public class PenyesuaianTersusGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PenyesuaianTersusGenerateReceiptWorker> logger;
        private readonly PenyesuaianTersusService penyesuaianTersusService;

        public PenyesuaianTersusGenerateReceiptWorker(
            ILogger<PenyesuaianTersusGenerateReceiptWorker> logger,
            PenyesuaianTersusService penyesuaianTersusService)
        {
            this.logger = logger;
            this.penyesuaianTersusService = penyesuaianTersusService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
				await penyesuaianTersusService.GenerateReceiptAsync(variables.PenyesuaianTersusId);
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

                logger.LogError(ex, "[Tersus][Penyesuaian] Generate receipt worker: {@Message}", ex.Message);
                throw;
			}
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PenyesuaianTersusId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }
}
