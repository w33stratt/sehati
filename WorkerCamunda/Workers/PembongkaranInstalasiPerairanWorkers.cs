using Microsoft.Extensions.Logging;
using Model.Layanan.PembongkaranInstalasiPerairan;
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
	[JobType(PembongkaranInstalasiPerairanTask.GenerateBillingCode)]
    [AutoComplete(false)]
    public class PembongkaranInstalasiPerairanGenerateBillingWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PembongkaranInstalasiPerairanGenerateBillingWorker> logger;
        private readonly PembongkaranInstalasiPerairanService PembongkaranInstalasiPerairanService;
        private readonly string loggerPrefix = "[PBA][Pembongkaran Instalasi]";

        public PembongkaranInstalasiPerairanGenerateBillingWorker(
            ILogger<PembongkaranInstalasiPerairanGenerateBillingWorker> logger,
            PembongkaranInstalasiPerairanService PembongkaranInstalasiPerairanService
        )
        {
            this.logger = logger;
            this.PembongkaranInstalasiPerairanService = PembongkaranInstalasiPerairanService;
        }
        
        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateBillingInputVariableDto>();

			try
            {
                var isManual = variables.IsBillingManual != null && variables.IsBillingManual.Value;
				var billing = await PembongkaranInstalasiPerairanService.GenerateBillingAsync(variables.PembongkaranInstalasiPerairanId, isManual);				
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
            public long PembongkaranInstalasiPerairanId { get; set; }

            [JsonPropertyName("is_billing_manual")]
            public bool? IsBillingManual { get; set; }
        }

        private class GenerateBillingOutputVariableDto
        {
            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }
    }

    [JobType(PembongkaranInstalasiPerairanTask.GenerateInvoice)]
    [AutoComplete(false)]
    public class PembongkaranInstalasiPerairanGenerateInvoiceWorker : IAsyncZeebeWorker
    {
		private readonly ILogger<PembongkaranInstalasiPerairanGenerateInvoiceWorker> logger;
		private readonly PembongkaranInstalasiPerairanService PembongkaranInstalasiPerairanService;
        private readonly string loggerPrefix = "[PBA][Pembongkaran Instalasi]";

        public PembongkaranInstalasiPerairanGenerateInvoiceWorker(
            ILogger<PembongkaranInstalasiPerairanGenerateInvoiceWorker> logger,
            PembongkaranInstalasiPerairanService PembongkaranInstalasiPerairanService)
        {
            this.logger = logger;
            this.PembongkaranInstalasiPerairanService = PembongkaranInstalasiPerairanService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateInvoiceInputVariableDto>();

            try
            {
				await PembongkaranInstalasiPerairanService.GenerateInvoiceAsync(variables.PembongkaranInstalasiPerairanId, variables.BillingId);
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
            public long PembongkaranInstalasiPerairanId { get; set; }

            [JsonPropertyName("billing_id")]
            public long BillingId { get; set; }
        }

        private class GenerateInvoiceOutputVariableDto { }
    }

    [JobType(PembongkaranInstalasiPerairanTask.Finalize)]
    [AutoComplete(false)]
    public class PembongkaranInstalasiPerairanGenerateReceiptWorker : IAsyncZeebeWorker
    {
        private readonly ILogger<PembongkaranInstalasiPerairanGenerateReceiptWorker> logger;
        private readonly PembongkaranInstalasiPerairanService PembongkaranInstalasiPerairanService;
        private readonly string loggerPrefix = "[PBA][Pembongkaran Instalasi]";

        public PembongkaranInstalasiPerairanGenerateReceiptWorker(
            ILogger<PembongkaranInstalasiPerairanGenerateReceiptWorker> logger,
            PembongkaranInstalasiPerairanService PembongkaranInstalasiPerairanService)
        {
            this.logger = logger;
            this.PembongkaranInstalasiPerairanService = PembongkaranInstalasiPerairanService;
        }

        public async Task HandleJob(ZeebeJob job, CancellationToken cancellationToken)
        {
            var variables = job.getVariables<GenerateReceiptInputVariableDto>();

            try
            {
				await PembongkaranInstalasiPerairanService.GenerateReceiptAsync(variables.PembongkaranInstalasiPerairanId);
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
            public long PembongkaranInstalasiPerairanId { get; set; }
        }

        private class GenerateReceiptOutputVariableDto { }
    }

}
