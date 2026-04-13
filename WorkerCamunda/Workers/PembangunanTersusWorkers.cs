using Microsoft.Extensions.Logging;
using Model.Layanan.TERSUS.Pembangunan;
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
    [JobType(PembangunanTersusTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class PembangunanTersusGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PembangunanTersusGenerateBillingWorker> logger;
        private readonly PembangunanTersusService pembangunanTersusService;

        public PembangunanTersusGenerateBillingWorker(
            ILogger<PembangunanTersusGenerateBillingWorker> logger,
            PembangunanTersusService pembangunanTersusService
        )
        {
            this.logger = logger;
            this.pembangunanTersusService = pembangunanTersusService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await pembangunanTersusService.GenerateBillingAsync(variables.PembangunanTersusId, isManual);				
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

                logger.LogError(ex, "[Tersus][Pembangunan] Generate billing worker: {@Message}", ex.Message);
                throw;
			}
        }

		private class GenerateBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PembangunanTersusId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(PembangunanTersusTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class PembangunanTersusGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<PembangunanTersusGenerateInvoiceWorker> logger;
		private readonly PembangunanTersusService pembangunanTersusService;

        public PembangunanTersusGenerateInvoiceWorker(
            ILogger<PembangunanTersusGenerateInvoiceWorker> logger,
            PembangunanTersusService pembangunanTersusService)
        {
            this.logger = logger;
            this.pembangunanTersusService = pembangunanTersusService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await pembangunanTersusService.GenerateInvoiceAsync(variables.PembangunanTersusId, variables.BillingId);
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

                logger.LogError(ex, "[Tersus][Pembangunan] Generate invoice worker: {@Message}", ex.Message);
                throw;
			}
		}

        private class GenerateInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PembangunanTersusId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(PembangunanTersusTask.Finalize)]
    [AutoComplete(false)]
    public class PembangunanTersusGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PembangunanTersusGenerateReceiptWorker> logger;
        private readonly PembangunanTersusService pembangunanTersusService;

        public PembangunanTersusGenerateReceiptWorker(
            ILogger<PembangunanTersusGenerateReceiptWorker> logger,
            PembangunanTersusService pembangunanTersusService)
        {
            this.logger = logger;
            this.pembangunanTersusService = pembangunanTersusService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
				await pembangunanTersusService.GenerateReceiptAsync(variables.PembangunanTersusId);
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

                logger.LogError(ex, "[Tersus][Pembangunan] Generate receipt worker: {@Message}", ex.Message);
                throw;
			}
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PembangunanTersusId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }    
}
