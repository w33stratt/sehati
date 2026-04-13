using Microsoft.Extensions.Logging;
using Model.Layanan.TUKS.Pengembangan;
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
    [JobType(PengembanganTuksTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class PengembanganTuksGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PengembanganTuksGenerateBillingWorker> logger;
        private readonly PengembanganTuksService pengembanganTuksService;

        public PengembanganTuksGenerateBillingWorker(
            ILogger<PengembanganTuksGenerateBillingWorker> logger,
            PengembanganTuksService pengembanganTuksService
        )
        {
            this.logger = logger;
            this.pengembanganTuksService = pengembanganTuksService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await pengembanganTuksService.GenerateBillingAsync(variables.PengembanganTuksId, isManual);				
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

                logger.LogError(ex, "[Tuks][Pengembangan] Generate billing worker: {@Message}", ex.Message);
                throw;
			}
        }

		private class GenerateBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PengembanganTuksId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(PengembanganTuksTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class PengembanganTuksGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<PengembanganTuksGenerateInvoiceWorker> logger;
		private readonly PengembanganTuksService pengembanganTuksService;

        public PengembanganTuksGenerateInvoiceWorker(
            ILogger<PengembanganTuksGenerateInvoiceWorker> logger,
            PengembanganTuksService pengembanganTuksService)
        {
            this.logger = logger;
            this.pengembanganTuksService = pengembanganTuksService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await pengembanganTuksService.GenerateInvoiceAsync(variables.PengembanganTuksId, variables.BillingId);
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

                logger.LogError(ex, "[Tuks][Pengembangan] Generate invoice worker: {@Message}", ex.Message);
                throw;
			}
		}

        private class GenerateInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PengembanganTuksId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(PengembanganTuksTask.Finalize)]
    [AutoComplete(false)]
    public class PengembanganTuksGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PengembanganTuksGenerateReceiptWorker> logger;
        private readonly PengembanganTuksService pengembanganTuksService;

        public PengembanganTuksGenerateReceiptWorker(
            ILogger<PengembanganTuksGenerateReceiptWorker> logger,
            PengembanganTuksService pengembanganTuksService)
        {
            this.logger = logger;
            this.pengembanganTuksService = pengembanganTuksService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
				await pengembanganTuksService.GenerateReceiptAsync(variables.PengembanganTuksId);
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

                logger.LogError(ex, "[Tuks][Pengembangan] Generate receipt worker: {@Message}", ex.Message);
                throw;
			}
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PengembanganTuksId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }   
}
