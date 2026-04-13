using Microsoft.Extensions.Logging;
using Model.Layanan.TERSUS.PerpanjanganPengoperasian;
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
    [JobType(PerpanjanganPengoperasianTersusTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class PerpanjanganPengoperasianTersusGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganPengoperasianTersusGenerateBillingWorker> logger;
        private readonly PerpanjanganPengoperasianTersusService perpanjanganPengoperasianTersusService;

        public PerpanjanganPengoperasianTersusGenerateBillingWorker(
            ILogger<PerpanjanganPengoperasianTersusGenerateBillingWorker> logger,
            PerpanjanganPengoperasianTersusService perpanjanganPengoperasianTersusService
        )
        {
            this.logger = logger;
            this.perpanjanganPengoperasianTersusService = perpanjanganPengoperasianTersusService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await perpanjanganPengoperasianTersusService.GenerateBillingAsync(variables.PerpanjanganPengoperasianTersusId, isManual);				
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

                logger.LogError(ex, "[Tersus][PerpanjanganPengoperasian] Generate billing worker: {@Message}", ex.Message);
                throw;
			}
        }

		private class GenerateBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PerpanjanganPengoperasianTersusId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(PerpanjanganPengoperasianTersusTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class PerpanjanganPengoperasianTersusGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<PerpanjanganPengoperasianTersusGenerateInvoiceWorker> logger;
		private readonly PerpanjanganPengoperasianTersusService perpanjanganPengoperasianTersusService;

        public PerpanjanganPengoperasianTersusGenerateInvoiceWorker(
            ILogger<PerpanjanganPengoperasianTersusGenerateInvoiceWorker> logger,
            PerpanjanganPengoperasianTersusService perpanjanganPengoperasianTersusService)
        {
            this.logger = logger;
            this.perpanjanganPengoperasianTersusService = perpanjanganPengoperasianTersusService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await perpanjanganPengoperasianTersusService.GenerateInvoiceAsync(variables.PerpanjanganPengoperasianTersusId, variables.BillingId);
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

                logger.LogError(ex, "[Tersus][PerpanjanganPengoperasian] Generate invoice worker: {@Message}", ex.Message);
                throw;
			}
		}

        private class GenerateInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PerpanjanganPengoperasianTersusId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(PerpanjanganPengoperasianTersusTask.Finalize)]
    [AutoComplete(false)]
    public class PerpanjanganPengoperasianTersusGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganPengoperasianTersusGenerateReceiptWorker> logger;
        private readonly PerpanjanganPengoperasianTersusService perpanjanganPengoperasianTersusService;

        public PerpanjanganPengoperasianTersusGenerateReceiptWorker(
            ILogger<PerpanjanganPengoperasianTersusGenerateReceiptWorker> logger,
            PerpanjanganPengoperasianTersusService perpanjanganPengoperasianTersusService)
        {
            this.logger = logger;
            this.perpanjanganPengoperasianTersusService = perpanjanganPengoperasianTersusService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
				await perpanjanganPengoperasianTersusService.GenerateReceiptAsync(variables.PerpanjanganPengoperasianTersusId);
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

                logger.LogError(ex, "[Tersus][PerpanjanganPengoperasian] Generate receipt worker: {@Message}", ex.Message);
                throw;
			}
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PerpanjanganPengoperasianTersusId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }
}
