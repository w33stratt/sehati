using Microsoft.Extensions.Logging;
using Model.Layanan.TERSUS.Pengembangan;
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
    [JobType(PengembanganTersusTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class PengembanganTersusGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PengembanganTersusGenerateBillingWorker> logger;
        private readonly PengembanganTersusService pengembanganTersusService;

        public PengembanganTersusGenerateBillingWorker(
            ILogger<PengembanganTersusGenerateBillingWorker> logger,
            PengembanganTersusService pengembanganTersusService
        )
        {
            this.logger = logger;
            this.pengembanganTersusService = pengembanganTersusService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await pengembanganTersusService.GenerateBillingAsync(variables.PengembanganTersusId, isManual);				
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

                logger.LogError(ex, "[Tersus][Pengembangan] Generate billing worker: {@Message}", ex.Message);
                throw;
			}
        }

		private class GenerateBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PengembanganTersusId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(PengembanganTersusTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class PengembanganTersusGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<PengembanganTersusGenerateInvoiceWorker> logger;
		private readonly PengembanganTersusService pengembanganTersusService;

        public PengembanganTersusGenerateInvoiceWorker(
            ILogger<PengembanganTersusGenerateInvoiceWorker> logger,
            PengembanganTersusService pengembanganTersusService)
        {
            this.logger = logger;
            this.pengembanganTersusService = pengembanganTersusService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await pengembanganTersusService.GenerateInvoiceAsync(variables.PengembanganTersusId, variables.BillingId);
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

                logger.LogError(ex, "[Tersus][Pengembangan] Generate invoice worker: {@Message}", ex.Message);
                throw;
			}
		}

        private class GenerateInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PengembanganTersusId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(PengembanganTersusTask.Finalize)]
    [AutoComplete(false)]
    public class PengembanganTersusGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PengembanganTersusGenerateReceiptWorker> logger;
        private readonly PengembanganTersusService pengembanganTersusService;

        public PengembanganTersusGenerateReceiptWorker(
            ILogger<PengembanganTersusGenerateReceiptWorker> logger,
            PengembanganTersusService pengembanganTersusService)
        {
            this.logger = logger;
            this.pengembanganTersusService = pengembanganTersusService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
				await pengembanganTersusService.GenerateReceiptAsync(variables.PengembanganTersusId);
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

                logger.LogError(ex, "[Tersus][Pengembangan] Generate receipt worker: {@Message}", ex.Message);
                throw;
			}
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PengembanganTersusId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }    
}
