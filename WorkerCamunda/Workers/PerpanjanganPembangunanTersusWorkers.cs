using Microsoft.Extensions.Logging;
using Model.Layanan.TERSUS.PerpanjanganPembangunan;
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
    [JobType(PerpanjanganPembangunanTersusTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class PerpanjanganPembangunanTersusGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganPembangunanTersusGenerateBillingWorker> logger;
        private readonly PerpanjanganPembangunanTersusService perpanjanganPembangunanTersusService;

        public PerpanjanganPembangunanTersusGenerateBillingWorker(
            ILogger<PerpanjanganPembangunanTersusGenerateBillingWorker> logger,
            PerpanjanganPembangunanTersusService perpanjanganPembangunanTersusService
        )
        {
            this.logger = logger;
            this.perpanjanganPembangunanTersusService = perpanjanganPembangunanTersusService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await perpanjanganPembangunanTersusService.GenerateBillingAsync(variables.PerpanjanganPembangunanTersusId, isManual);				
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

                logger.LogError(ex, "[Tersus][PerpanjanganPembangunan] Generate billing worker: {@Message}", ex.Message);
                throw;
			}
        }

		private class GenerateBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PerpanjanganPembangunanTersusId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(PerpanjanganPembangunanTersusTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class PerpanjanganPembangunanTersusGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<PerpanjanganPembangunanTersusGenerateInvoiceWorker> logger;
		private readonly PerpanjanganPembangunanTersusService perpanjanganPembangunanTersusService;

        public PerpanjanganPembangunanTersusGenerateInvoiceWorker(
            ILogger<PerpanjanganPembangunanTersusGenerateInvoiceWorker> logger,
            PerpanjanganPembangunanTersusService perpanjanganPembangunanTersusService)
        {
            this.logger = logger;
            this.perpanjanganPembangunanTersusService = perpanjanganPembangunanTersusService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await perpanjanganPembangunanTersusService.GenerateInvoiceAsync(variables.PerpanjanganPembangunanTersusId, variables.BillingId);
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

                logger.LogError(ex, "[Tersus][PerpanjanganPembangunan] Generate invoice worker: {@Message}", ex.Message);
                throw;
			}
		}

        private class GenerateInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PerpanjanganPembangunanTersusId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(PerpanjanganPembangunanTersusTask.Finalize)]
    [AutoComplete(false)]
    public class PerpanjanganPembangunanTersusGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PerpanjanganPembangunanTersusGenerateReceiptWorker> logger;
        private readonly PerpanjanganPembangunanTersusService perpanjanganPembangunanTersusService;

        public PerpanjanganPembangunanTersusGenerateReceiptWorker(
            ILogger<PerpanjanganPembangunanTersusGenerateReceiptWorker> logger,
            PerpanjanganPembangunanTersusService perpanjanganPembangunanTersusService)
        {
            this.logger = logger;
            this.perpanjanganPembangunanTersusService = perpanjanganPembangunanTersusService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
				await perpanjanganPembangunanTersusService.GenerateReceiptAsync(variables.PerpanjanganPembangunanTersusId);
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

                logger.LogError(ex, "[Tersus][PerpanjanganPembangunan] Generate receipt worker: {@Message}", ex.Message);
                throw;
			}
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PerpanjanganPembangunanTersusId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }
}
