using Microsoft.Extensions.Logging;
using Model.Layanan.PemanfaatanInstalasiPerairan;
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
	[JobType(PemanfaatanInstalasiPerairanTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class PemanfaatanInstalasiPerairanGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PemanfaatanInstalasiPerairanGenerateBillingWorker> logger;
        private readonly PemanfaatanInstalasiPerairanService PemanfaatanInstalasiPerairanService;
        private readonly string loggerPrefix = "[PBA][Pemanfaatan Instalasi]";

        public PemanfaatanInstalasiPerairanGenerateBillingWorker(
            ILogger<PemanfaatanInstalasiPerairanGenerateBillingWorker> logger,
            PemanfaatanInstalasiPerairanService PemanfaatanInstalasiPerairanService
        )
        {
            this.logger = logger;
            this.PemanfaatanInstalasiPerairanService = PemanfaatanInstalasiPerairanService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await PemanfaatanInstalasiPerairanService.GenerateBillingAsync(variables.PemanfaatanInstalasiPerairanId, isManual);				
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

                logger.LogError(ex, "{@LoggerPrefix} Generate billing worker: {@Message}", loggerPrefix, ex.Message);
                throw;
			}
        }

		private class GenerateBillingInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PemanfaatanInstalasiPerairanId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(PemanfaatanInstalasiPerairanTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class PemanfaatanInstalasiPerairanGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<PemanfaatanInstalasiPerairanGenerateInvoiceWorker> logger;
		private readonly PemanfaatanInstalasiPerairanService PemanfaatanInstalasiPerairanService;
        private readonly string loggerPrefix = "[PBA][Pemanfaatan Instalasi]";

        public PemanfaatanInstalasiPerairanGenerateInvoiceWorker(
            ILogger<PemanfaatanInstalasiPerairanGenerateInvoiceWorker> logger,
            PemanfaatanInstalasiPerairanService PemanfaatanInstalasiPerairanService)
        {
            this.logger = logger;
            this.PemanfaatanInstalasiPerairanService = PemanfaatanInstalasiPerairanService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await PemanfaatanInstalasiPerairanService.GenerateInvoiceAsync(variables.PemanfaatanInstalasiPerairanId, variables.BillingId);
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

                logger.LogError(ex, "{@LoggerPrefix} Generate invoice worker: {@Message}", loggerPrefix, ex.Message);
                throw;
			}
		}

        private class GenerateInvoiceInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PemanfaatanInstalasiPerairanId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(PemanfaatanInstalasiPerairanTask.Finalize)]
    [AutoComplete(false)]
    public class PemanfaatanInstalasiPerairanGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PemanfaatanInstalasiPerairanGenerateReceiptWorker> logger;
        private readonly PemanfaatanInstalasiPerairanService PemanfaatanInstalasiPerairanService;
        private readonly string loggerPrefix = "[PBA][Pemanfaatan Instalasi]";

        public PemanfaatanInstalasiPerairanGenerateReceiptWorker(
            ILogger<PemanfaatanInstalasiPerairanGenerateReceiptWorker> logger,
            PemanfaatanInstalasiPerairanService PemanfaatanInstalasiPerairanService)
        {
            this.logger = logger;
            this.PemanfaatanInstalasiPerairanService = PemanfaatanInstalasiPerairanService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
				await PemanfaatanInstalasiPerairanService.GenerateReceiptAsync(variables.PemanfaatanInstalasiPerairanId);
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

                logger.LogError(ex, "{@LoggerPrefix} Generate receipt worker: {@Message}", loggerPrefix, ex.Message);
                throw;
			}
        }

        private class GenerateReceiptInputVariableDto
        {
            [JsonPropertyName("id")]
            public long PemanfaatanInstalasiPerairanId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }

}
